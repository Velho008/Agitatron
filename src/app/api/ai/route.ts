import { NextRequest, NextResponse } from 'next/server';
import {
  computeVolunteerMetrics,
  findBestAvailableVolunteer,
  generateShareOutputsDeterministic,
  parseQuickLogDeterministic,
  sanitizeLGPD,
} from '@/lib/aiEngine';
import {
  ActivityLogEntry,
  Eixo,
  LGPDRedactedItem,
  NewTaskProposal,
  QuickLogParseResult,
  ShareOutputs,
  Task,
  TaskPriority,
  TaskStatus,
  Volunteer,
  VolunteerWithLoad,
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

interface LLMTaskProposalRaw {
  titulo?: unknown;
  descricao?: unknown;
  eixo?: unknown;
  prioridade?: unknown;
  horasEstimadas?: unknown;
  prazoHoras?: unknown;
  responsavelId?: unknown;
}

interface LLMParseLogRaw {
  eixoDetectado?: unknown;
  atividadeDetectada?: unknown;
  beneficiariosSomados?: unknown;
  tarefaAtualizadaId?: unknown;
  novoStatusTarefa?: unknown;
  novasTarefasCriadas?: unknown;
  explicacaoIA?: unknown;
}

const VALID_EIXOS: ReadonlySet<Eixo> = new Set([
  'educacao_infantil',
  'cultura_esporte',
  'autonomia_renda',
]);

const VALID_PRIORITIES: ReadonlySet<TaskPriority> = new Set([
  'Alta',
  'Média',
  'Baixa',
]);

const VALID_STATUSES: ReadonlySet<TaskStatus> = new Set([
  'a_fazer',
  'em_andamento',
  'concluido',
]);

const GEMINI_MODELS = [
  'gemini-3.5-flash-lite',
  'gemini-3.8-flash',
] as const;

async function callGeminiText(prompt: string, apiKey: string): Promise<string | null> {
  for (const model of GEMINI_MODELS) {
    const controller = new AbortController();
    const timeout = setTimeout(() => controller.abort(), 20000);
    try {
      const res = await fetch(
        `https://generativelanguage.googleapis.com/v1beta/models/${model}:generateContent?key=${encodeURIComponent(
          apiKey
        )}`,
        {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          signal: controller.signal,
          body: JSON.stringify({
            systemInstruction: {
              parts: [
                {
                  text: 'Você é o motor de inteligência artificial do CuidaSimples para a OSC Programa Quem Ama Cuida (Recife/PE). Sua missão é transformar relatos cotidianos em português simples em tarefas claras e acionáveis. Responda SEMPRE com um objeto JSON válido seguindo exatamente o esquema pedido. NUNCA inclua nomes pessoais de crianças, adolescentes, responsáveis ou dados sensíveis (LGPD/ECA).',
                },
              ],
            },
            contents: [{ parts: [{ text: prompt }] }],
            generationConfig: {
              temperature: 0.2,
              responseMimeType: 'application/json',
            },
          }),
        }
      );

      if (!res.ok) {
        const errSnippet = await res.text().catch(() => '');
        console.warn(`[CuidaSimples AI] Gemini ${model} HTTP ${res.status}: ${errSnippet.slice(0, 200)}`);
        if (res.status === 401 || res.status === 403) {
          return null;
        }
        continue;
      }

      const data = (await res.json()) as {
        candidates?: Array<{ content?: { parts?: Array<{ text?: string }> } }>;
      };
      const text = data.candidates?.[0]?.content?.parts?.[0]?.text;
      if (text && text.trim().length > 0) {
        return text;
      }
    } catch (err) {
      console.warn(`[CuidaSimples AI] Falha ao chamar Gemini ${model}:`, err instanceof Error ? err.message : err);
    } finally {
      clearTimeout(timeout);
    }
  }
  return null;
}

async function callOpenAIText(prompt: string, apiKey: string): Promise<string | null> {
  const controller = new AbortController();
  const timeout = setTimeout(() => controller.abort(), 12000);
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
        temperature: 0.2,
        response_format: { type: 'json_object' },
        messages: [
          {
            role: 'system',
            content:
              'Você é o assistente CuidaSimples para o Programa Quem Ama Cuida (Recife/PE). Responda sempre em JSON válido e português simples, sem jamais incluir nomes pessoais ou dados sensíveis de menores (LGPD/ECA).',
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
  const geminiKey = process.env.GEMINI_API_KEY?.trim().replace(/^["']|["']$/g, '').trim();
  if (geminiKey) {
    const text = await callGeminiText(prompt, geminiKey);
    if (text) return { text, source: 'gemini' };
  }

  const openAIKey = process.env.OPENAI_API_KEY?.trim().replace(/^["']|["']$/g, '').trim();
  if (openAIKey) {
    const text = await callOpenAIText(prompt, openAIKey);
    if (text) return { text, source: 'openai' };
  }

  return null;
}

function stripMarkdownJsonFence(raw: string): string {
  const trimmed = raw.trim();
  if (trimmed.startsWith('```')) {
    return trimmed
      .replace(/^```(?:json)?\s*/i, '')
      .replace(/\s*```$/, '')
      .trim();
  }
  return trimmed;
}

function normalizePriority(value: unknown): TaskPriority {
  if (typeof value !== 'string') return 'Média';
  const normalized = value.trim().toLowerCase();
  if (normalized === 'alta' || normalized === 'high' || normalized === 'urgente') {
    return 'Alta';
  }
  if (normalized === 'baixa' || normalized === 'low') {
    return 'Baixa';
  }
  if (VALID_PRIORITIES.has(value as TaskPriority)) {
    return value as TaskPriority;
  }
  return 'Média';
}

function normalizeEixo(value: unknown, fallback: Eixo): Eixo {
  if (typeof value === 'string' && VALID_EIXOS.has(value as Eixo)) {
    return value as Eixo;
  }
  return fallback;
}

function clampNumber(value: unknown, min: number, max: number, fallback: number): number {
  const num = typeof value === 'number' ? value : Number(value);
  if (!Number.isFinite(num)) return fallback;
  return Math.max(min, Math.min(max, Math.round(num)));
}

/**
 * Seleciona e valida o responsável respeitando o teto saudável (12h/sem e 3 tarefas)
 * e atualiza a carga em memória para evitar sobrecarregar a mesma pessoa quando
 * múltiplas tarefas são criadas a partir de um mesmo relato.
 */
function pickSafeVolunteerAndUpdateLoad(
  suggestedId: unknown,
  eixo: Eixo,
  horasEstimadas: number,
  workingLoads: VolunteerWithLoad[]
): string | null {
  let chosen: VolunteerWithLoad | null = null;

  if (typeof suggestedId === 'string' && suggestedId.trim()) {
    const candidate = workingLoads.find((v) => v.id === suggestedId.trim());
    if (candidate) {
      const fitsHours = candidate.horasSemanais + horasEstimadas <= candidate.limiteHoras;
      const fitsTasks = candidate.tarefasAtivas + 1 <= candidate.limiteTarefas;
      if (fitsHours && fitsTasks) {
        chosen = candidate;
      }
    }
  }

  if (!chosen) {
    chosen = findBestAvailableVolunteer(eixo, horasEstimadas, workingLoads);
  }

  if (chosen) {
    chosen.horasSemanais += horasEstimadas;
    chosen.tarefasAtivas += 1;
    if (
      chosen.horasSemanais > chosen.limiteHoras ||
      chosen.tarefasAtivas > chosen.limiteTarefas
    ) {
      chosen.statusCarga = 'sobrecarregado';
    } else if (
      chosen.horasSemanais >= chosen.limiteHoras - 2 ||
      chosen.tarefasAtivas === chosen.limiteTarefas
    ) {
      chosen.statusCarga = 'atencao';
    }
    return chosen.id;
  }

  return null;
}

function buildParseLogPrompt(
  sanitizedText: string,
  tasks: Task[],
  volunteersWithLoad: VolunteerWithLoad[]
): string {
  const todayLabel = new Intl.DateTimeFormat('pt-BR', {
    weekday: 'long',
    day: '2-digit',
    month: '2-digit',
    year: 'numeric',
  }).format(new Date());

  const tasksContext = tasks.map((t) => ({
    id: t.id,
    titulo: t.titulo,
    eixo: t.eixo,
    status: t.status,
    prioridade: t.prioridade ?? 'Média',
  }));

  const volunteersContext = volunteersWithLoad.map((v) => ({
    id: v.id,
    nome: v.nome,
    papel: v.papel,
    especialidade: v.especialidade,
    eixos: v.eixos,
    horasSemanais: v.horasSemanais,
    limiteHoras: v.limiteHoras,
    tarefasAtivas: v.tarefasAtivas,
    limiteTarefas: v.limiteTarefas,
    statusCarga: v.statusCarga,
  }));

  return `Data de hoje: ${todayLabel}.

Relato JÁ ANONIMIZADO (LGPD/ECA) enviado por um educador/gestor da OSC Programa Quem Ama Cuida (Recife/PE):
"${sanitizedText}"

Eixos da organização (use apenas estes IDs exatos):
- "educacao_infantil": Educação Infantil (CECRE 2–5 anos), acolhimento, alimentação/lanches, leitura, materiais escolares, infraestrutura da creche.
- "cultura_esporte": Ballet, Jiu-Jitsu, Capoeira, Musicalização, Teatro, apresentações culturais, equipamentos esportivos/musicais.
- "autonomia_renda": Qualificação profissional de mulheres, apoio psicossocial, certificados, envio de relatórios a parceiros e doadores, eventos comunitários de famílias.

Tarefas existentes no quadro:
${JSON.stringify(tasksContext)}

Equipe de voluntários e carga atual (teto saudável: limiteHoras e limiteTarefas — EVITE atribuir a quem já está sobrecarregado ou passaria do limite):
${JSON.stringify(volunteersContext)}

INSTRUÇÕES IMPORTANTES:
1. Extraia TODAS as ações/pendências concretas mencionadas no relato como itens em "novasTarefasCriadas" (até 5 tarefas).
   - Se o relato citar várias coisas a fazer (ex.: "comprar frutas, consertar a torneira e avisar as famílias"), SEPARA em tarefas individuais claras!
   - Cada "titulo" deve ser curto, natural e começar com verbo no infinitivo (máx. 60 caracteres, ex.: "Comprar lanches urgentes para o CECRE", "Agendar entrega de certificados").
   - Cada "descricao" deve explicar em 1 frase simples o que fazer, sem inventar fatos e SEM citar nomes pessoais de crianças/beneficiários.
   - Defina "prioridade":
     * "Alta": urgente, para hoje/amanhã, item essencial faltando, equipamento quebrado ou risco imediato.
     * "Média": precisa ser feito nos próximos dias / esta semana.
     * "Baixa": pode esperar, sem pressa, planejamento futuro ou próximo mês.
   - Defina "prazoHoras" realista a partir de hoje (ex.: hoje = 8 a 12, amanhã = 24, em 2 dias = 48, nesta semana = 72 a 120, semana que vem = 168, próximo mês = 336).
   - Defina "horasEstimadas" realista entre 1 e 6 (ex.: compra/recado = 1 ou 2; manutenção/organização = 2 ou 3; oficina/evento = 3 ou 4).
   - Escolha "responsavelId" de um voluntário da lista com afinidade ao eixo e que NÃO fique sobrecarregado após receber a tarefa (ou null se ninguém couber).
   - Se o relato for apenas um comunicado de algo já concluído sem nenhuma pendência nova, retorne "novasTarefasCriadas": [].
2. Verifique se o relato menciona claramente o avanço ou conclusão de alguma tarefa existente na lista acima:
   - Se sim, informe "tarefaAtualizadaId" (o "id" exato da lista) e "novoStatusTarefa" ("em_andamento" ou "concluido").
   - Se não, retorne "tarefaAtualizadaId": null e "novoStatusTarefa": null.
3. Conte "beneficiariosSomados": número inteiro de crianças/participantes/mulheres/famílias atendidas explicitamente citado no relato (ou 0 se não citado; não conte idades como atendimentos).
4. Escreva "explicacaoIA": resumo acolhedor em 1 ou 2 frases curtas em português simples (sem jargão técnico) dizendo o que foi criado ou atualizado.

Retorne ESTRITAMENTE um JSON válido com esta estrutura:
{
  "eixoDetectado": "educacao_infantil" | "cultura_esporte" | "autonomia_renda",
  "atividadeDetectada": "string curta",
  "beneficiariosSomados": 0,
  "tarefaAtualizadaId": "string ou null",
  "novoStatusTarefa": "a_fazer" | "em_andamento" | "concluido" | null,
  "novasTarefasCriadas": [
    {
      "titulo": "string",
      "descricao": "string",
      "eixo": "educacao_infantil" | "cultura_esporte" | "autonomia_renda",
      "prioridade": "Alta" | "Média" | "Baixa",
      "horasEstimadas": 2,
      "prazoHoras": 48,
      "responsavelId": "string ou null"
    }
  ],
  "explicacaoIA": "string"
}`;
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

      const tasks = payload.tasks ?? [];
      const volunteers = payload.volunteers ?? [];

      // 1. Base determinística + Pré-sanitização LGPD/ECA obrigatória ANTES de qualquer LLM
      const baseline: QuickLogParseResult = parseQuickLogDeterministic(
        payload.text,
        tasks,
        volunteers
      );

      const volunteersWithLoad = computeVolunteerMetrics(volunteers, tasks);
      const llmPrompt = buildParseLogPrompt(
        baseline.resumoLimpo,
        tasks,
        volunteersWithLoad
      );

      // 2. Transformação completa de linguagem natural em tarefas via Gemini (ou OpenAI)
      const llmResponse = await callOptionalLLM(llmPrompt);
      if (llmResponse) {
        try {
          const rawParsed = JSON.parse(stripMarkdownJsonFence(llmResponse.text)) as unknown;
          const parsed = (
            Array.isArray(rawParsed) ? rawParsed[0] : rawParsed
          ) as LLMParseLogRaw;
          if (!parsed || typeof parsed !== 'object') {
            throw new Error('JSON da IA não retornou objeto esperado.');
          }

          const extraRedacted: LGPDRedactedItem[] = [];
          const sanitizeField = (text: string): string => {
            const res = sanitizeLGPD(text);
            if (res.hadSensitiveData) {
              extraRedacted.push(...res.redactedItems);
            }
            return res.sanitizedText;
          };

          const eixoDetectado = normalizeEixo(parsed.eixoDetectado, baseline.eixoDetectado);
          const atividadeDetectada =
            typeof parsed.atividadeDetectada === 'string' && parsed.atividadeDetectada.trim()
              ? sanitizeField(parsed.atividadeDetectada.trim())
              : baseline.atividadeDetectada;

          const beneficiariosSomados = clampNumber(
            parsed.beneficiariosSomados,
            0,
            500,
            baseline.beneficiariosSomados
          );

          // Valida se a tarefa atualizada existe realmente no quadro
          let tarefaAtualizadaId: string | null = null;
          let tarefaAtualizadaTitulo: string | null = null;
          let novoStatusTarefa: TaskStatus | null = null;

          if (typeof parsed.tarefaAtualizadaId === 'string' && parsed.tarefaAtualizadaId.trim()) {
            const existing = tasks.find((t) => t.id === parsed.tarefaAtualizadaId);
            if (existing) {
              tarefaAtualizadaId = existing.id;
              tarefaAtualizadaTitulo = existing.titulo;
              if (
                typeof parsed.novoStatusTarefa === 'string' &&
                VALID_STATUSES.has(parsed.novoStatusTarefa as TaskStatus)
              ) {
                novoStatusTarefa = parsed.novoStatusTarefa as TaskStatus;
              } else {
                novoStatusTarefa =
                  existing.status === 'a_fazer' ? 'em_andamento' : existing.status;
              }
            }
          }

          // Cópia mutável das cargas para distribuir múltiplas tarefas sem sobrecarregar ninguém
          const workingLoads: VolunteerWithLoad[] = volunteersWithLoad.map((v) => ({ ...v }));
          const novasTarefasCriadas: NewTaskProposal[] = [];

          if (Array.isArray(parsed.novasTarefasCriadas)) {
            for (const rawItem of parsed.novasTarefasCriadas.slice(0, 5)) {
              if (!rawItem || typeof rawItem !== 'object') continue;
              const item = rawItem as LLMTaskProposalRaw;
              if (typeof item.titulo !== 'string' || item.titulo.trim().length < 3) continue;

              const cleanTitle = sanitizeField(item.titulo.trim());
              const shortTitle =
                cleanTitle.length > 68 ? `${cleanTitle.slice(0, 65).trim()}...` : cleanTitle;

              const cleanDesc =
                typeof item.descricao === 'string' && item.descricao.trim().length >= 5
                  ? sanitizeField(item.descricao.trim())
                  : `Criada a partir do relato: "${baseline.resumoLimpo}"`;

              const taskEixo = normalizeEixo(item.eixo, eixoDetectado);
              const prioridade = normalizePriority(item.prioridade);
              const horasEstimadas = clampNumber(item.horasEstimadas, 1, 6, 2);
              const prazoHoras = clampNumber(
                item.prazoHoras,
                4,
                720,
                prioridade === 'Alta' ? 24 : 72
              );

              const responsavelId = pickSafeVolunteerAndUpdateLoad(
                item.responsavelId,
                taskEixo,
                horasEstimadas,
                workingLoads
              );

              novasTarefasCriadas.push({
                titulo: shortTitle,
                descricao: cleanDesc,
                eixo: taskEixo,
                prioridade,
                horasEstimadas,
                prazoHoras,
                responsavelId,
              });
            }
          }

          const rawExplanation =
            typeof parsed.explicacaoIA === 'string' && parsed.explicacaoIA.trim().length >= 10
              ? sanitizeField(parsed.explicacaoIA.trim())
              : novasTarefasCriadas.length > 0
                ? `A IA organizou ${novasTarefasCriadas.length} ${
                    novasTarefasCriadas.length === 1 ? 'nova tarefa' : 'novas tarefas'
                  } a partir do seu relato.`
                : baseline.explicacaoIA;

          const combinedRedacted = [...baseline.lgpd.redactedItems, ...extraRedacted];

          const enrichedResult: QuickLogParseResult = {
            resumoLimpo: baseline.resumoLimpo,
            eixoDetectado,
            atividadeDetectada,
            beneficiariosSomados,
            tarefaAtualizadaId,
            tarefaAtualizadaTitulo,
            novoStatusTarefa,
            novasTarefasCriadas,
            lgpd: {
              ...baseline.lgpd,
              hadSensitiveData: combinedRedacted.length > 0,
              redactedItems: combinedRedacted,
            },
            fonteIA: llmResponse.source,
            explicacaoIA: rawExplanation,
          };

          return NextResponse.json(enrichedResult);
        } catch {
          // Fallback silencioso para baseline determinístico caso JSON venha malformado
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
          const parsed = JSON.parse(stripMarkdownJsonFence(llmResponse.text)) as {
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
