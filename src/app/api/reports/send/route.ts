import { NextRequest, NextResponse } from 'next/server';
import { sanitizeLGPD } from '@/lib/lgpd';
import { generateReportPdf } from '@/lib/pdfGenerator';
import {
  EmailRecipient,
  ReportKind,
  SendReportEmailRequest,
  SendReportEmailResult,
} from '@/types/cuidasimples';

export const runtime = 'nodejs';

const VALID_KINDS: ReportKind[] = ['boletim', 'comunitario', 'completo'];
const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
const MAX_RECIPIENTS = 10;

function sanitizeHeaderValue(value: string): string {
  return value.replace(/[\r\n]+/g, ' ').trim();
}

export async function GET() {
  const resendConfigured = Boolean(process.env.RESEND_API_KEY?.trim());
  const defaultFrom =
    process.env.REPORT_FROM_EMAIL?.trim() ||
    'CuidaSimples <onboarding@resend.dev>';

  return NextResponse.json({
    resendConfigured,
    defaultFrom,
  });
}

export async function POST(request: NextRequest) {
  try {
    const body = (await request.json()) as Partial<SendReportEmailRequest>;

    if (
      !body.reportKind ||
      !VALID_KINDS.includes(body.reportKind) ||
      !body.outputs ||
      !body.metrics ||
      !Array.isArray(body.recipients) ||
      body.recipients.length === 0
    ) {
      return NextResponse.json(
        { error: 'Informe o relatório e ao menos um destinatário válido.' },
        { status: 400 }
      );
    }

    if (body.recipients.length > MAX_RECIPIENTS) {
      return NextResponse.json(
        { error: `Limite máximo de ${MAX_RECIPIENTS} destinatários por envio.` },
        { status: 400 }
      );
    }

    // Deduplica e valida os e-mails
    const seen = new Set<string>();
    const validRecipients: EmailRecipient[] = [];

    for (const r of body.recipients) {
      const normalizedEmail = (r.email || '').trim().toLowerCase();
      if (!EMAIL_REGEX.test(normalizedEmail)) {
        return NextResponse.json(
          { error: `E-mail inválido informado: "${r.email}"` },
          { status: 400 }
        );
      }
      if (!seen.has(normalizedEmail)) {
        seen.add(normalizedEmail);
        validRecipients.push({
          email: normalizedEmail,
          nome: r.nome ? sanitizeHeaderValue(r.nome) : undefined,
          tipo: r.tipo === 'voluntario' ? 'voluntario' : 'organizacao_externa',
        });
      }
    }

    // Trava LGPD/ECA obrigatória na nota opcional, assunto e remetente
    const cleanNote = body.customNote?.trim()
      ? sanitizeLGPD(body.customNote.trim()).sanitizedText
      : '';

    const config = body.emailConfig ?? {};
    const cleanSenderName = config.senderName?.trim()
      ? sanitizeHeaderValue(sanitizeLGPD(config.senderName.trim()).sanitizedText)
      : 'CuidaSimples';

    const replyToRaw = config.replyToEmail?.trim().toLowerCase() ?? '';
    if (replyToRaw && !EMAIL_REGEX.test(replyToRaw)) {
      return NextResponse.json(
        { error: `E-mail de resposta (Reply-To) inválido: "${replyToRaw}"` },
        { status: 400 }
      );
    }

    const generated = await generateReportPdf({
      reportKind: body.reportKind,
      outputs: body.outputs,
      metrics: body.metrics,
      customNote: cleanNote,
    });

    const sentAtISO = new Date().toISOString();
    const rawSubject = config.customSubject?.trim()
      ? sanitizeLGPD(config.customSubject.trim()).sanitizedText
      : `[CuidaSimples] ${generated.title} — Programa Quem Ama Cuida`;
    const subject = sanitizeHeaderValue(rawSubject);

    const resendApiKey =
      process.env.RESEND_API_KEY?.trim() || config.resendApiKey?.trim() || '';

    const configuredFrom = config.fromEmail?.trim();
    const envFrom = process.env.REPORT_FROM_EMAIL?.trim();
    const fromEmail =
      configuredFrom ||
      envFrom ||
      `${cleanSenderName} <onboarding@resend.dev>`;

    // Modo 1: Envio real via Resend REST API (quando RESEND_API_KEY está configurada)
    if (resendApiKey) {
      const pdfBase64 = Buffer.from(generated.pdfBytes).toString('base64');

      const htmlBody = `
        <div style="font-family: Arial, sans-serif; color: #1e293b; max-width: 640px; margin: 0 auto;">
          <div style="background: #1E3A8A; color: #ffffff; padding: 20px 24px; border-radius: 12px 12px 0 0;">
            <p style="margin: 0; font-size: 12px; opacity: 0.9;">Programa Quem Ama Cuida (Recife/PE) • ${cleanSenderName}</p>
            <h2 style="margin: 6px 0 0; font-size: 20px;">${generated.title}</h2>
          </div>
          <div style="border: 1px solid #e2e8f0; border-top: none; padding: 20px 24px; border-radius: 0 0 12px 12px;">
            <p style="margin-top: 0;">Olá! Segue em anexo o relatório em <strong>PDF</strong> gerado pelo <strong>CuidaSimples</strong>.</p>
            ${
              cleanNote
                ? `<div style="background: #f8fafc; border-left: 4px solid #1E3A8A; padding: 12px 14px; margin: 16px 0; font-size: 14px;"><strong>Mensagem da Coordenação (${cleanSenderName}):</strong><br/>${cleanNote.replace(/\n/g, '<br/>')}</div>`
                : ''
            }
            <p style="font-size: 13px; color: #065f46; background: #ecfdf5; border: 1px solid #a7f3d0; padding: 10px 12px; border-radius: 8px;">
              <strong>Conformidade LGPD/ECA Verificada:</strong> Todos os dados apresentados no relatório são agregados e passaram pela trava automática de anonimização.
            </p>
            <p style="font-size: 12px; color: #64748b; margin-bottom: 0;">
              Enviado em ${new Date(sentAtISO).toLocaleString('pt-BR')} • ${cleanSenderName} — CuidaSimples.
            </p>
          </div>
        </div>
      `;

      const resendPayload: Record<string, unknown> = {
        from: fromEmail,
        to: validRecipients.map((r) => r.email),
        subject,
        html: htmlBody,
        attachments: [
          {
            filename: generated.fileName,
            content: pdfBase64,
          },
        ],
      };

      if (replyToRaw) {
        resendPayload.reply_to = replyToRaw;
      }

      const resendResponse = await fetch('https://api.resend.com/emails', {
        method: 'POST',
        headers: {
          Authorization: `Bearer ${resendApiKey}`,
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(resendPayload),
      });

      if (!resendResponse.ok) {
        const errorText = await resendResponse.text();
        console.error(
          '[CuidaSimples /api/reports/send] Erro na API Resend:',
          resendResponse.status,
          errorText
        );
        return NextResponse.json(
          {
            error:
              'Falha ao enviar pelo provedor de e-mail configurado. Verifique a chave Resend e o e-mail remetente.',
          },
          { status: 502 }
        );
      }

      const resendData = (await resendResponse.json()) as { id?: string };

      const result: SendReportEmailResult = {
        success: true,
        mode: 'resend',
        message: `Relatório PDF enviado com sucesso para ${validRecipients.length} destinatário(s) como "${cleanSenderName}".`,
        fileName: generated.fileName,
        recipients: validRecipients,
        sentAtISO,
        providerMessageId: resendData.id,
        lgpdRedactionsApplied: generated.lgpdRedactionsApplied,
      };

      return NextResponse.json(result, { status: 200 });
    }

    // Modo 2: Fallback seguro offline / demonstração (sem RESEND_API_KEY configurada)
    const simulatedResult: SendReportEmailResult = {
      success: true,
      mode: 'simulado_offline',
      message: `Envio simulado com sucesso (Modo Demo Offline): PDF "${generated.fileName}" validado com assunto "${subject}" para ${validRecipients.length} destinatário(s). Você também pode clicar em "Abrir no Meu E-mail" ou configurar uma chave Resend.`,
      fileName: generated.fileName,
      recipients: validRecipients,
      sentAtISO,
      providerMessageId: `demo-offline-${Date.now()}`,
      lgpdRedactionsApplied: generated.lgpdRedactionsApplied,
    };

    return NextResponse.json(simulatedResult, { status: 200 });
  } catch (error) {
    console.error('[CuidaSimples /api/reports/send] Erro no envio:', error);
    return NextResponse.json(
      { error: 'Não foi possível processar o envio do relatório por e-mail.' },
      { status: 500 }
    );
  }
}
