import { PDFDocument, PDFFont, PDFPage, StandardFonts, rgb } from 'pdf-lib';
import { sanitizeLGPD } from '@/lib/lgpd';
import {
  ReportKind,
  ReportMetricsSummary,
  ShareOutputs,
} from '@/types/cuidasimples';

export interface GeneratedPdfReport {
  pdfBytes: Uint8Array;
  fileName: string;
  title: string;
  lgpdRedactionsApplied: number;
}

const REPORT_TITLES: Record<ReportKind, string> = {
  boletim: 'Boletim de Impacto Social para Parceiros e Apoiadores',
  comunitario: 'Comunicado Comunitário — Famílias, Equipe e Território',
  completo: 'Relatório Interno de Gestão — Equipe, Alertas e Metas',
};

const REPORT_SUBTITLES: Record<ReportKind, string> = {
  boletim: 'Edição Externa • Resultados Consolidados por Eixo e Metas do Ciclo',
  comunitario: 'Edição Comunitária • Celebração das Oficinas e Acolhimento',
  completo: 'Edição Gerencial Interna • Carga da Equipe, Alertas Críticos e Entregas',
};

const REPORT_SLUGS: Record<ReportKind, string> = {
  boletim: 'boletim-parceiros',
  comunitario: 'comunicado-comunitario',
  completo: 'relatorio-interno-gestao',
};

function toWinAnsiSafe(input: string): string {
  const normalized = input
    .replace(/\r\n/g, '\n')
    .replace(/[→➔➜]/g, '->')
    .replace(/[←]/g, '<-')
    .replace(/[•●▪▸]/g, '-')
    .replace(/[–—]/g, '-')
    .replace(/[“”]/g, '"')
    .replace(/[‘’]/g, "'")
    .replace(/≥/g, '>=')
    .replace(/≤/g, '<=')
    .replace(/…/g, '...');

  let out = '';
  for (const ch of normalized) {
    const code = ch.codePointAt(0) ?? 0;
    if (
      ch === '\n' ||
      (code >= 0x20 && code <= 0x7e) ||
      (code >= 0xa0 && code <= 0xff)
    ) {
      out += ch;
    }
  }

  return out
    .split('\n')
    .map((line) => line.replace(/[ \t]{2,}/g, ' ').trimEnd())
    .join('\n');
}

function wrapTextToLines(
  text: string,
  font: PDFFont,
  fontSize: number,
  maxWidth: number
): string[] {
  const lines: string[] = [];
  const paragraphs = text.split('\n');

  for (const paragraph of paragraphs) {
    const trimmed = paragraph.trim();
    if (!trimmed) {
      lines.push('');
      continue;
    }

    const words = trimmed.split(/\s+/);
    let currentLine = '';

    for (const word of words) {
      const candidate = currentLine ? `${currentLine} ${word}` : word;
      const width = font.widthOfTextAtSize(candidate, fontSize);

      if (width <= maxWidth) {
        currentLine = candidate;
      } else {
        if (currentLine) {
          lines.push(currentLine);
          currentLine = word;
        } else {
          let chunk = '';
          for (const char of word) {
            if (font.widthOfTextAtSize(chunk + char, fontSize) <= maxWidth) {
              chunk += char;
            } else {
              if (chunk) lines.push(chunk);
              chunk = char;
            }
          }
          currentLine = chunk;
        }
      }
    }

    if (currentLine) {
      lines.push(currentLine);
    }
  }

  return lines;
}

function formatDateFileStamp(date: Date): string {
  const yyyy = date.getFullYear();
  const mm = String(date.getMonth() + 1).padStart(2, '0');
  const dd = String(date.getDate()).padStart(2, '0');
  return `${yyyy}-${mm}-${dd}`;
}

