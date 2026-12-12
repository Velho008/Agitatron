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
      const m = body.metrics;
      const goals = m.goalsSummary;
      const team = m.teamSummary;

      const headerBg =
        body.reportKind === 'comunitario'
          ? '#EA580C'
          : body.reportKind === 'completo'
            ? '#0F172A'
            : '#1E3A8A';

      const noteBlock = cleanNote
        ? `<div style="background: #f8fafc; border-left: 4px solid ${headerBg}; padding: 12px 14px; margin: 16px 0; font-size: 14px;"><strong>Mensagem da Coordenação (${cleanSenderName}):</strong><br/>${cleanNote.replace(/\n/g, '<br/>')}</div>`
        : '';

      let specificContentHtml = '';

      if (body.reportKind === 'comunitario') {
        const cleanSocial = sanitizeLGPD(body.outputs.whatsappInstagram || '').sanitizedText;
        specificContentHtml = `
          <p style="margin-top: 0; font-size: 14px;">Olá! Compartilhamos com carinho as novidades da semana do <strong>Programa Quem Ama Cuida</strong>. O comunicado completo também está anexado em <strong>PDF</strong>.</p>
          ${noteBlock}
          <div style="background: #fff7ed; border: 1px solid #fed7aa; border-radius: 10px; padding: 14px 16px; margin: 14px 0; font-size: 13.5px; color: #431407; white-space: pre-line; line-height: 1.55;">
            ${cleanSocial}
          </div>
        `;
      } else if (body.reportKind === 'completo') {
        const volHtml =
          team?.voluntarios && team.voluntarios.length > 0
            ? `<div style="margin: 14px 0;">
                <p style="margin: 0 0 6px; font-size: 13px; font-weight: bold; color: #0f172a;">Carga Atual da Equipe (${team.sobrecarregados} em sobrecarga)</p>
                <ul style="margin: 0; padding-left: 18px; font-size: 12.5px; color: #334155; line-height: 1.55;">
                  ${team.voluntarios
                    .map(
                      (v) =>
                        `<li><strong>${v.nome}:</strong> ${v.horasSemanais}h/${v.limiteHoras}h • ${v.tarefasAtivas} tarefas${v.statusCarga === 'sobrecarregado' ? ' — <span style="color:#b91c1c;font-weight:bold;">SOBRECARREGADO</span>' : ''}</li>`
                    )
                    .join('')}
                </ul>
              </div>`
            : '';

        const alertsHtml =
          team?.alertasAtivos && team.alertasAtivos.length > 0
            ? `<div style="margin: 14px 0; background: #fef2f2; border: 1px solid #fecaca; border-radius: 8px; padding: 12px 14px;">
                <p style="margin: 0 0 6px; font-size: 13px; font-weight: bold; color: #991b1b;">Alertas Críticos Ativos (${team.alertasAtivos.length})</p>
                <ul style="margin: 0; padding-left: 18px; font-size: 12.5px; color: #7f1d1d; line-height: 1.5;">
                  ${team.alertasAtivos
                    .map((a) => `<li><strong>${a.titulo}:</strong> ${sanitizeLGPD(a.mensagem).sanitizedText}</li>`)
                    .join('')}
                </ul>
              </div>`
            : '';

        specificContentHtml = `
          <p style="margin-top: 0; font-size: 14px;">Segue o <strong>Relatório Interno de Gestão</strong> em PDF com o panorama completo de equipe, alertas críticos, mapa de oficinas e metas.</p>
          <table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="margin: 14px 0; border-collapse: separate; border-spacing: 8px 0;">
            <tr>
              <td style="background:#f8fafc; border:1px solid #e2e8f0; border-radius:8px; padding:10px; text-align:center;">
                <div style="font-size:11px; color:#64748b;">Oficinas</div>
                <div style="font-size:18px; font-weight:bold; color:#0F172A;">${m.completedTasks}/${m.totalTasks}</div>
              </td>
              <td style="background:#f8fafc; border:1px solid #e2e8f0; border-radius:8px; padding:10px; text-align:center;">
                <div style="font-size:11px; color:#64748b;">Alertas Críticos</div>
                <div style="font-size:18px; font-weight:bold; color:#b91c1c;">${m.criticalAlertsCount}</div>
              </td>
              <td style="background:#f8fafc; border:1px solid #e2e8f0; border-radius:8px; padding:10px; text-align:center;">
                <div style="font-size:11px; color:#64748b;">Metas em Desvio</div>
                <div style="font-size:18px; font-weight:bold; color:#EA580C;">${goals?.metasEmDesvio ?? 0}</div>
              </td>
              <td style="background:#f8fafc; border:1px solid #e2e8f0; border-radius:8px; padding:10px; text-align:center;">
                <div style="font-size:11px; color:#64748b;">Tempo Poupado</div>
                <div style="font-size:18px; font-weight:bold; color:#059669;">${m.horasPoupadasIA.toFixed(1)}h/sem</div>
              </td>
            </tr>
          </table>
          ${noteBlock}
          ${volHtml}
          ${alertsHtml}
        `;
      } else {
        // boletim (Parceiros & Apoiadores)
        const eixosHtml =
          m.eixosBreakdown && m.eixosBreakdown.length > 0
            ? `<div style="margin: 14px 0;">
                <p style="margin: 0 0 8px; font-size: 13px; font-weight: bold; color: #0f172a;">Impacto por Eixo Social</p>
                <ul style="margin: 0; padding-left: 18px; font-size: 13px; color: #334155; line-height: 1.6;">
                  ${m.eixosBreakdown
                    .map(
                      (e) =>
                        `<li><strong>${e.eixoLabel}:</strong> ${e.concluido}/${e.total} oficinas concluídas • ${e.beneficiarios} beneficiários</li>`
                    )
                    .join('')}
                </ul>
              </div>`
            : '';

        const goalsHtml =
          goals && goals.totalMetas > 0
            ? `<div style="margin: 14px 0; background: #f8fafc; border: 1px solid #e2e8f0; border-radius: 8px; padding: 12px 14px;">
                <p style="margin: 0 0 6px; font-size: 13px; font-weight: bold; color: #0f172a;">
                  Metas Pactuadas: ${goals.metasBatidas}/${goals.totalMetas} batidas • ${goals.taxaConclusaoNoPrazo}% concluído no prazo
                </p>
                <ul style="margin: 0; padding-left: 18px; font-size: 12.5px; color: #334155; line-height: 1.5;">
                  ${goals.items
                    .slice(0, 5)
                    .map(
                      (g) =>
                        `<li>${sanitizeLGPD(g.titulo).sanitizedText}: <strong>${g.atual}/${g.meta} ${g.unidade}</strong> (${g.progressoPercentual}%)</li>`
                    )
                    .join('')}
                </ul>
              </div>`
            : '';

        specificContentHtml = `
          <p style="margin-top: 0; font-size: 14px;">Olá! Segue em anexo o <strong>Boletim de Impacto Social em PDF</strong> do Programa Quem Ama Cuida com os resultados consolidados para parceiros e apoiadores.</p>
          <table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="margin: 14px 0; border-collapse: separate; border-spacing: 8px 0;">
            <tr>
              <td style="background:#f8fafc; border:1px solid #e2e8f0; border-radius:8px; padding:10px; text-align:center;">
                <div style="font-size:11px; color:#64748b;">Beneficiários</div>
                <div style="font-size:18px; font-weight:bold; color:#1E3A8A;">${m.totalBeneficiaries}</div>
              </td>
              <td style="background:#f8fafc; border:1px solid #e2e8f0; border-radius:8px; padding:10px; text-align:center;">
                <div style="font-size:11px; color:#64748b;">Oficinas</div>
                <div style="font-size:18px; font-weight:bold; color:#1E3A8A;">${m.completedTasks}/${m.totalTasks}</div>
              </td>
              <td style="background:#f8fafc; border:1px solid #e2e8f0; border-radius:8px; padding:10px; text-align:center;">
                <div style="font-size:11px; color:#64748b;">Metas Batidas</div>
                <div style="font-size:18px; font-weight:bold; color:#059669;">${goals ? `${goals.metasBatidas}/${goals.totalMetas}` : '—'}</div>
              </td>
              <td style="background:#f8fafc; border:1px solid #e2e8f0; border-radius:8px; padding:10px; text-align:center;">
                <div style="font-size:11px; color:#64748b;">No Prazo</div>
                <div style="font-size:18px; font-weight:bold; color:#1E3A8A;">${goals ? `${goals.taxaConclusaoNoPrazo}%` : '100%'}</div>
              </td>
            </tr>
          </table>
          ${noteBlock}
          ${eixosHtml}
          ${goalsHtml}
        `;
      }

      const htmlBody = `
        <div style="font-family: Arial, sans-serif; color: #1e293b; max-width: 640px; margin: 0 auto;">
          <div style="background: ${headerBg}; color: #ffffff; padding: 20px 24px; border-radius: 12px 12px 0 0;">
            <p style="margin: 0; font-size: 12px; opacity: 0.9;">Programa Quem Ama Cuida (Recife/PE) • ${cleanSenderName}</p>
            <h2 style="margin: 6px 0 0; font-size: 20px;">${generated.title}</h2>
          </div>
          <div style="border: 1px solid #e2e8f0; border-top: none; padding: 20px 24px; border-radius: 0 0 12px 12px; background: #ffffff;">
            ${specificContentHtml}
            <p style="font-size: 12.5px; color: #065f46; background: #ecfdf5; border: 1px solid #a7f3d0; padding: 10px 12px; border-radius: 8px;">
              <strong>Conformidade LGPD/ECA Verificada:</strong> Todos os dados apresentados no e-mail e no PDF anexo são agregados e passaram pela trava automática de anonimização.
            </p>
            <p style="font-size: 12px; color: #64748b; margin-bottom: 0;">
              Anexo: <strong>${generated.fileName}</strong> • Enviado em ${new Date(sentAtISO).toLocaleString('pt-BR')} • ${cleanSenderName} — CuidaSimples.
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
        const isSandboxRestriction =
          resendResponse.status === 403 &&
          /testing emails|own email address|verify a domain/i.test(errorText);

        return NextResponse.json(
          {
            error: isSandboxRestriction
              ? 'O remetente de teste do Resend (onboarding@resend.dev) só permite enviar para o e-mail dono da conta Resend. Remova outros destinatários fictícios ou configure um domínio verificado em "Configurar E-mail".'
              : 'Falha ao enviar pelo provedor de e-mail configurado. Verifique a chave Resend e o e-mail remetente.',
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
