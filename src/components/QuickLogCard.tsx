'use client';

import { useState } from 'react';
import {
  Check,
  CheckCircle2,
  ClipboardCheck,
  Loader2,
  ShieldCheck,
  Sparkles,
  Trash2,
} from 'lucide-react';
import { EIXOS_META, QUICK_LOG_EXAMPLES } from '@/data/syntheticData';
import {
  Eixo,
  NewTaskProposal,
  QuickLogParseResult,
  TaskStatus,
  Volunteer,
} from '@/types/cuidasimples';

export interface PendingKanbanDraft {
  id: string;
  criadoEmISO: string;
  tipo: 'atualizar_tarefa' | 'nova_tarefa';
  eixo: Eixo;
  resumoAcao: string;
  detalhe: string;
  taskId?: string;
  novoStatus?: TaskStatus;
  novaTarefa?: NewTaskProposal;
}

interface QuickLogCardProps {
  isProcessing: boolean;
  lastResult: QuickLogParseResult | null;
  pendingDrafts: PendingKanbanDraft[];
  volunteers: Volunteer[];
  onSubmitLog: (text: string) => Promise<void>;
  onApproveDraft: (draftId: string) => void;
  onDiscardDraft: (draftId: string) => void;
  onApproveAllDrafts: () => void;
}

