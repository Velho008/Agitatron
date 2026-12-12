import { NextRequest, NextResponse } from 'next/server';
import {
  generateShareOutputsDeterministic,
  parseQuickLogDeterministic,
  sanitizeLGPD,
} from '@/lib/aiEngine';
import {
  ActivityLogEntry,
  LGPDRedactedItem,
  QuickLogParseResult,
  ShareOutputs,
  Task,
  Volunteer,
} from '@/types/cuidasimples';

interface ParseLogPayload {
  text: string;
  tasks: Task[];
  volunteers: Volunteer[];
}

interface GenerateSharePayload {
  tasks: Task[];
  volunteers: Volunteer[];
  totalBeneficiaries: number;
  activityLogs: ActivityLogEntry[];
  lgpdHistory: LGPDRedactedItem[];
}

async function callGeminiText(prompt: string, apiKey: string): Promise<string | null> {
  const controller = new AbortController();
  const timeout = setTimeout(() => controller.abort(), 6000);
  try {
    const res = await fetch(
      `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.0-flash:generateContent?key=${encodeURIComponent(
        apiKey
      )}`,
      {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        signal: controller.signal,
        body: JSON.stringify({
          contents: [{ parts: [{ text: prompt }] }],
          generationConfig: {
            temperature: 0.3,
            responseMimeType: 'application/json',
          },
        }),
      }
    );
    if (!res.ok) return null;
    const data = (await res.json()) as {
      candidates?: Array<{ content?: { parts?: Array<{ text?: string }> } }>;
    };
    return data.candidates?.[0]?.content?.parts?.[0]?.text ?? null;
  } catch {
    return null;
  } finally {
    clearTimeout(timeout);
  }
}

