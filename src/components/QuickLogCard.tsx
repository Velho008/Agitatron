'use client';

import { useState } from 'react';
import {
  CheckCircle2,
  Loader2,
  MessageSquarePlus,
  ShieldAlert,
  ShieldCheck,
  Sparkles,
} from 'lucide-react';
import { EIXOS_META, QUICK_LOG_EXAMPLES } from '@/data/syntheticData';
import { ActivityLogEntry, QuickLogParseResult } from '@/types/cuidasimples';

interface QuickLogCardProps {
  isProcessing: boolean;
  lastResult: QuickLogParseResult | null;
  activityLogs: ActivityLogEntry[];
  onSubmitLog: (text: string) => Promise<void>;
}

export default function QuickLogCard({
  isProcessing,
  lastResult,
  activityLogs,
  onSubmitLog,
}: QuickLogCardProps) {
  const [text, setText] = useState('');

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    const cleaned = text.trim();
    if (!cleaned || isProcessing) return;
    await onSubmitLog(cleaned);
    setText('');
  }

  return (
    <section
      aria-label="Entrada única IA Trabalhe Para Nós"
      className="bg-white border-2 border-sky-200 rounded-2xl p-5 sm:p-6 shadow-sm"
    >
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2 mb-4">
        <div className="flex items-center gap-3">
          <div className="w-11 h-11 rounded-2xl bg-cuida-blueSoft text-cuida-blue flex items-center justify-center shrink-0">
            <MessageSquarePlus className="w-6 h-6" aria-hidden="true" />
          </div>
          <div>
            <h2 className="text-lg sm:text-xl font-bold text-slate-900">
              IA Trabalhe Para Nós — Registro em 20 Segundos
            </h2>
            <p className="text-sm text-slate-600">
              Conte em uma frase simples como foi a oficina. A IA atualiza o quadro, cria pendências e protege dados de menores.
            </p>
          </div>
        </div>
        <span className="inline-flex items-center gap-1.5 self-start sm:self-center text-xs font-semibold px-3 py-1.5 rounded-full bg-emerald-50 text-emerald-800 border border-emerald-200">
          <ShieldCheck className="w-4 h-4 text-emerald-600" aria-hidden="true" />
          Trava LGPD/ECA Ativa
        </span>
      </div>

      {/* Exemplos clicáveis rápidos para demonstração */}
      <div className="mb-3">
        <p className="text-xs font-semibold uppercase tracking-wide text-slate-500 mb-2">
          Clique para testar um relato realístico (100% sintético):
        </p>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-2.5">
          {QUICK_LOG_EXAMPLES.map((example) => (
            <button
              key={example.id}
              type="button"
              onClick={() => setText(example.text)}
              className="text-left p-3 rounded-xl border border-slate-200 hover:border-cuida-blue hover:bg-sky-50/60 transition-colors group"
            >
              <div className="flex items-center justify-between gap-2 mb-1">
                <span className="text-[11px] font-bold px-2 py-0.5 rounded-full bg-orange-100 text-orange-900">
                  {example.badge}
                </span>
                <span className="text-xs font-semibold text-cuida-blue group-hover:underline">
                  Usar exemplo
                </span>
              </div>
              <p className="text-xs text-slate-700 line-clamp-2">{example.text}</p>
            </button>
          ))}
        </div>
      </div>

      <form onSubmit={handleSubmit} className="space-y-3">
        <label htmlFor="quick-log-input" className="sr-only">
          Relato rápido da oficina ou atividade
        </label>
        <textarea
          id="quick-log-input"
          rows={3}
          value={text}
          onChange={(e) => setText(e.target.value)}
          placeholder='Ex.: "Concluímos a roda de capoeira com 24 crianças hoje. O João Pedro, 4 anos, faltou por gripe e precisamos comprar frutas para sexta."'
          className="w-full rounded-xl border-2 border-slate-200 focus:border-cuida-blue focus:ring-2 focus:ring-sky-200 outline-none p-4 text-base text-slate-900 placeholder:text-slate-400 transition-colors resize-y"
        />

        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <p className="text-xs text-slate-500">
            Entrada única → atualiza Kanban, soma atendimentos, cria tarefas pendentes e anonimiza nomes/saúde automaticamente.
          </p>
          <button
            type="submit"
            disabled={isProcessing || !text.trim()}
            className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-xl bg-cuida-green hover:bg-emerald-700 disabled:bg-slate-300 disabled:cursor-not-allowed text-white font-bold text-base shadow-sm transition-colors shrink-0"
          >
            {isProcessing ? (
              <>
                <Loader2 className="w-5 h-5 animate-spin" aria-hidden="true" />
                Processando com IA...
              </>
            ) : (
              <>
                <Sparkles className="w-5 h-5 text-amber-200" aria-hidden="true" />
                Processar com IA
              </>
            )}
          </button>
        </div>
      </form>

      {/* Feedback imediato da última execução da IA */}
      {lastResult && (
        <div className="mt-4 rounded-xl border border-emerald-200 bg-emerald-50/70 p-4 space-y-3">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div className="flex items-center gap-2 text-emerald-950 font-bold text-sm sm:text-base">
              <CheckCircle2 className="w-5 h-5 text-emerald-600 shrink-0" aria-hidden="true" />
              Registro processado automaticamente!
            </div>
            <span className="text-xs font-medium px-2.5 py-1 rounded-full bg-white text-slate-700 border border-emerald-200">
              Motor:{' '}
              {lastResult.fonteIA === 'motor_deterministico'
                ? 'IA Local Segura (Offline)'
                : lastResult.fonteIA === 'gemini'
                  ? 'Gemini + Trava LGPD'
                  : 'OpenAI + Trava LGPD'}
            </span>
          </div>

          <p className="text-sm text-emerald-950 font-medium">{lastResult.explicacaoIA}</p>

          <div className="bg-white rounded-lg border border-emerald-200 p-3 text-sm text-slate-700">
            <span className="text-xs font-bold uppercase text-slate-500 block mb-1">
              Texto salvo no histórico (já higienizado):
            </span>
            “{lastResult.resumoLimpo}”
          </div>

          {/* Aviso explícito de proteção LGPD/ECA */}
          {lastResult.lgpd.hadSensitiveData && (
            <div className="rounded-lg border border-amber-300 bg-amber-50 p-3.5">
              <div className="flex items-center gap-2 text-amber-950 font-bold text-sm mb-2">
                <ShieldAlert className="w-4 h-4 text-amber-700 shrink-0" aria-hidden="true" />
                Trava LGPD/ECA Aplicada — {lastResult.lgpd.redactedItems.length} dado(s) pessoal(is) ou sensível(is) protegido(s):
              </div>
              <ul className="space-y-1 text-xs sm:text-sm text-amber-950">
                {lastResult.lgpd.redactedItems.map((item, idx) => (
                  <li key={`${item.categoria}-${idx}`} className="flex flex-wrap items-center gap-1.5">
                    <span className="font-semibold">• {item.categoria}:</span>
                    <span className="px-1.5 py-0.5 rounded bg-amber-200/70 line-through text-amber-900">
                      {item.original}
                    </span>
                    <span>→</span>
                    <span className="px-1.5 py-0.5 rounded bg-emerald-100 text-emerald-900 font-semibold">
                      {item.substituicao}
                    </span>
                  </li>
                ))}
              </ul>
            </div>
          )}
        </div>
      )}

      {/* Histórico compacto dos últimos registros */}
      {activityLogs.length > 0 && (
        <div className="mt-4 pt-4 border-t border-slate-100">
          <h3 className="text-xs font-bold uppercase tracking-wide text-slate-500 mb-2">
            Últimos registros processados nesta sessão ({activityLogs.length})
          </h3>
          <div className="space-y-2">
            {activityLogs.slice(0, 3).map((log) => (
              <div
                key={log.id}
                className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 text-xs sm:text-sm bg-slate-50 border border-slate-200 rounded-xl px-3.5 py-2.5"
              >
                <div className="flex items-start gap-2">
                  <span
                    className={`shrink-0 text-[11px] font-bold px-2 py-0.5 rounded-full ${EIXOS_META[log.eixo].badgeBg} ${EIXOS_META[log.eixo].badgeText}`}
                  >
                    {EIXOS_META[log.eixo].shortLabel}
                  </span>
                  <span className="text-slate-700">{log.resumoLimpo}</span>
                </div>
                {log.lgpdBloqueios.length > 0 && (
                  <span className="inline-flex items-center gap-1 shrink-0 text-[11px] font-semibold px-2 py-0.5 rounded-full bg-emerald-100 text-emerald-900">
                    <ShieldCheck className="w-3.5 h-3.5" aria-hidden="true" />
                    {log.lgpdBloqueios.length} LGPD
                  </span>
                )}
              </div>
            ))}
          </div>
        </div>
      )}
    </section>
  );
}
