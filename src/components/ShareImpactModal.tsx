'use client';

import { useState } from 'react';
import {
  Check,
  Copy,
  Download,
  FileText,
  Loader2,
  MessageCircle,
  ShieldCheck,
  X,
} from 'lucide-react';
import SendReportEmailPanel from '@/components/SendReportEmailPanel';
import {
  ReportKind,
  ReportMetricsSummary,
  ShareOutputs,
  Volunteer,
} from '@/types/cuidasimples';

interface ShareImpactModalProps {
  isOpen: boolean;
  isLoading: boolean;
  outputs: ShareOutputs | null;
  volunteers: Volunteer[];
  metrics: ReportMetricsSummary;
  onClose: () => void;
}

export default function ShareImpactModal({
  isOpen,
  isLoading,
  outputs,
  volunteers,
  metrics,
  onClose,
}: ShareImpactModalProps) {
  const [copiedKey, setCopiedKey] = useState<'whatsapp' | 'boletim' | null>(null);
  const [downloadingKind, setDownloadingKind] = useState<ReportKind | null>(null);
  const [pdfError, setPdfError] = useState<string | null>(null);

  if (!isOpen) return null;

  async function handleDownloadPdf(kind: ReportKind) {
    if (!outputs) return;
    setPdfError(null);
    setDownloadingKind(kind);
    try {
      const response = await fetch('/api/reports/pdf', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          reportKind: kind,
          outputs,
          metrics,
        }),
      });

      if (!response.ok) {
        setPdfError('Não foi possível gerar o PDF agora. Tente novamente.');
        return;
      }

      const blob = await response.blob();
      const disposition = response.headers.get('Content-Disposition') || '';
      const match = disposition.match(/filename="([^"]+)"/);
      const fileName = match?.[1] || `cuidasimples-${kind}.pdf`;

      const url = window.URL.createObjectURL(blob);
      const anchor = document.createElement('a');
      anchor.href = url;
      anchor.download = fileName;
      document.body.appendChild(anchor);
      anchor.click();
      anchor.remove();
      window.URL.revokeObjectURL(url);
    } catch {
      setPdfError('Erro de conexão ao baixar o PDF.');
    } finally {
      setDownloadingKind(null);
    }
  }

  async function copyText(content: string, key: 'whatsapp' | 'boletim') {
    try {
      await navigator.clipboard.writeText(content);
      setCopiedKey(key);
      setTimeout(() => setCopiedKey(null), 2500);
    } catch {
      // Fallback silencioso para ambientes sem Clipboard API
      const textarea = document.createElement('textarea');
      textarea.value = content;
      document.body.appendChild(textarea);
      textarea.select();
      document.execCommand('copy');
      document.body.removeChild(textarea);
      setCopiedKey(key);
      setTimeout(() => setCopiedKey(null), 2500);
    }
  }

  return (
    <div
      className="fixed inset-0 z-50 bg-slate-900/60 backdrop-blur-sm flex items-center justify-center p-3 sm:p-6 overflow-y-auto"
      role="dialog"
      aria-modal="true"
      aria-labelledby="share-modal-title"
    >
      <div className="bg-white rounded-3xl shadow-2xl border border-slate-200 w-full max-w-5xl max-h-[92vh] flex flex-col overflow-hidden">
        {/* Cabeçalho do Modal */}
        <div className="bg-cuida-blue text-white px-5 sm:px-6 py-4 flex items-center justify-between gap-3">
          <div>
            <h2 id="share-modal-title" className="text-lg sm:text-xl font-bold">
              Compartilhar Impacto em 1 Clique — Dupla Saída Automática
            </h2>
            <p className="text-xs sm:text-sm text-sky-100 mt-0.5">
              Textos prontos para a comunidade e para doadores/parceiros, revisados pela trava LGPD/ECA.
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="w-10 h-10 rounded-xl bg-white/10 hover:bg-white/20 flex items-center justify-center transition-colors shrink-0"
            aria-label="Fechar painel de compartilhamento"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Corpo rolável */}
        <div className="p-5 sm:p-6 overflow-y-auto space-y-5">
          {isLoading || !outputs ? (
            <div className="py-16 flex flex-col items-center justify-center gap-3 text-slate-600">
              <Loader2 className="w-9 h-9 animate-spin text-cuida-blue" />
              <p className="font-semibold text-base">
                Gerando os dois formatos e validando conformidade LGPD/ECA...
              </p>
            </div>
          ) : (
            <>
              {/* Indicador Explícito de Proteção LGPD/ECA */}
              <div className="rounded-2xl border border-emerald-200 bg-emerald-50 p-4">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div className="flex items-center gap-2 text-emerald-950 font-bold text-sm sm:text-base">
                    <ShieldCheck className="w-5 h-5 text-emerald-700 shrink-0" aria-hidden="true" />
                    Trava de Privacidade LGPD/ECA Verificada
                  </div>
                  <span className="text-xs font-semibold px-2.5 py-1 rounded-full bg-white text-emerald-900 border border-emerald-200">
                    {outputs.lgpdReport.totalBloqueios > 0
                      ? `${outputs.lgpdReport.totalBloqueios} dado(s) pessoal(is) bloqueado(s)`
                      : 'Nenhum dado pessoal exposto • 100% agregado'}
                  </span>
                </div>

                {outputs.lgpdReport.itensBloqueados.length > 0 ? (
                  <div className="mt-3 space-y-1.5">
                    <p className="text-xs sm:text-sm text-emerald-900">
                      Os seguintes itens foram automaticamente interceptados e anonimizados antes da geração dos textos abaixo:
                    </p>
                    <ul className="grid grid-cols-1 md:grid-cols-2 gap-1.5 text-xs">
                      {outputs.lgpdReport.itensBloqueados.map((item, idx) => (
                        <li
                          key={`${item.categoria}-${idx}`}
                          className="bg-white border border-emerald-200 rounded-lg px-2.5 py-1.5 flex flex-wrap items-center gap-1.5 text-slate-800"
                        >
                          <span className="font-semibold text-emerald-900">
                            {item.categoria}:
                          </span>
                          <span className="line-through text-red-700">{item.original}</span>
                          <span>→</span>
                          <span className="font-semibold text-emerald-700">
                            {item.substituicao}
                          </span>
                        </li>
                      ))}
                    </ul>
                  </div>
                ) : (
                  <p className="text-xs sm:text-sm text-emerald-900 mt-1.5">
                    Todos os números apresentados são estritamente agregados. Nenhum nome próprio de menor, idade individual ou condição de saúde foi incluído nas saídas externas.
                  </p>
                )}
              </div>

              {/* Cards lado a lado */}
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
                {/* Card 1: WhatsApp & Instagram */}
                <div className="rounded-2xl border-2 border-orange-200 bg-orange-50/40 p-4 sm:p-5 flex flex-col justify-between gap-4">
                  <div className="space-y-3">
                    <div className="flex items-center justify-between gap-2">
                      <div className="flex items-center gap-2">
                        <div className="w-9 h-9 rounded-xl bg-orange-100 text-cuida-orange flex items-center justify-center shrink-0">
                          <MessageCircle className="w-5 h-5" aria-hidden="true" />
                        </div>
                        <div>
                          <h3 className="text-base font-bold text-slate-900">
                            Divulgação Comunitária
                          </h3>
                          <p className="text-xs text-slate-600">
                            Pronto para WhatsApp das famílias e Instagram territorial
                          </p>
                        </div>
                      </div>
                    </div>

                    <pre className="whitespace-pre-wrap font-sans text-sm text-slate-800 bg-white border border-orange-200 rounded-xl p-4 leading-relaxed max-h-80 overflow-y-auto">
                      {outputs.whatsappInstagram}
                    </pre>
                  </div>

                  <div className="flex flex-col sm:flex-row gap-2">
                    <button
                      type="button"
                      onClick={() => copyText(outputs.whatsappInstagram, 'whatsapp')}
                      className={`flex-1 inline-flex items-center justify-center gap-2 px-4 py-3 rounded-xl font-bold text-sm shadow-sm transition-colors ${
                        copiedKey === 'whatsapp'
                          ? 'bg-emerald-600 text-white'
                          : 'bg-cuida-orange hover:bg-orange-700 text-white'
                      }`}
                    >
                      {copiedKey === 'whatsapp' ? (
                        <>
                          <Check className="w-4 h-4" aria-hidden="true" />
                          Texto Copiado!
                        </>
                      ) : (
                        <>
                          <Copy className="w-4 h-4" aria-hidden="true" />
                          Copiar Texto
                        </>
                      )}
                    </button>
                    <button
                      type="button"
                      onClick={() => handleDownloadPdf('comunitario')}
                      disabled={downloadingKind !== null}
                      className="inline-flex items-center justify-center gap-2 px-4 py-3 rounded-xl font-bold text-sm bg-white hover:bg-orange-50 text-orange-900 border border-orange-300 transition-colors disabled:opacity-50"
                    >
                      {downloadingKind === 'comunitario' ? (
                        <Loader2 className="w-4 h-4 animate-spin" aria-hidden="true" />
                      ) : (
                        <Download className="w-4 h-4" aria-hidden="true" />
                      )}
                      Baixar PDF
                    </button>
                  </div>
                </div>

                {/* Card 2: Boletim Executivo */}
                <div className="rounded-2xl border-2 border-sky-200 bg-sky-50/40 p-4 sm:p-5 flex flex-col justify-between gap-4">
                  <div className="space-y-3">
                    <div className="flex items-center justify-between gap-2">
                      <div className="flex items-center gap-2">
                        <div className="w-9 h-9 rounded-xl bg-sky-100 text-cuida-blue flex items-center justify-center shrink-0">
                          <FileText className="w-5 h-5" aria-hidden="true" />
                        </div>
                        <div>
                          <h3 className="text-base font-bold text-slate-900">
                            Boletim Executivo de Prestação de Contas
                          </h3>
                          <p className="text-xs text-slate-600">
                            Pronto para e-mail e relatórios a doadores e parceiros
                          </p>
                        </div>
                      </div>
                    </div>

                    <pre className="whitespace-pre-wrap font-sans text-sm text-slate-800 bg-white border border-sky-200 rounded-xl p-4 leading-relaxed max-h-80 overflow-y-auto">
                      {outputs.boletimExecutivo}
                    </pre>
                  </div>

                  <div className="flex flex-col sm:flex-row gap-2">
                    <button
                      type="button"
                      onClick={() => copyText(outputs.boletimExecutivo, 'boletim')}
                      className={`flex-1 inline-flex items-center justify-center gap-2 px-4 py-3 rounded-xl font-bold text-sm shadow-sm transition-colors ${
                        copiedKey === 'boletim'
                          ? 'bg-emerald-600 text-white'
                          : 'bg-cuida-blue hover:bg-cuida-blueLight text-white'
                      }`}
                    >
                      {copiedKey === 'boletim' ? (
                        <>
                          <Check className="w-4 h-4" aria-hidden="true" />
                          Relatório Copiado!
                        </>
                      ) : (
                        <>
                          <Copy className="w-4 h-4" aria-hidden="true" />
                          Copiar Relatório
                        </>
                      )}
                    </button>
                    <button
                      type="button"
                      onClick={() => handleDownloadPdf('boletim')}
                      disabled={downloadingKind !== null}
                      className="inline-flex items-center justify-center gap-2 px-4 py-3 rounded-xl font-bold text-sm bg-white hover:bg-sky-50 text-sky-900 border border-sky-300 transition-colors disabled:opacity-50"
                    >
                      {downloadingKind === 'boletim' ? (
                        <Loader2 className="w-4 h-4 animate-spin" aria-hidden="true" />
                      ) : (
                        <Download className="w-4 h-4" aria-hidden="true" />
                      )}
                      Baixar PDF
                    </button>
                  </div>
                </div>
              </div>

              {pdfError && (
                <div
                  role="alert"
                  className="rounded-xl border border-red-200 bg-red-50 px-4 py-2.5 text-sm font-medium text-red-800"
                >
                  {pdfError}
                </div>
              )}

              {/* Envio do PDF por e-mail para voluntários e/ou organizações externas */}
              <SendReportEmailPanel
                volunteers={volunteers}
                outputs={outputs}
                metrics={metrics}
                onDownloadPdf={handleDownloadPdf}
                downloadingKind={downloadingKind}
              />
            </>
          )}
        </div>
      </div>
    </div>
  );
}
