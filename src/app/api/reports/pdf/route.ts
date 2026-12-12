import { NextRequest, NextResponse } from 'next/server';
import { generateReportPdf } from '@/lib/pdfGenerator';
import { ReportKind, ReportPdfRequest } from '@/types/cuidasimples';

export const runtime = 'nodejs';

const VALID_KINDS: ReportKind[] = ['boletim', 'comunitario', 'completo'];

export async function POST(request: NextRequest) {
  try {
    const body = (await request.json()) as Partial<ReportPdfRequest>;

    if (
      !body.reportKind ||
      !VALID_KINDS.includes(body.reportKind) ||
      !body.outputs ||
      !body.metrics
    ) {
      return NextResponse.json(
        { error: 'Payload inválido para geração do relatório em PDF.' },
        { status: 400 }
      );
    }

    const generated = await generateReportPdf({
      reportKind: body.reportKind,
      outputs: body.outputs,
      metrics: body.metrics,
    });

    const pdfArrayBuffer = new Uint8Array(generated.pdfBytes);

    return new NextResponse(pdfArrayBuffer, {
      status: 200,
      headers: {
        'Content-Type': 'application/pdf',
        'Content-Disposition': `attachment; filename="${generated.fileName}"`,
        'X-LGPD-Redactions': String(generated.lgpdRedactionsApplied),
        'Cache-Control': 'no-store',
      },
    });
  } catch (error) {
    console.error('[CuidaSimples /api/reports/pdf] Erro ao gerar PDF:', error);
    return NextResponse.json(
      { error: 'Não foi possível gerar o PDF do relatório.' },
      { status: 500 }
    );
  }
}