async function callOpenAIText(prompt: string, apiKey: string): Promise<string | null> {
  const controller = new AbortController();
  const timeout = setTimeout(() => controller.abort(), 6000);
  try {
    const res = await fetch('https://api.openai.com/v1/chat/completions', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${apiKey}`,
      },
      signal: controller.signal,
      body: JSON.stringify({
        model: 'gpt-4o-mini',
        temperature: 0.3,
        response_format: { type: 'json_object' },
        messages: [
          {
            role: 'system',
            content:
              'Você é o assistente CuidaSimples para o Programa Quem Ama Cuida (Recife/PE). Responda sempre em JSON válido e português simples, sem jamais incluir nomes pessoais ou dados sensíveis de menores.',
          },
          { role: 'user', content: prompt },
        ],
      }),
    });
    if (!res.ok) return null;
    const data = (await res.json()) as {
      choices?: Array<{ message?: { content?: string } }>;
    };
    return data.choices?.[0]?.message?.content ?? null;
  } catch {
    return null;
  } finally {
    clearTimeout(timeout);
  }
}

async function callOptionalLLM(
  prompt: string
): Promise<{ text: string; source: 'gemini' | 'openai' } | null> {
  const geminiKey = process.env.GEMINI_API_KEY?.trim();
  if (geminiKey) {
    const text = await callGeminiText(prompt, geminiKey);
    if (text) return { text, source: 'gemini' };
  }

  const openAIKey = process.env.OPENAI_API_KEY?.trim();
  if (openAIKey) {
    const text = await callOpenAIText(prompt, openAIKey);
    if (text) return { text, source: 'openai' };
  }

  return null;
}

export async function POST(req: NextRequest) {
  try {
    const body = (await req.json()) as {
      mode?: 'parse_log' | 'generate_share';
      payload?: unknown;
    };

    if (body.mode === 'parse_log') {
      const payload = body.payload as ParseLogPayload;
      if (!payload || typeof payload.text !== 'string') {
        return NextResponse.json({ error: 'Texto do registro é obrigatório.' }, { status: 400 });
      }

      // Base determinística (já aplica sanitizeLGPD antes de tudo!)
      const baseline: QuickLogParseResult = parseQuickLogDeterministic(
        payload.text,
        payload.tasks ?? [],
        payload.volunteers ?? []
      );

      // Enriquecimento opcional com LLM usando EXCLUSIVAMENTE o texto já anonimizado
      const llmPrompt = `Analise este relato JÁ ANONIMIZADO de uma educadora da OSC Programa Quem Ama Cuida:
"${baseline.resumoLimpo}"

A análise inicial determinística sugeriu:
- explicacaoIA: "${baseline.explicacaoIA}"

Melhore apenas a clareza acolhedora de "explicacaoIA" (máx. 2 frases curtas em português simples, sem jargão técnico e sem inventar dados). Retorne JSON: { "explicacaoIA": "..." }`;

      const llmResponse = await callOptionalLLM(llmPrompt);
      if (llmResponse) {
        try {
          const parsed = JSON.parse(llmResponse.text) as { explicacaoIA?: string };
          if (parsed.explicacaoIA && parsed.explicacaoIA.trim().length > 10) {
            const safeExplanation = sanitizeLGPD(parsed.explicacaoIA).sanitizedText;
            return NextResponse.json({
              ...baseline,
              explicacaoIA: safeExplanation,
              fonteIA: llmResponse.source,
            });
          }
        } catch {
          // Fallback silencioso para baseline determinístico
        }
      }

      return NextResponse.json(baseline);
    }

    if (body.mode === 'generate_share') {
      const payload = body.payload as GenerateSharePayload;
      const baseline: ShareOutputs = generateShareOutputsDeterministic(
        payload.tasks ?? [],
        payload.volunteers ?? [],
        payload.totalBeneficiaries ?? 275,
        payload.activityLogs ?? [],
        payload.lgpdHistory ?? []
      );

      const llmPrompt = `Você recebeu dois rascunhos JÁ ANONIMIZADOS (LGPD/ECA) para o Programa Quem Ama Cuida (Recife/PE).
Refine o tom mantendo exatamente os mesmos números e fatos (sem inventar números e sem nomes pessoais):
1) "whatsappInstagram": caloroso, curto e pronto para WhatsApp e Instagram comunitário.
2) "boletimExecutivo": claro, objetivo e confiável para envio de relatórios de impacto a apoiadores, doadores e parceiros.

Rascunho WhatsApp/Instagram:
${baseline.whatsappInstagram}

Rascunho Boletim Executivo:
${baseline.boletimExecutivo}

Retorne estritamente JSON: { "whatsappInstagram": "...", "boletimExecutivo": "..." }`;

      const llmResponse = await callOptionalLLM(llmPrompt);
      if (llmResponse) {
        try {
          const parsed = JSON.parse(llmResponse.text) as {
            whatsappInstagram?: string;
            boletimExecutivo?: string;
          };
          if (parsed.whatsappInstagram && parsed.boletimExecutivo) {
            const safeWpp = sanitizeLGPD(parsed.whatsappInstagram);
            const safeBol = sanitizeLGPD(parsed.boletimExecutivo);
            const extraBlocked = [...safeWpp.redactedItems, ...safeBol.redactedItems];
            const combined = [...baseline.lgpdReport.itensBloqueados, ...extraBlocked];
            return NextResponse.json({
              ...baseline,
              whatsappInstagram: safeWpp.sanitizedText,
              boletimExecutivo: safeBol.sanitizedText,
              lgpdReport: {
                protegido: true,
                itensBloqueados: combined,
                totalBloqueios: combined.length,
              },
              fonteIA: llmResponse.source,
            });
          }
        } catch {
          // Fallback silencioso para baseline determinístico
        }
      }

      return NextResponse.json(baseline);
    }

    return NextResponse.json({ error: 'Modo inválido na rota /api/ai.' }, { status: 400 });
  } catch (err) {
    console.error('Erro em /api/ai:', err);
    return NextResponse.json(
      { error: 'Falha ao processar requisição de IA.' },
      { status: 500 }
    );
  }
}
