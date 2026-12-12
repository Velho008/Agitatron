'use client';

import { useState } from 'react';
import {
  Check,
  Copy,
  FileText,
  Loader2,
  MessageCircle,
  ShieldCheck,
  X,
} from 'lucide-react';
import { ShareOutputs } from '@/types/cuidasimples';

interface ShareImpactModalProps {
  isOpen: boolean;
  isLoading: boolean;
  outputs: ShareOutputs | null;
  onClose: () => void;
}

export default function ShareImpactModal({
  isOpen,
  isLoading,
  outputs,
  onClose,
}: ShareImpactModalProps) {
  const [copiedKey, setCopiedKey] = useState<'whatsapp' | 'boletim' | null>(null);

  if (!isOpen) return null;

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

                  <button
                    type="button"
                    onClick={() => copyText(outputs.whatsappInstagram, 'whatsapp')}
                    className={`w-full inline-flex items-center justify-center gap-2 px-4 py-3 rounded-xl font-bold text-sm shadow-sm transition-colors ${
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

                  <button
                    type="button"
                    onClick={() => copyText(outputs.boletimExecutivo, 'boletim')}
                    className={`w-full inline-flex items-center justify-center gap-2 px-4 py-3 rounded-xl font-bold text-sm shadow-sm transition-colors ${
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
                </div>
              </div>
            </>
          )}
        </div>
      </div>
    </div>
  );
}
