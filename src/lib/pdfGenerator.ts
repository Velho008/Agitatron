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
  boletim: 'Boletim Executivo de Relatório de Impacto',
  comunitario: 'Relatório de Divulgação Comunitária',
  completo: 'Relatório Integrado de Impacto Social (Dupla Saída)',
};

const REPORT_SLUGS: Record<ReportKind, string> = {
  boletim: 'boletim-executivo',
  comunitario: 'divulgacao-comunitaria',
  completo: 'relatorio-completo',
};

/**
 * Converte texto UTF-8 para caracteres 100% compatíveis com WinAnsi (StandardFonts do pdf-lib),
 * preservando integralmente a acentuação do português brasileiro e removendo emojis/símbolos fora da tabela.
 */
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
          // Palavra isolada maior que a largura útil: quebra por caracteres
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

  const lgpdRedactionsApplied =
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

  const brandBlue = rgb(0.08, 0.34, 0.58);
  const brandOrange = rgb(0.86, 0.42, 0.12);
  const emeraldDark = rgb(0.05, 0.44, 0.31);
  const emeraldLight = rgb(0.92, 0.98, 0.95);
  const slate900 = rgb(0.08, 0.12, 0.19);
  const slate600 = rgb(0.35, 0.42, 0.51);
  const slate200 = rgb(0.87, 0.9, 0.93);
  const cardBg = rgb(0.96, 0.98, 0.99);

  const now = new Date();
  const generatedLabel = now.toLocaleString('pt-BR', {
    dateStyle: 'short',
    timeStyle: 'short',
  });

  const title = REPORT_TITLES[reportKind];
  pdfDoc.setTitle(`CuidaSimples - ${title}`);
  pdfDoc.setAuthor('CuidaSimples — Programa Quem Ama Cuida (Equipe Agitatron)');
  pdfDoc.setSubject('Relatório de Impacto Social com Conformidade LGPD/ECA');
  pdfDoc.setCreator('CuidaSimples — IA Trabalhe Para Nós');

  const pages: PDFPage[] = [];

  function addPage(): { page: PDFPage; cursorY: number } {
    const page = pdfDoc.addPage([pageWidth, pageHeight]);
    pages.push(page);
    return { page, cursorY: pageHeight - 44 };
  }

  let { page, cursorY } = addPage();

  // Cabeçalho institucional na primeira página
  const headerHeight = 88;
  page.drawRectangle({
    x: 0,
    y: pageHeight - headerHeight,
    width: pageWidth,
    height: headerHeight,
    color: brandBlue,
  });

  page.drawText(toWinAnsiSafe('CuidaSimples — Programa Quem Ama Cuida (Recife/PE)'), {
    x: marginX,
    y: pageHeight - 32,
    size: 10,
    font: fontBold,
    color: rgb(0.78, 0.91, 1),
  });

  page.drawText(toWinAnsiSafe(title), {
    x: marginX,
    y: pageHeight - 54,
    size: 16,
    font: fontBold,
    color: rgb(1, 1, 1),
  });

  page.drawText(
    toWinAnsiSafe(`Emitido em: ${generatedLabel}  |  Protecao LGPD/ECA Ativa`),
    {
      x: marginX,
      y: pageHeight - 73,
      size: 9,
      font: fontRegular,
      color: rgb(0.88, 0.95, 1),
    }
  );

  cursorY = pageHeight - headerHeight - 22;

  // Bloco de KPIs agregados
  const kpiHeight = 56;
  const kpiGap = 10;
  const kpiBoxWidth = (contentWidth - kpiGap * 3) / 4;
  const kpis = [
    { label: 'Beneficiarios Ativos', value: String(metrics.totalBeneficiaries) },
    {
      label: 'Entregas Concluidas',
      value: `${metrics.completedTasks}/${metrics.totalTasks}`,
    },
    { label: 'Alertas Criticos', value: String(metrics.criticalAlertsCount) },
    {
      label: 'Horas Poupadas (IA)',
      value: `${metrics.horasPoupadasIA.toFixed(1)}h/sem`,
    },
  ];

  kpis.forEach((kpi, index) => {
    const x = marginX + index * (kpiBoxWidth + kpiGap);
    page.drawRectangle({
      x,
      y: cursorY - kpiHeight,
      width: kpiBoxWidth,
      height: kpiHeight,
      color: cardBg,
      borderColor: slate200,
      borderWidth: 1,
    });

    page.drawText(toWinAnsiSafe(kpi.label), {
      x: x + 10,
      y: cursorY - 20,
      size: 8,
      font: fontRegular,
      color: slate600,
    });

    page.drawText(toWinAnsiSafe(kpi.value), {
      x: x + 10,
      y: cursorY - 42,
      size: 14,
      font: fontBold,
      color: brandBlue,
    });
  });

  cursorY -= kpiHeight + 16;

  // Selo de conformidade LGPD/ECA
  const lgpdBannerHeight = 36;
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
      ? `Trava LGPD/ECA Verificada: ${lgpdRedactionsApplied} dado(s) sensivel(is) anonimizado(s) automaticamente.`
      : 'Trava LGPD/ECA Verificada: 100% dados agregados, sem exposicao de menores ou dados pessoais.';

  page.drawText(toWinAnsiSafe(lgpdSummary), {
    x: marginX + 12,
    y: cursorY - 22,
    size: 9.5,
    font: fontBold,
    color: emeraldDark,
  });

  cursorY -= lgpdBannerHeight + 20;

  function ensureSpace(requiredHeight: number) {
    if (cursorY - requiredHeight < footerHeight + 16) {
      const next = addPage();
      page = next.page;
      cursorY = next.cursorY;
    }
  }

  function drawSection(sectionTitle: string, bodyText: string, accentColor = brandBlue) {
    ensureSpace(44);

    // Barra lateral de destaque + título da seção
    page.drawRectangle({
      x: marginX,
      y: cursorY - 16,
      width: 4,
      height: 16,
      color: accentColor,
    });

    page.drawText(toWinAnsiSafe(sectionTitle), {
      x: marginX + 12,
      y: cursorY - 13,
      size: 12,
      font: fontBold,
      color: slate900,
    });

    cursorY -= 28;

    const safeBody = toWinAnsiSafe(bodyText);
    const wrappedLines = wrapTextToLines(safeBody, fontRegular, 10, contentWidth);
    const lineHeight = 15;

    for (const line of wrappedLines) {
      ensureSpace(lineHeight + 4);
      if (line.length > 0) {
        const isHeadingLike =
          line.startsWith('===') ||
          line.startsWith('---') ||
          (line.endsWith(':') && line.length < 60);

        page.drawText(line, {
          x: marginX,
          y: cursorY - 11,
          size: isHeadingLike ? 10.5 : 10,
          font: isHeadingLike ? fontBold : fontRegular,
          color: isHeadingLike ? slate900 : rgb(0.18, 0.24, 0.32),
        });
      }
      cursorY -= lineHeight;
    }

    cursorY -= 14;
  }

  if (sanitizedNote?.sanitizedText) {
    drawSection(
      'Mensagem da Coordenação (Sanitizada LGPD/ECA)',
      sanitizedNote.sanitizedText,
      emeraldDark
    );
  }

  if (reportKind === 'boletim' || reportKind === 'completo') {
    drawSection(
      'Boletim Executivo de Relatório de Impacto (Apoiadores & Parceiros)',
      sanitizedBoletim.sanitizedText,
      brandBlue
    );
  }

  if (reportKind === 'comunitario' || reportKind === 'completo') {
    drawSection(
      'Divulgação Comunitária (WhatsApp & Instagram Territorial)',
      sanitizedComunitario.sanitizedText,
      brandOrange
    );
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
        'CuidaSimples - Equipe Agitatron (Hackathon PMI-DF 2026) | 100% Dados Sinteticos & Conformidade LGPD/ECA'
      ),
      {
        x: marginX,
        y: footerHeight - 16,
        size: 8,
        font: fontRegular,
        color: slate600,
      }
    );

    p.drawText(toWinAnsiSafe(`Pagina ${idx + 1} de ${pages.length}`), {
      x: pageWidth - marginX - 56,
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
