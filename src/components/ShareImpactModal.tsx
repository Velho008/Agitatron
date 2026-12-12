'use client';

import { useEffect, useState } from 'react';
import {
  Check,
  Copy,
  Download,
  FileText,
  Instagram,
  Loader2,
  MessageCircle,
  RefreshCw,
  ShieldCheck,
} from 'lucide-react';
import SendReportEmailPanel from '@/components/SendReportEmailPanel';
import {
  ReportKind,
  ReportMetricsSummary,
  ShareOutputs,
  Volunteer,
} from '@/types/cuidasimples';

interface ShareImpactViewProps {
  isLoading: boolean;
  outputs: ShareOutputs | null;
  volunteers: Volunteer[];
  metrics: ReportMetricsSummary;
  hasManualEdit: boolean;
  onManualEdit: () => void;
  onRegenerate: () => void;
  onRecordReportCopy?: (
    channel:
      | 'comunitario_whatsapp'
      | 'comunitario_instagram'
      | 'boletim_executivo'
      | 'pdf_download'
      | 'email_pdf'
  ) => void;
}

function buildInstagramCaption(whatsappText: string): string {
  const cleaned = whatsappText
    .replace(/\*([^*]+)\*/g, '$1')
    .replace(/_([^_]+)_/g, '$1')
    .trim();

  return [
    cleaned,
    '',
    '#ProgramaQuemAmaCuida #Recife #ImpactoSocial #EducacaoInfantil #CulturaEEsporte #AutonomiaERenda',
  ].join('\n');
}