export async function generateReportPdf(params: {
  reportKind: ReportKind;
  outputs: ShareOutputs;
  metrics: ReportMetricsSummary;
  customNote?: string;
}): Promise<GeneratedPdfReport> {
  const { reportKind, outputs, metrics, customNote } = params;

  // Trava LGPD/ECA obrigatória pré-geração do PDF
  const sanitizedBoletim = sanitizeLGPD(outputs.boletimExecutivo || '');
  const sanitizedComunitario = sanitizeLGPD(outputs.whatsappInstagram || '');
  const sanitizedNote = customNote?.trim() ? sanitizeLGPD(customNote.trim()) : null;

  let lgpdRedactionsApplied =
    sanitizedBoletim.redactedItems.length +
    sanitizedComunitario.redactedItems.length +
    (sanitizedNote ? sanitizedNote.redactedItems.length : 0) +
    (outputs.lgpdReport?.totalBloqueios ?? 0);

  const pdfDoc = await PDFDocument.create();
  const fontRegular = await pdfDoc.embedFont(StandardFonts.Helvetica);
  const fontBold = await pdfDoc.embedFont(StandardFonts.HelveticaBold);

  const pageWidth = 595.28; // A4
  const pageHeight = 841.89;
  const marginX = 48;
  const contentWidth = pageWidth - marginX * 2;
  const footerHeight = 46;

  // Paleta distinta por tipo de relatório
  const brandBlue = rgb(0.12, 0.23, 0.54); // #1E3A8A (Parceiros)
  const brandOrange = rgb(0.86, 0.34, 0.05); // #EA580C (Comunitário)
  const brandSlate = rgb(0.08, 0.13, 0.22); // #0F172A (Gestão Interna)
  const emeraldDark = rgb(0.02, 0.52, 0.36);
  const emeraldLight = rgb(0.92, 0.98, 0.95);
  const warmBg = rgb(1, 0.97, 0.93);
  const warmBorder = rgb(0.96, 0.8, 0.65);
  const slate900 = rgb(0.06, 0.09, 0.16);
  const slate600 = rgb(0.35, 0.42, 0.51);
  const slate200 = rgb(0.87, 0.9, 0.93);
  const cardBg = rgb(0.97, 0.98, 0.99);

  const headerColor =
    reportKind === 'comunitario'
      ? brandOrange
      : reportKind === 'completo'
        ? brandSlate
        : brandBlue;

  const accentColor =
    reportKind === 'comunitario'
      ? brandOrange
      : reportKind === 'completo'
        ? emeraldDark
        : brandBlue;

  const now = new Date();
  const generatedLabel = now.toLocaleString('pt-BR', {
    dateStyle: 'short',
    timeStyle: 'short',
  });

  const title = REPORT_TITLES[reportKind];
  const subtitle = REPORT_SUBTITLES[reportKind];

  pdfDoc.setTitle(`CuidaSimples - ${title}`);
  pdfDoc.setAuthor('CuidaSimples — Programa Quem Ama Cuida (Equipe Agitatron)');
  pdfDoc.setSubject(subtitle);
  pdfDoc.setCreator('CuidaSimples — IA Trabalhe Para Nós');

  const pages: PDFPage[] = [];

  function addPage(): { page: PDFPage; cursorY: number } {
    const page = pdfDoc.addPage([pageWidth, pageHeight]);
    pages.push(page);
    return { page, cursorY: pageHeight - 44 };
  }

  let { page, cursorY } = addPage();

  // Cabeçalho institucional com cor e identidade próprias do formato
  const headerHeight = 94;
  page.drawRectangle({
    x: 0,
    y: pageHeight - headerHeight,
    width: pageWidth,
    height: headerHeight,
    color: headerColor,
  });

  page.drawText(toWinAnsiSafe('Programa Quem Ama Cuida (Recife/PE)  |  CuidaSimples'), {
    x: marginX,
    y: pageHeight - 28,
    size: 9.5,
    font: fontBold,
    color: rgb(0.92, 0.95, 1),
  });

  page.drawText(toWinAnsiSafe(title), {
    x: marginX,
    y: pageHeight - 50,
    size: 15,
    font: fontBold,
    color: rgb(1, 1, 1),
  });

  page.drawText(toWinAnsiSafe(`${subtitle}  •  ${generatedLabel}`), {
    x: marginX,
    y: pageHeight - 72,
    size: 8.8,
    font: fontRegular,
    color: rgb(0.9, 0.94, 0.98),
  });

  cursorY = pageHeight - headerHeight - 22;

  function ensureSpace(requiredHeight: number) {
    if (cursorY - requiredHeight < footerHeight + 16) {
      const next = addPage();
      page = next.page;
      cursorY = next.cursorY;
    }
  }

  function drawKpiRow(items: { label: string; value: string }[], valueColor = accentColor) {
    const kpiHeight = 54;
    const kpiGap = 10;
    const boxWidth = (contentWidth - kpiGap * (items.length - 1)) / items.length;

    items.forEach((kpi, index) => {
      const x = marginX + index * (boxWidth + kpiGap);
      page.drawRectangle({
        x,
        y: cursorY - kpiHeight,
        width: boxWidth,
        height: kpiHeight,
        color: reportKind === 'comunitario' ? warmBg : cardBg,
        borderColor: reportKind === 'comunitario' ? warmBorder : slate200,
        borderWidth: 1,
      });

      page.drawText(toWinAnsiSafe(kpi.label), {
        x: x + 10,
        y: cursorY - 19,
        size: 8,
        font: fontRegular,
        color: slate600,
      });

      page.drawText(toWinAnsiSafe(kpi.value), {
        x: x + 10,
        y: cursorY - 40,
        size: 14,
        font: fontBold,
        color: valueColor,
      });
    });

    cursorY -= kpiHeight + 14;
  }

  function drawLgpdBanner() {
    const lgpdBannerHeight = 32;
    page.drawRectangle({
      x: marginX,
      y: cursorY - lgpdBannerHeight,
      width: contentWidth,
      height: lgpdBannerHeight,
      color: emeraldLight,
      borderColor: rgb(0.65, 0.87, 0.77),
      borderWidth: 1,
    });

    const lgpdSummary =
      lgpdRedactionsApplied > 0
        ? `Proteção LGPD/ECA Ativa: ${lgpdRedactionsApplied} dado(s) sensível(is) anonimizado(s) automaticamente.`
        : 'Proteção LGPD/ECA Ativa: 100% dados agregados, sem identificação de menores ou dados de saúde.';

    page.drawText(toWinAnsiSafe(lgpdSummary), {
      x: marginX + 12,
      y: cursorY - 20,
      size: 9,
      font: fontBold,
      color: rgb(0.03, 0.38, 0.27),
    });

    cursorY -= lgpdBannerHeight + 18;
  }

  function drawSection(sectionTitle: string, bodyText: string, barColor = accentColor) {
    ensureSpace(44);

    page.drawRectangle({
      x: marginX,
      y: cursorY - 16,
      width: 4,
      height: 16,
      color: barColor,
    });

    page.drawText(toWinAnsiSafe(sectionTitle), {
      x: marginX + 12,
      y: cursorY - 13,
      size: 11.5,
      font: fontBold,
      color: slate900,
    });

    cursorY -= 25;

    const safeBody = toWinAnsiSafe(bodyText);
    const wrappedLines = wrapTextToLines(safeBody, fontRegular, 9.8, contentWidth);
    const lineHeight = 14.5;

    for (const line of wrappedLines) {
      ensureSpace(lineHeight + 4);
      if (line.length > 0) {
        const isHeadingLike =
          line.startsWith('===') ||
          line.startsWith('---') ||
          (line.endsWith(':') && line.length < 62);

        page.drawText(line, {
          x: marginX,
          y: cursorY - 11,
          size: isHeadingLike ? 10.2 : 9.8,
          font: isHeadingLike ? fontBold : fontRegular,
          color: isHeadingLike ? slate900 : rgb(0.18, 0.24, 0.32),
        });
      }
      cursorY -= lineHeight;
    }

    cursorY -= 12;
  }

  const goalsSummary = metrics.goalsSummary;
  const teamSummary = metrics.teamSummary;

  // =========================================================================
  // FORMATO 1: COMUNICADO COMUNITÁRIO (Famílias, Comunidade e Redes — Laranja)
  // =========================================================================
  if (reportKind === 'comunitario') {
    drawKpiRow(
      [
        {
          label: 'Crianças, Jovens e Famílias Acolhidas',
          value: `${metrics.totalBeneficiaries} pessoas`,
        },
        {
          label: 'Oficinas Concluídas na Semana',
          value: `${metrics.completedTasks} de ${metrics.totalTasks}`,
        },
      ],
      brandOrange
    );

    drawLgpdBanner();

    if (sanitizedNote?.sanitizedText) {
      drawSection('Recado Especial da Coordenação', sanitizedNote.sanitizedText, brandOrange);
    }

    drawSection(
      'Nossa Semana na Comunidade',
      sanitizedComunitario.sanitizedText,
      brandOrange
    );

    if (teamSummary?.tarefasResumo) {
      const doneTasks = teamSummary.tarefasResumo.filter((t) => t.status === 'concluido');
      if (doneTasks.length > 0) {
        drawSection(
          'Atividades Realizadas e Celebradas',
          doneTasks
            .map((t) => `- ${sanitizeLGPD(t.titulo).sanitizedText} (${t.eixoLabel})`)
            .join('\n'),
          emeraldDark
        );
      }
    }
  }

  // =========================================================================
  // FORMATO 2: BOLETIM PARA PARCEIROS E APOIADORES (Externo — Azul)
  // =========================================================================
  if (reportKind === 'boletim') {
    drawKpiRow(
      [
        { label: 'Beneficiários Ativos', value: String(metrics.totalBeneficiaries) },
        {
          label: 'Oficinas Concluídas',
          value: `${metrics.completedTasks}/${metrics.totalTasks}`,
        },
        {
          label: 'Metas Batidas',
          value: goalsSummary
            ? `${goalsSummary.metasBatidas}/${goalsSummary.totalMetas}`
            : '—',
        },
        {
          label: 'Conclusão no Prazo',
          value: goalsSummary ? `${goalsSummary.taxaConclusaoNoPrazo}%` : '100%',
        },
      ],
      brandBlue
    );

    drawLgpdBanner();

    if (sanitizedNote?.sanitizedText) {
      drawSection('Carta da Coordenação aos Parceiros', sanitizedNote.sanitizedText, brandBlue);
    }

    if (metrics.eixosBreakdown && metrics.eixosBreakdown.length > 0) {
      const eixoLines = metrics.eixosBreakdown.map((item) => {
        const pct = item.total > 0 ? Math.round((item.concluido / item.total) * 100) : 0;
        return `- ${item.eixoLabel}: ${item.concluido}/${item.total} oficinas concluídas (${pct}%) | ${item.beneficiarios} beneficiários atendidos`;
      });
      drawSection('Impacto Consolidado por Eixo Social', eixoLines.join('\n'), brandBlue);
    }

    if (goalsSummary && goalsSummary.totalMetas > 0) {
      const goalLines = [
        `Resultado do ciclo: ${goalsSummary.metasBatidas} de ${goalsSummary.totalMetas} meta(s) atingida(s) | Taxa de entrega no prazo: ${goalsSummary.taxaConclusaoNoPrazo}%.`,
        '',
        ...goalsSummary.items.map((g) => {
          const cleanTitle = sanitizeLGPD(g.titulo);
          lgpdRedactionsApplied += cleanTitle.redactedItems.length;
          return `- ${cleanTitle.sanitizedText} (${g.eixoLabel}): ${g.atual}/${g.meta} ${g.unidade} (${g.progressoPercentual}%) — ${g.status}`;
        }),
      ];
      drawSection('Acompanhamento de Metas Pactuadas', goalLines.join('\n'), emeraldDark);
    }

    drawSection(
      'Síntese Executiva do Período',
      sanitizedBoletim.sanitizedText,
      brandBlue
    );
  }

  // =========================================================================
  // FORMATO 3: RELATÓRIO INTERNO DE GESTÃO (Coordenação — Slate/Verde)
  // =========================================================================
  if (reportKind === 'completo') {
    drawKpiRow(
      [
        {
          label: 'Oficinas Concluídas',
          value: `${metrics.completedTasks}/${metrics.totalTasks}`,
        },
        {
          label: 'Alertas Críticos',
          value: String(metrics.criticalAlertsCount),
        },
        {
          label: 'Metas em Desvio',
          value: String(goalsSummary?.metasEmDesvio ?? 0),
        },
        {
          label: 'Tempo Poupado (IA)',
          value: `${metrics.horasPoupadasIA.toFixed(1)}h/sem`,
        },
      ],
      brandSlate
    );

    drawLgpdBanner();

    if (sanitizedNote?.sanitizedText) {
      drawSection('Pauta / Direcionamento da Coordenação', sanitizedNote.sanitizedText, brandSlate);
    }

    // 1. Quadro detalhado de carga dos voluntários
    if (teamSummary?.voluntarios && teamSummary.voluntarios.length > 0) {
      const statusLabels: Record<string, string> = {
        saudavel: 'SAUDÁVEL',
        atencao: 'ATENÇÃO',
        sobrecarregado: 'SOBRECARREGADO',
      };
      const volLines = teamSummary.voluntarios.map(
        (v) =>
          `- ${v.nome} (${v.papel}): ${v.horasSemanais}h/${v.limiteHoras}h semanais | ${v.tarefasAtivas} tarefa(s) ativa(s) [${statusLabels[v.statusCarga] ?? v.statusCarga}]`
      );
      drawSection(
        `Capacidade e Carga da Equipe (${teamSummary.totalVoluntarios} voluntários • ${teamSummary.sobrecarregados} sobrecarregado(s))`,
        volLines.join('\n'),
        brandSlate
      );
    }

    // 2. Alertas críticos ativos
    if (teamSummary?.alertasAtivos) {
      const alertText =
        teamSummary.alertasAtivos.length > 0
          ? teamSummary.alertasAtivos
              .map((a) => {
                const cleanMsg = sanitizeLGPD(a.mensagem);
                lgpdRedactionsApplied += cleanMsg.redactedItems.length;
                return `- [${a.severidade.toUpperCase()}] ${a.titulo}: ${cleanMsg.sanitizedText}`;
              })
              .join('\n')
          : 'Nenhum alerta crítico aberto no momento. Operação operando dentro dos limites saudáveis.';
      drawSection('Alertas Críticos e Riscos Operacionais', alertText, brandOrange);
    }

    // 3. Quadro operacional das oficinas/tarefas
    if (teamSummary?.tarefasResumo && teamSummary.tarefasResumo.length > 0) {
      const statusText: Record<string, string> = {
        a_fazer: 'A Fazer',
        em_andamento: 'Em Andamento',
        concluido: 'Concluída',
      };
      const taskLines = teamSummary.tarefasResumo.map((t) => {
        const cleanTitle = sanitizeLGPD(t.titulo);
        lgpdRedactionsApplied += cleanTitle.redactedItems.length;
        return `- [${statusText[t.status] ?? t.status}] ${cleanTitle.sanitizedText} (${t.eixoLabel}) | Prioridade: ${t.prioridade} | Responsável: ${t.responsavelNome} (${t.horasEstimadas}h)`;
      });
      drawSection('Mapa Atual das Oficinas e Tarefas (Kanban)', taskLines.join('\n'), brandBlue);
    }

    // 4. Metas e desvios
    if (goalsSummary && goalsSummary.totalMetas > 0) {
      const goalLines = [
        `Metas batidas: ${goalsSummary.metasBatidas}/${goalsSummary.totalMetas} | Em desvio: ${goalsSummary.metasEmDesvio} | Taxa no prazo: ${goalsSummary.taxaConclusaoNoPrazo}%.`,
        '',
        ...goalsSummary.items.map((g) => {
          const cleanTitle = sanitizeLGPD(g.titulo);
          lgpdRedactionsApplied += cleanTitle.redactedItems.length;
          return `- ${cleanTitle.sanitizedText} (${g.eixoLabel}): ${g.atual}/${g.meta} ${g.unidade} (${g.progressoPercentual}%)${g.alertaDesvio ? ' [ALERTA DE DESVIO]' : ` [${g.status}]`}`;
        }),
      ];
      drawSection('Monitoramento de Metas do Ciclo', goalLines.join('\n'), emeraldDark);
    }
  }

  // Rodapé em todas as páginas
  pages.forEach((p, idx) => {
    p.drawLine({
      start: { x: marginX, y: footerHeight },
      end: { x: pageWidth - marginX, y: footerHeight },
      thickness: 0.75,
      color: slate200,
    });

    p.drawText(
      toWinAnsiSafe(
        'CuidaSimples - Equipe Agitatron (Hackathon PMI-DF 2026) | 100% Dados Sintéticos & Conformidade LGPD/ECA'
      ),
      {
        x: marginX,
        y: footerHeight - 16,
        size: 8,
        font: fontRegular,
        color: slate600,
      }
    );

    p.drawText(toWinAnsiSafe(`Página ${idx + 1} de ${pages.length}`), {
      x: pageWidth - marginX - 58,
      y: footerHeight - 16,
      size: 8,
      font: fontBold,
      color: slate600,
    });
  });

  const pdfBytes = await pdfDoc.save();
  const fileName = `cuidasimples-${REPORT_SLUGS[reportKind]}-${formatDateFileStamp(now)}.pdf`;

  return {
    pdfBytes,
    fileName,
    title,
    lgpdRedactionsApplied,
  };
}