export default function QuickLogCard({
  isProcessing,
  lastResult,
  pendingDrafts,
  volunteers,
  onSubmitLog,
  onApproveDraft,
  onDiscardDraft,
  onApproveAllDrafts,
}: QuickLogCardProps) {
  const [text, setText] = useState('');

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    const cleaned = text.trim();
    if (!cleaned || isProcessing) return;
    await onSubmitLog(cleaned);
    setText('');
  }

  function getVolunteerName(id: string | null | undefined): string {
    if (!id) return 'A definir pela gestão';
    return volunteers.find((v) => v.id === id)?.nome ?? 'A definir pela gestão';
  }

  return (
    <section
      aria-label="Registrar acontecimentos de hoje"
      className="max-w-3xl mx-auto space-y-6"
    >
      {/* Cartão Principal — Entrada Única em 20s */}
      <div className="bg-white border border-slate-200 rounded-2xl p-6 sm:p-8 shadow-sm space-y-5">
        <div className="space-y-1.5">
          <h1 className="text-2xl sm:text-3xl font-bold text-[#0F172A] tracking-tight">
            O que aconteceu hoje nas oficinas?
          </h1>
          <p className="text-sm sm:text-base text-slate-600">
            Escreva uma frase simples. A IA organiza as sugestões de atualização para você aprovar e protege automaticamente dados de crianças.
          </p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          <label htmlFor="quick-log-input" className="sr-only">
            Relato rápido do dia
          </label>
          <textarea
            id="quick-log-input"
            rows={4}
            value={text}
            onChange={(e) => setText(e.target.value)}
            placeholder='Ex.: "Concluímos a roda de capoeira com 24 crianças hoje. O João Pedro, 4 anos, faltou por gripe e precisamos comprar frutas para sexta."'
            className="w-full rounded-xl border border-slate-300 focus:border-[#1E3A8A] focus:ring-2 focus:ring-blue-100 outline-none p-4 text-base text-[#0F172A] placeholder:text-slate-400 transition-colors resize-y"
          />

          {/* 3 botões compactos de exemplo clicável */}
          <div className="space-y-2">
            <p className="text-xs font-medium text-slate-500">
              Ou teste com um exemplo pronto:
            </p>
            <div className="flex flex-wrap gap-2">
              {QUICK_LOG_EXAMPLES.map((example) => (
                <button
                  key={example.id}
                  type="button"
                  onClick={() => setText(example.text)}
                  className="min-h-[44px] px-3.5 py-2 rounded-xl border border-slate-200 bg-slate-50 hover:bg-slate-100 hover:border-slate-300 text-xs sm:text-sm font-medium text-slate-700 transition-colors text-left"
                >
                  {example.label}
                </button>
              ))}
            </div>
          </div>

          <div className="pt-1 flex justify-end">
            <button
              type="submit"
              disabled={isProcessing || !text.trim()}
              className="w-full sm:w-auto min-h-[48px] px-7 py-3 rounded-xl bg-[#EA580C] hover:bg-orange-700 disabled:bg-slate-300 disabled:cursor-not-allowed text-white font-bold text-base inline-flex items-center justify-center gap-2 shadow-sm transition-colors"
            >
              {isProcessing ? (
                <>
                  <Loader2 className="w-5 h-5 animate-spin" aria-hidden="true" />
                  Preparando rascunhos...
                </>
              ) : (
                <>
                  <Sparkles className="w-5 h-5" aria-hidden="true" />
                  Registrar com IA
                </>
              )}
            </button>
          </div>
        </form>
      </div>

      {/* Feedback limpo pós-envio */}
      {lastResult && (
        <div className="bg-white border border-slate-200 rounded-2xl p-5 sm:p-6 shadow-sm space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div className="flex items-center gap-2 text-[#0F172A] font-bold text-base">
              <CheckCircle2 className="w-5 h-5 text-[#059669] shrink-0" aria-hidden="true" />
              Resumo preparado pela IA
            </div>
            <span
              className={`text-xs font-semibold px-2.5 py-1 rounded-full ${EIXOS_META[lastResult.eixoDetectado].badgeBg} ${EIXOS_META[lastResult.eixoDetectado].badgeText}`}
            >
              {EIXOS_META[lastResult.eixoDetectado].shortLabel}
            </span>
          </div>

          <div className="flex flex-wrap gap-3 text-sm text-slate-700">
            {lastResult.beneficiariosSomados > 0 && (
              <span className="px-3 py-1 rounded-lg bg-emerald-50 text-[#059669] font-semibold">
                +{lastResult.beneficiariosSomados} atendimentos somados
              </span>
            )}
            <span className="px-3 py-1 rounded-lg bg-slate-100 text-slate-700 font-medium">
              Texto higienizado salvo para os relatórios de impacto
            </span>
          </div>

          <p className="text-sm text-slate-700 bg-slate-50 border border-slate-200 rounded-xl p-3.5 leading-relaxed">
            “{lastResult.resumoLimpo}”
          </p>

          {/* Aviso discreto de proteção LGPD/ECA */}
          {lastResult.lgpd.hadSensitiveData && (
            <div className="rounded-xl bg-emerald-50/80 border border-emerald-200 p-3.5 flex items-start gap-2.5">
              <ShieldCheck className="w-5 h-5 text-[#059669] shrink-0 mt-0.5" aria-hidden="true" />
              <div className="text-xs sm:text-sm text-emerald-950 space-y-1">
                <p className="font-semibold">
                  Proteção LGPD/ECA aplicada automaticamente ({lastResult.lgpd.redactedItems.length}{' '}
                  {lastResult.lgpd.redactedItems.length === 1 ? 'dado protegido' : 'dados protegidos'}).
                </p>
                <p className="text-emerald-900">
                  {lastResult.lgpd.redactedItems
                    .map((item) => `${item.categoria} → ${item.substituicao}`)
                    .join(' • ')}
                </p>
              </div>
            </div>
          )}
        </div>
      )}

      {/* Rascunhos pendentes para aprovação dos gestores (IA não altera Kanban sozinha) */}
      {pendingDrafts.length > 0 && (
        <div className="bg-white border-2 border-[#1E3A8A]/20 rounded-2xl p-5 sm:p-6 shadow-sm space-y-4">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <div className="flex items-start gap-2.5">
              <ClipboardCheck className="w-5 h-5 text-[#1E3A8A] shrink-0 mt-0.5" aria-hidden="true" />
              <div>
                <h2 className="text-base font-bold text-[#0F172A]">
                  Rascunhos aguardando aprovação da gestão ({pendingDrafts.length})
                </h2>
                <p className="text-sm text-slate-600">
                  A IA nunca altera o quadro sozinha. Revise e escolha o que deseja enviar para Oficinas & Turmas.
                </p>
              </div>
            </div>

            {pendingDrafts.length > 1 && (
              <button
                type="button"
                onClick={onApproveAllDrafts}
                className="min-h-[44px] px-4 py-2 rounded-xl bg-[#1E3A8A] hover:bg-blue-900 text-white text-sm font-semibold inline-flex items-center justify-center gap-1.5 shrink-0 transition-colors"
              >
                <Check className="w-4 h-4" aria-hidden="true" />
                Aprovar todos
              </button>
            )}
          </div>

          <div className="space-y-3">
            {pendingDrafts.map((draft) => (
              <div
                key={draft.id}
                className="rounded-xl border border-slate-200 bg-slate-50 p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-4"
              >
                <div className="space-y-1">
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="text-xs font-semibold px-2.5 py-0.5 rounded-full bg-blue-100 text-[#1E3A8A]">
                      {draft.tipo === 'nova_tarefa'
                        ? 'Nova tarefa sugerida'
                        : 'Atualização sugerida'}
                    </span>
                    <span
                      className={`text-xs font-semibold px-2.5 py-0.5 rounded-full ${EIXOS_META[draft.eixo].badgeBg} ${EIXOS_META[draft.eixo].badgeText}`}
                    >
                      {EIXOS_META[draft.eixo].shortLabel}
                    </span>
                  </div>
                  <p className="text-sm sm:text-base font-bold text-[#0F172A]">
                    {draft.resumoAcao}
                  </p>
                  <p className="text-xs sm:text-sm text-slate-600">
                    {draft.detalhe}
                    {draft.novaTarefa &&
                      ` • Sugestão de responsável: ${getVolunteerName(draft.novaTarefa.responsavelId)}`}
                  </p>
                </div>

                <div className="flex items-center gap-2 shrink-0">
                  <button
                    type="button"
                    onClick={() => onDiscardDraft(draft.id)}
                    className="min-h-[44px] px-3.5 py-2 rounded-xl border border-slate-300 bg-white hover:bg-slate-100 text-slate-700 text-sm font-semibold inline-flex items-center justify-center gap-1.5 transition-colors"
                  >
                    <Trash2 className="w-4 h-4" aria-hidden="true" />
                    Descartar
                  </button>
                  <button
                    type="button"
                    onClick={() => onApproveDraft(draft.id)}
                    className="min-h-[44px] px-4 py-2 rounded-xl bg-[#059669] hover:bg-emerald-700 text-white text-sm font-semibold inline-flex items-center justify-center gap-1.5 transition-colors"
                  >
                    <Check className="w-4 h-4" aria-hidden="true" />
                    Aprovar
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
    </section>
  );
}