export default function ShareImpactView({
  isLoading,
  outputs,
  volunteers,
  metrics,
  hasManualEdit,
  onManualEdit,
  onRegenerate,
  onRecordReportCopy,
}: ShareImpactViewProps) {
  const [socialChannel, setSocialChannel] = useState<'whatsapp' | 'instagram'>('whatsapp');
  const [whatsappDraft, setWhatsappDraft] = useState('');
  const [instagramDraft, setInstagramDraft] = useState('');
  const [boletimDraft, setBoletimDraft] = useState('');
  const [copiedKey, setCopiedKey] = useState<'social' | 'boletim' | null>(null);
  const [downloadingKind, setDownloadingKind] = useState<ReportKind | null>(null);
  const [pdfError, setPdfError] = useState<string | null>(null);

  // Sincroniza campos editáveis sempre que a IA gerar ou regenerar os textos
  useEffect(() => {
    if (!outputs) return;
    setWhatsappDraft(outputs.whatsappInstagram);
    setInstagramDraft(buildInstagramCaption(outputs.whatsappInstagram));
    setBoletimDraft(outputs.boletimExecutivo);
  }, [outputs]);

  const activeSocialText = socialChannel === 'whatsapp' ? whatsappDraft : instagramDraft;

  // Monta os outputs atuais respeitando qualquer edição manual feita nos textareas
  const effectiveOutputs: ShareOutputs | null = outputs
    ? {
        ...outputs,
        whatsappInstagram: activeSocialText || outputs.whatsappInstagram,
        boletimExecutivo: boletimDraft || outputs.boletimExecutivo,
      }
    : null;

  async function handleDownloadPdf(kind: ReportKind) {
    if (!effectiveOutputs) return;
    setPdfError(null);
    setDownloadingKind(kind);
    try {
      const response = await fetch('/api/reports/pdf', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          reportKind: kind,
          outputs: effectiveOutputs,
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
      onRecordReportCopy?.('pdf_download');
    } catch {
      setPdfError('Erro de conexão ao baixar o PDF.');
    } finally {
      setDownloadingKind(null);
    }
  }

  async function copyText(content: string, key: 'social' | 'boletim') {
    try {
      await navigator.clipboard.writeText(content);
    } catch {
      const textarea = document.createElement('textarea');
      textarea.value = content;
      document.body.appendChild(textarea);
      textarea.select();
      document.execCommand('copy');
      document.body.removeChild(textarea);
    }
    setCopiedKey(key);
    if (onRecordReportCopy) {
      if (key === 'boletim') {
        onRecordReportCopy('boletim_executivo');
      } else {
        onRecordReportCopy(
          socialChannel === 'whatsapp'
            ? 'comunitario_whatsapp'
            : 'comunitario_instagram'
        );
      }
    }
    setTimeout(() => setCopiedKey(null), 2500);
  }

  return (
    <section aria-label="Compartilhar e Relatórios" className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div>
          <h1 className="text-2xl font-bold text-[#0F172A]">
            Compartilhar & Relatórios
          </h1>
          <p className="text-sm text-slate-600">
            Textos gerados pela IA com base nas entregas reais. Edite livremente antes de copiar, baixar em PDF ou enviar por e-mail.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2.5 self-start sm:self-auto">
          {hasManualEdit && (
            <span className="text-xs font-semibold px-3 py-1.5 rounded-full bg-amber-50 text-amber-900 border border-amber-200">
              Editado manualmente
            </span>
          )}
          <button
            type="button"
            onClick={onRegenerate}
            disabled={isLoading}
            className="min-h-[44px] px-4 rounded-xl bg-white hover:bg-slate-100 border border-slate-300 text-[#1E3A8A] font-semibold text-sm inline-flex items-center justify-center gap-2 transition-colors"
          >
            <RefreshCw
              className={`w-4 h-4 ${isLoading ? 'animate-spin' : ''}`}
              aria-hidden="true"
            />
            Regenerar com IA
          </button>
        </div>
      </div>

      {isLoading && !outputs ? (
        <div className="bg-white border border-slate-200 rounded-2xl p-12 flex flex-col items-center justify-center gap-3 text-slate-600">
          <Loader2 className="w-7 h-7 animate-spin text-[#1E3A8A]" />
          <p className="text-sm font-medium">Preparando textos com proteção LGPD/ECA...</p>
        </div>
      ) : (
        <>
          {/* Faixa de indicadores reais sincronizados com o PDF e E-mail */}
          <div className="bg-white border border-slate-200 rounded-2xl p-4 shadow-sm">
            <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
              <p className="text-xs font-bold uppercase tracking-wide text-slate-600">
                Dados reais sincronizados automaticamente no PDF e no E-mail
              </p>
              <span className="text-xs font-semibold text-emerald-700">
                Atualizado com Painel, Kanban, Equipe e Metas
              </span>
            </div>
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5 text-center">
              <div className="rounded-xl bg-slate-50 border border-slate-200 px-3 py-2">
                <p className="text-[11px] text-slate-500">Beneficiários Ativos</p>
                <p className="text-base font-bold text-[#1E3A8A]">{metrics.totalBeneficiaries}</p>
              </div>
              <div className="rounded-xl bg-slate-50 border border-slate-200 px-3 py-2">
                <p className="text-[11px] text-slate-500">Oficinas Concluídas</p>
                <p className="text-base font-bold text-[#1E3A8A]">
                  {metrics.completedTasks}/{metrics.totalTasks}
                </p>
              </div>
              <div className="rounded-xl bg-slate-50 border border-slate-200 px-3 py-2">
                <p className="text-[11px] text-slate-500">Metas Batidas</p>
                <p className="text-base font-bold text-[#059669]">
                  {metrics.goalsSummary
                    ? `${metrics.goalsSummary.metasBatidas}/${metrics.goalsSummary.totalMetas}`
                    : '—'}
                </p>
              </div>
              <div className="rounded-xl bg-slate-50 border border-slate-200 px-3 py-2">
                <p className="text-[11px] text-slate-500">Conclusão no Prazo</p>
                <p className="text-base font-bold text-[#EA580C]">
                  {metrics.goalsSummary ? `${metrics.goalsSummary.taxaConclusaoNoPrazo}%` : '—'}
                </p>
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 items-stretch">
            {/* Coluna Esquerda: Divulgação Comunitária (WhatsApp & Instagram editáveis) */}
            <article className="bg-white border border-slate-200 rounded-2xl p-5 sm:p-6 shadow-sm flex flex-col justify-between gap-4">
              <div className="space-y-4">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                  <div>
                    <h2 className="text-lg font-bold text-[#0F172A]">
                      Divulgação Comunitária
                    </h2>
                    <p className="text-sm text-slate-600">
                      Edite livremente para WhatsApp ou Instagram.
                    </p>
                  </div>

                  <div
                    className="inline-flex p-1 rounded-xl bg-slate-100 border border-slate-200 self-start sm:self-auto"
                    role="tablist"
                    aria-label="Canal comunitário"
                  >
                    <button
                      type="button"
                      role="tab"
                      aria-selected={socialChannel === 'whatsapp'}
                      onClick={() => setSocialChannel('whatsapp')}
                      className={`min-h-[44px] px-3.5 rounded-lg text-sm font-semibold inline-flex items-center gap-1.5 transition-colors ${
                        socialChannel === 'whatsapp'
                          ? 'bg-white text-[#0F172A] shadow-sm'
                          : 'text-slate-600 hover:text-[#0F172A]'
                      }`}
                    >
                      <MessageCircle className="w-4 h-4 text-[#059669]" aria-hidden="true" />
                      WhatsApp
                    </button>
                    <button
                      type="button"
                      role="tab"
                      aria-selected={socialChannel === 'instagram'}
                      onClick={() => setSocialChannel('instagram')}
                      className={`min-h-[44px] px-3.5 rounded-lg text-sm font-semibold inline-flex items-center gap-1.5 transition-colors ${
                        socialChannel === 'instagram'
                          ? 'bg-white text-[#0F172A] shadow-sm'
                          : 'text-slate-600 hover:text-[#0F172A]'
                      }`}
                    >
                      <Instagram className="w-4 h-4 text-[#EA580C]" aria-hidden="true" />
                      Instagram
                    </button>
                  </div>
                </div>

                <div>
                  <label htmlFor="social-textarea" className="sr-only">
                    Texto editável de divulgação comunitária
                  </label>
                  <textarea
                    id="social-textarea"
                    rows={13}
                    value={activeSocialText}
                    onChange={(e) => {
                      onManualEdit();
                      if (socialChannel === 'whatsapp') {
                        setWhatsappDraft(e.target.value);
                      } else {
                        setInstagramDraft(e.target.value);
                      }
                    }}
                    className="w-full rounded-xl border border-slate-300 focus:border-[#1E3A8A] focus:ring-2 focus:ring-blue-100 outline-none p-4 text-sm text-[#0F172A] leading-relaxed bg-slate-50 focus:bg-white transition-colors resize-y"
                  />
                </div>
              </div>

              <div className="flex flex-col sm:flex-row gap-2.5">
                <button
                  type="button"
                  onClick={() => copyText(activeSocialText, 'social')}
                  className={`flex-1 min-h-[48px] px-5 rounded-xl font-bold text-base inline-flex items-center justify-center gap-2 shadow-sm transition-colors ${
                    copiedKey === 'social'
                      ? 'bg-[#059669] text-white'
                      : 'bg-[#EA580C] hover:bg-orange-700 text-white'
                  }`}
                >
                  {copiedKey === 'social' ? (
                    <>
                      <Check className="w-5 h-5" aria-hidden="true" />
                      Texto Copiado!
                    </>
                  ) : (
                    <>
                      <Copy className="w-5 h-5" aria-hidden="true" />
                      Copiar ({socialChannel === 'whatsapp' ? 'WhatsApp' : 'Instagram'})
                    </>
                  )}
                </button>
                <button
                  type="button"
                  onClick={() => handleDownloadPdf('comunitario')}
                  disabled={downloadingKind !== null || !effectiveOutputs}
                  className="min-h-[48px] px-4 rounded-xl font-bold text-sm bg-white hover:bg-orange-50 text-orange-900 border border-orange-300 inline-flex items-center justify-center gap-2 transition-colors disabled:opacity-50"
                >
                  {downloadingKind === 'comunitario' ? (
                    <Loader2 className="w-4 h-4 animate-spin" aria-hidden="true" />
                  ) : (
                    <Download className="w-4 h-4" aria-hidden="true" />
                  )}
                  Baixar PDF
                </button>
              </div>
            </article>

            {/* Coluna Direita: Boletim Executivo editável */}
            <article className="bg-white border border-slate-200 rounded-2xl p-5 sm:p-6 shadow-sm flex flex-col justify-between gap-4">
              <div className="space-y-4">
                <div className="flex items-start gap-3">
                  <div className="w-10 h-10 rounded-xl bg-blue-50 text-[#1E3A8A] flex items-center justify-center shrink-0">
                    <FileText className="w-5 h-5" aria-hidden="true" />
                  </div>
                  <div>
                    <h2 className="text-lg font-bold text-[#0F172A]">
                      Boletim Executivo para Doadores e Parceiros
                    </h2>
                    <p className="text-sm text-slate-600">
                      Métricas consolidadas por eixo, totalmente editável antes de enviar.
                    </p>
                  </div>
                </div>

                <div>
                  <label htmlFor="boletim-textarea" className="sr-only">
                    Texto editável do boletim executivo para doadores e parceiros
                  </label>
                  <textarea
                    id="boletim-textarea"
                    rows={13}
                    value={boletimDraft}
                    onChange={(e) => {
                      onManualEdit();
                      setBoletimDraft(e.target.value);
                    }}
                    className="w-full rounded-xl border border-slate-300 focus:border-[#1E3A8A] focus:ring-2 focus:ring-blue-100 outline-none p-4 text-sm text-[#0F172A] leading-relaxed bg-slate-50 focus:bg-white transition-colors resize-y"
                  />
                </div>
              </div>

              <div className="flex flex-col sm:flex-row gap-2.5">
                <button
                  type="button"
                  onClick={() => copyText(boletimDraft, 'boletim')}
                  className={`flex-1 min-h-[48px] px-5 rounded-xl font-bold text-base inline-flex items-center justify-center gap-2 shadow-sm transition-colors ${
                    copiedKey === 'boletim'
                      ? 'bg-[#059669] text-white'
                      : 'bg-[#1E3A8A] hover:bg-blue-900 text-white'
                  }`}
                >
                  {copiedKey === 'boletim' ? (
                    <>
                      <Check className="w-5 h-5" aria-hidden="true" />
                      Relatório Copiado!
                    </>
                  ) : (
                    <>
                      <Copy className="w-5 h-5" aria-hidden="true" />
                      Copiar Relatório
                    </>
                  )}
                </button>
                <button
                  type="button"
                  onClick={() => handleDownloadPdf('boletim')}
                  disabled={downloadingKind !== null || !effectiveOutputs}
                  className="min-h-[48px] px-4 rounded-xl font-bold text-sm bg-white hover:bg-blue-50 text-[#1E3A8A] border border-blue-300 inline-flex items-center justify-center gap-2 transition-colors disabled:opacity-50"
                >
                  {downloadingKind === 'boletim' ? (
                    <Loader2 className="w-4 h-4 animate-spin" aria-hidden="true" />
                  ) : (
                    <Download className="w-4 h-4" aria-hidden="true" />
                  )}
                  Baixar PDF
                </button>
              </div>
            </article>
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
          {effectiveOutputs && (
            <SendReportEmailPanel
              volunteers={volunteers}
              outputs={effectiveOutputs}
              metrics={metrics}
              onDownloadPdf={handleDownloadPdf}
              downloadingKind={downloadingKind}
              onRecordEmailSent={() => onRecordReportCopy?.('email_pdf')}
            />
          )}
        </>
      )}

      {/* Indicador discreto LGPD/ECA */}
      <div className="flex flex-wrap items-center justify-between gap-2 px-4 py-3 rounded-xl bg-emerald-50/80 border border-emerald-200 text-xs sm:text-sm text-emerald-950">
        <div className="flex items-center gap-2 font-medium">
          <ShieldCheck className="w-4 h-4 text-[#059669] shrink-0" aria-hidden="true" />
          <span>Dados pessoais de crianças protegidos automaticamente (LGPD/ECA)</span>
        </div>
        {outputs && outputs.lgpdReport.totalBloqueios > 0 && (
          <span className="text-xs font-semibold text-[#059669]">
            {outputs.lgpdReport.totalBloqueios}{' '}
            {outputs.lgpdReport.totalBloqueios === 1
              ? 'dado sensível protegido nesta sessão'
              : 'dados sensíveis protegidos nesta sessão'}
          </span>
        )}
      </div>
    </section>
  );
}
