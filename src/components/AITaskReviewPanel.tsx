'use client';

import { useEffect, useState } from 'react';
import {
  AlertTriangle,
  Check,
  ClipboardCheck,
  Pencil,
  Plus,
  ShieldCheck,
  Sparkles,
  Trash2,
  X,
} from 'lucide-react';
import { EIXO_LIST, EIXOS_META } from '@/data/syntheticData';
import { sanitizeLGPD } from '@/lib/lgpd';
import {
  Eixo,
  QuickLogParseResult,
  TaskPriority,
  TaskStatus,
  VolunteerWithLoad,
} from '@/types/cuidasimples';

export interface EditableAITaskDraft {
  draftKey: string;
  titulo: string;
  descricao: string;
  eixo: Eixo;
  prioridade: TaskPriority;
  status: TaskStatus;
  responsavelId: string | null;
  horasEstimadas: number;
  prazoHoras: number;
  beneficiariosImpactados: number;
}

export interface ConfirmedAIProposal {
  originalResult: QuickLogParseResult;
  applyTaskUpdate: boolean;
  updatedTaskStatus: TaskStatus | null;
  tasksToCreate: EditableAITaskDraft[];
}

interface AITaskReviewPanelProps {
  proposal: QuickLogParseResult;
  volunteers: VolunteerWithLoad[];
  onConfirm: (confirmed: ConfirmedAIProposal) => void;
  onCancel: () => void;
}

const DEADLINE_OPTIONS: Array<{ hours: number; label: string }> = [
  { hours: 24, label: 'Urgente (24h)' },
  { hours: 36, label: 'Curto (36h)' },
  { hours: 48, label: '2 dias (48h)' },
  { hours: 72, label: '3 dias (72h)' },
  { hours: 120, label: '5 dias (120h)' },
  { hours: 168, label: '7 dias (1 semana)' },
];

const PRIORITY_OPTIONS: TaskPriority[] = ['Alta', 'Média', 'Baixa'];

const STATUS_OPTIONS: Array<{ id: TaskStatus; label: string }> = [
  { id: 'a_fazer', label: 'A Fazer' },
  { id: 'em_andamento', label: 'Em Andamento' },
  { id: 'concluido', label: 'Concluído' },
];

function buildInitialDrafts(proposal: QuickLogParseResult): EditableAITaskDraft[] {
  return proposal.novasTarefasCriadas.map((t, idx) => ({
    draftKey: `ai-draft-${idx}-${t.titulo}`,
    titulo: t.titulo,
    descricao: t.descricao,
    eixo: t.eixo,
    prioridade: t.prioridade ?? 'Média',
    status: 'a_fazer',
    responsavelId: t.responsavelId,
    horasEstimadas: Math.max(1, Math.round(t.horasEstimadas || 2)),
    prazoHoras: t.prazoHoras || 72,
    beneficiariosImpactados: 0,
  }));
}

function getPriorityStyle(priority: TaskPriority, active: boolean): string {
  if (!active) {
    return 'bg-white text-slate-600 border-slate-200 hover:bg-slate-50';
  }
  if (priority === 'Alta') return 'bg-red-600 text-white border-red-600';
  if (priority === 'Média') return 'bg-amber-500 text-white border-amber-500';
  return 'bg-slate-700 text-white border-slate-700';
}

export default function AITaskReviewPanel({
  proposal,
  volunteers,
  onConfirm,
  onCancel,
}: AITaskReviewPanelProps) {
  const hasExistingUpdate = Boolean(
    proposal.tarefaAtualizadaId && proposal.novoStatusTarefa
  );

  const [applyTaskUpdate, setApplyTaskUpdate] = useState<boolean>(hasExistingUpdate);
  const [updatedTaskStatus, setUpdatedTaskStatus] = useState<TaskStatus>(
    proposal.novoStatusTarefa ?? 'concluido'
  );
  const [drafts, setDrafts] = useState<EditableAITaskDraft[]>(() =>
    buildInitialDrafts(proposal)
  );
  const [validationError, setValidationError] = useState<string | null>(null);

  useEffect(() => {
    const hasUpd = Boolean(proposal.tarefaAtualizadaId && proposal.novoStatusTarefa);
    setApplyTaskUpdate(hasUpd);
    setUpdatedTaskStatus(proposal.novoStatusTarefa ?? 'concluido');
    setDrafts(buildInitialDrafts(proposal));
    setValidationError(null);
  }, [proposal]);

  function updateDraft(draftKey: string, patch: Partial<EditableAITaskDraft>) {
    setValidationError(null);
    setDrafts((prev) =>
      prev.map((d) => (d.draftKey === draftKey ? { ...d, ...patch } : d))
    );
  }

  function removeDraft(draftKey: string) {
    setValidationError(null);
    setDrafts((prev) => prev.filter((d) => d.draftKey !== draftKey));
  }

  function addManualDraftFromLog() {
    setValidationError(null);
    const cleanestVolunteer = [...volunteers].sort(
      (a, b) => a.horasSemanais - b.horasSemanais
    )[0];

    setDrafts((prev) => [
      ...prev,
      {
        draftKey: `ai-draft-manual-${Date.now()}`,
        titulo: proposal.atividadeDetectada || 'Nova tarefa a partir do relato',
        descricao: proposal.resumoLimpo,
        eixo: proposal.eixoDetectado,
        prioridade: 'Média',
        status: 'a_fazer',
        responsavelId: cleanestVolunteer?.id ?? null,
        horasEstimadas: 2,
        prazoHoras: 72,
        beneficiariosImpactados: proposal.beneficiariosSomados || 0,
      },
    ]);
  }

  function handleAccept() {
    setValidationError(null);

    const invalidTask = drafts.find((d) => !d.titulo.trim());
    if (invalidTask) {
      setValidationError('Preencha o título de todas as tarefas antes de enviar ao Kanban.');
      return;
    }

    if (!applyTaskUpdate && drafts.length === 0) {
      setValidationError(
        'Selecione ao menos uma atualização ou adicione uma tarefa para enviar ao Kanban, ou clique em Cancelar.'
      );
      return;
    }

    // Trava LGPD/ECA obrigatória sobre qualquer edição manual feita pelo humano
    const sanitizedDrafts: EditableAITaskDraft[] = drafts.map((d) => ({
      ...d,
      titulo: sanitizeLGPD(d.titulo.trim()).sanitizedText,
      descricao: sanitizeLGPD(d.descricao.trim()).sanitizedText,
    }));

    onConfirm({
      originalResult: proposal,
      applyTaskUpdate: hasExistingUpdate && applyTaskUpdate,
      updatedTaskStatus: hasExistingUpdate && applyTaskUpdate ? updatedTaskStatus : null,
      tasksToCreate: sanitizedDrafts,
    });
  }

  return (
    <div
      aria-label="Revisão humana das tarefas sugeridas pela IA"
      className="rounded-2xl border-2 border-[#1E3A8A]/25 bg-slate-50/80 p-4 sm:p-5 space-y-4"
    >
      {/* Cabeçalho da Revisão */}
      <div className="flex flex-wrap items-start justify-between gap-3">
        <div className="flex items-start gap-2.5">
          <div className="w-9 h-9 rounded-xl bg-[#1E3A8A] text-white flex items-center justify-center shrink-0 mt-0.5">
            <ClipboardCheck className="w-5 h-5" aria-hidden="true" />
          </div>
          <div>
            <div className="flex flex-wrap items-center gap-2">
              <h3 className="text-base font-bold text-[#0F172A]">
                Revisar e Editar Antes de Enviar ao Kanban
              </h3>
              <span className="text-[11px] font-bold px-2.5 py-0.5 rounded-full bg-amber-100 text-amber-900 border border-amber-200">
                Aguardando sua confirmação
              </span>
              <span className="inline-flex items-center gap-1 text-[11px] font-semibold px-2.5 py-0.5 rounded-full bg-white border border-slate-200 text-slate-700">
                <Sparkles className="w-3 h-3 text-[#EA580C]" aria-hidden="true" />
                {proposal.fonteIA === 'gemini'
                  ? 'Gemini AI'
                  : proposal.fonteIA === 'openai'
                    ? 'OpenAI'
                    : 'Motor Offline'}
              </span>
            </div>
            <p className="text-xs sm:text-sm text-slate-600 mt-0.5">
              {proposal.explicacaoIA} Você pode editar qualquer campo manualmente antes de aceitar ou cancelar.
            </p>
          </div>
        </div>
      </div>

      {/* Resumo higienizado + Aviso LGPD/ECA */}
      <div className="rounded-xl bg-white border border-slate-200 p-3.5 space-y-2">
        <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
          <span className="font-bold text-slate-600 uppercase tracking-wide">
            Relato interpretado pela IA
          </span>
          <div className="flex flex-wrap items-center gap-1.5">
            <span
              className={`font-semibold px-2.5 py-0.5 rounded-full ${EIXOS_META[proposal.eixoDetectado].badgeBg} ${EIXOS_META[proposal.eixoDetectado].badgeText}`}
            >
              {EIXOS_META[proposal.eixoDetectado].shortLabel}
            </span>
            {proposal.beneficiariosSomados > 0 && (
              <span className="font-semibold px-2.5 py-0.5 rounded-full bg-emerald-100 text-[#059669]">
                +{proposal.beneficiariosSomados} atendimentos
              </span>
            )}
          </div>
        </div>
        <p className="text-sm text-slate-800 leading-relaxed">
          “{proposal.resumoLimpo}”
        </p>

        {proposal.lgpd.hadSensitiveData && (
          <div className="rounded-lg bg-emerald-50 border border-emerald-200 px-3 py-2 flex items-start gap-2 text-xs text-emerald-950">
            <ShieldCheck className="w-4 h-4 text-[#059669] shrink-0 mt-0.5" aria-hidden="true" />
            <span>
              <strong>Proteção LGPD/ECA aplicada:</strong>{' '}
              {proposal.lgpd.redactedItems
                .map((item) => `${item.categoria} → ${item.substituicao}`)
                .join(' • ')}
            </span>
          </div>
        )}
      </div>

      {/* Bloco 1: Atualização de tarefa existente (se detectada pela IA) */}
      {hasExistingUpdate && (
        <div className="rounded-xl bg-white border border-blue-200 p-4 space-y-2.5">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <label className="inline-flex items-start gap-2.5 cursor-pointer">
              <input
                type="checkbox"
                checked={applyTaskUpdate}
                onChange={(e) => setApplyTaskUpdate(e.target.checked)}
                className="mt-1 h-4 w-4 rounded border-slate-300 text-[#1E3A8A] focus:ring-[#1E3A8A]"
              />
              <div>
                <span className="text-xs font-bold uppercase tracking-wide text-[#1E3A8A] block">
                  Atualização de tarefa já existente no Kanban
                </span>
                <span className="text-sm font-bold text-[#0F172A]">
                  {proposal.tarefaAtualizadaTitulo}
                </span>
              </div>
            </label>

            {applyTaskUpdate && (
              <div className="flex items-center gap-2">
                <span className="text-xs font-semibold text-slate-600">Mover para:</span>
                <select
                  value={updatedTaskStatus}
                  onChange={(e) => setUpdatedTaskStatus(e.target.value as TaskStatus)}
                  className="min-h-[40px] rounded-xl border border-slate-300 bg-white px-3 text-xs sm:text-sm font-semibold text-[#0F172A] focus:border-[#1E3A8A] outline-none"
                  aria-label="Novo status da tarefa existente"
                >
                  {STATUS_OPTIONS.map((opt) => (
                    <option key={opt.id} value={opt.id}>
                      {opt.label}
                    </option>
                  ))}
                </select>
              </div>
            )}
          </div>
        </div>
      )}

      {/* Bloco 2: Tarefas que serão criadas (100% editáveis manualmente) */}
      <div className="space-y-3">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-1.5 text-xs font-bold uppercase tracking-wide text-slate-700">
            <Pencil className="w-3.5 h-3.5 text-[#1E3A8A]" aria-hidden="true" />
            Tarefa(s) que serão criadas no Kanban ({drafts.length})
          </div>
          <button
            type="button"
            onClick={addManualDraftFromLog}
            className="min-h-[38px] px-3 rounded-xl border border-slate-300 bg-white hover:bg-slate-100 text-xs font-bold text-[#1E3A8A] inline-flex items-center gap-1.5 transition-colors"
          >
            <Plus className="w-3.5 h-3.5" aria-hidden="true" />
            Adicionar tarefa manual
          </button>
        </div>

        {drafts.length === 0 ? (
          <div className="rounded-xl border border-dashed border-slate-300 bg-white p-4 text-xs sm:text-sm text-slate-600">
            Nenhuma nova tarefa será criada com este relato (apenas a atualização acima, se marcada). Clique em{' '}
            <strong>“Adicionar tarefa manual”</strong> se quiser criar uma nova tarefa no Kanban.
          </div>
        ) : (
          <div className="space-y-3">
            {drafts.map((draft, index) => {
              const selectedVolunteer = volunteers.find(
                (v) => v.id === draft.responsavelId
              );
              const projectedHours = selectedVolunteer
                ? selectedVolunteer.horasSemanais +
                  (draft.status === 'concluido' ? 0 : draft.horasEstimadas)
                : 0;
              const willOverload =
                selectedVolunteer &&
                draft.status !== 'concluido' &&
                (projectedHours > selectedVolunteer.limiteHoras ||
                  selectedVolunteer.tarefasAtivas + 1 > selectedVolunteer.limiteTarefas);

              return (
                <div
                  key={draft.draftKey}
                  className="rounded-2xl border border-slate-200 bg-white p-4 sm:p-5 shadow-sm space-y-4"
                >
                  <div className="flex items-center justify-between gap-2 border-b border-slate-100 pb-2.5">
                    <span className="text-xs font-bold uppercase tracking-wide text-[#1E3A8A]">
                      Nova Tarefa #{index + 1} — Edite como preferir
                    </span>
                    <button
                      type="button"
                      onClick={() => removeDraft(draft.draftKey)}
                      className="inline-flex items-center gap-1 text-xs font-semibold text-slate-500 hover:text-red-600 px-2 py-1 rounded-lg hover:bg-red-50 transition-colors"
                    >
                      <Trash2 className="w-3.5 h-3.5" aria-hidden="true" />
                      Remover
                    </button>
                  </div>

                  {/* Título e Descrição */}
                  <div className="grid grid-cols-1 gap-3">
                    <div>
                      <label
                        htmlFor={`draft-title-${draft.draftKey}`}
                        className="block text-xs font-bold text-slate-700 mb-1"
                      >
                        Título da tarefa *
                      </label>
                      <input
                        id={`draft-title-${draft.draftKey}`}
                        type="text"
                        value={draft.titulo}
                        onChange={(e) =>
                          updateDraft(draft.draftKey, { titulo: e.target.value })
                        }
                        placeholder="Ex.: Comprar frutas para o lanche de sexta"
                        className="w-full min-h-[44px] rounded-xl border border-slate-300 px-3.5 text-sm font-semibold text-[#0F172A] focus:border-[#1E3A8A] focus:ring-2 focus:ring-blue-100 outline-none"
                      />
                    </div>

                    <div>
                      <label
                        htmlFor={`draft-desc-${draft.draftKey}`}
                        className="block text-xs font-bold text-slate-700 mb-1"
                      >
                        Descrição / detalhes
                      </label>
                      <textarea
                        id={`draft-desc-${draft.draftKey}`}
                        rows={2}
                        value={draft.descricao}
                        onChange={(e) =>
                          updateDraft(draft.draftKey, { descricao: e.target.value })
                        }
                        className="w-full rounded-xl border border-slate-300 px-3.5 py-2.5 text-sm text-[#0F172A] focus:border-[#1E3A8A] focus:ring-2 focus:ring-blue-100 outline-none resize-y"
                      />
                    </div>
                  </div>

                  {/* Eixo, Responsável e Coluna */}
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                    <div>
                      <label
                        htmlFor={`draft-eixo-${draft.draftKey}`}
                        className="block text-xs font-bold text-slate-700 mb-1"
                      >
                        Eixo de atuação
                      </label>
                      <select
                        id={`draft-eixo-${draft.draftKey}`}
                        value={draft.eixo}
                        onChange={(e) =>
                          updateDraft(draft.draftKey, { eixo: e.target.value as Eixo })
                        }
                        className="w-full min-h-[44px] rounded-xl border border-slate-300 bg-white px-3 text-sm text-[#0F172A] focus:border-[#1E3A8A] outline-none"
                      >
                        {EIXO_LIST.map((eixo) => (
                          <option key={eixo.id} value={eixo.id}>
                            {eixo.shortLabel}
                          </option>
                        ))}
                      </select>
                    </div>

                    <div>
                      <label
                        htmlFor={`draft-assignee-${draft.draftKey}`}
                        className="block text-xs font-bold text-slate-700 mb-1"
                      >
                        Responsável (Delegar para)
                      </label>
                      <select
                        id={`draft-assignee-${draft.draftKey}`}
                        value={draft.responsavelId ?? ''}
                        onChange={(e) =>
                          updateDraft(draft.draftKey, {
                            responsavelId: e.target.value || null,
                          })
                        }
                        className="w-full min-h-[44px] rounded-xl border border-slate-300 bg-white px-3 text-sm text-[#0F172A] focus:border-[#1E3A8A] outline-none"
                      >
                        <option value="">Sem responsável (definir depois)</option>
                        {volunteers.map((v) => (
                          <option key={v.id} value={v.id}>
                            {v.nome} ({v.horasSemanais}h/{v.limiteHoras}h)
                          </option>
                        ))}
                      </select>
                    </div>

                    <div>
                      <label
                        htmlFor={`draft-status-${draft.draftKey}`}
                        className="block text-xs font-bold text-slate-700 mb-1"
                      >
                        Coluna no Kanban
                      </label>
                      <select
                        id={`draft-status-${draft.draftKey}`}
                        value={draft.status}
                        onChange={(e) =>
                          updateDraft(draft.draftKey, {
                            status: e.target.value as TaskStatus,
                          })
                        }
                        className="w-full min-h-[44px] rounded-xl border border-slate-300 bg-white px-3 text-sm text-[#0F172A] focus:border-[#1E3A8A] outline-none"
                      >
                        {STATUS_OPTIONS.map((opt) => (
                          <option key={opt.id} value={opt.id}>
                            {opt.label}
                          </option>
                        ))}
                      </select>
                    </div>
                  </div>

                  {/* Aviso suave se o voluntário escolhido ficar sobrecarregado */}
                  {willOverload && selectedVolunteer && (
                    <div className="rounded-xl bg-amber-50 border border-amber-200 px-3 py-2 flex items-start gap-2 text-xs text-amber-950">
                      <AlertTriangle
                        className="w-4 h-4 text-amber-600 shrink-0 mt-0.5"
                        aria-hidden="true"
                      />
                      <span>
                        <strong>Atenção de carga:</strong> {selectedVolunteer.nome} ficará com{' '}
                        <strong>
                          {projectedHours}h/{selectedVolunteer.limiteHoras}h
                        </strong>{' '}
                        e <strong>{selectedVolunteer.tarefasAtivas + 1} tarefas ativas</strong>. Você pode trocar o responsável acima se preferir.
                      </span>
                    </div>
                  )}

                  {/* Prioridade, Horas, Prazo e Beneficiários */}
                  <div className="grid grid-cols-1 sm:grid-cols-4 gap-3 items-end">
                    <div>
                      <span className="block text-xs font-bold text-slate-700 mb-1">
                        Prioridade
                      </span>
                      <div className="grid grid-cols-3 gap-1">
                        {PRIORITY_OPTIONS.map((prio) => (
                          <button
                            key={prio}
                            type="button"
                            onClick={() =>
                              updateDraft(draft.draftKey, { prioridade: prio })
                            }
                            className={`min-h-[44px] rounded-xl border text-xs font-bold transition-colors ${getPriorityStyle(
                              prio,
                              draft.prioridade === prio
                            )}`}
                          >
                            {prio}
                          </button>
                        ))}
                      </div>
                    </div>

                    <div>
                      <label
                        htmlFor={`draft-hours-${draft.draftKey}`}
                        className="block text-xs font-bold text-slate-700 mb-1"
                      >
                        Horas estimadas
                      </label>
                      <input
                        id={`draft-hours-${draft.draftKey}`}
                        type="number"
                        min={1}
                        max={12}
                        value={draft.horasEstimadas}
                        onChange={(e) =>
                          updateDraft(draft.draftKey, {
                            horasEstimadas: Math.max(
                              1,
                              Math.min(12, Number(e.target.value) || 1)
                            ),
                          })
                        }
                        className="w-full min-h-[44px] rounded-xl border border-slate-300 px-3 text-sm text-[#0F172A] focus:border-[#1E3A8A] outline-none"
                      />
                    </div>

                    <div>
                      <label
                        htmlFor={`draft-deadline-${draft.draftKey}`}
                        className="block text-xs font-bold text-slate-700 mb-1"
                      >
                        Prazo
                      </label>
                      <select
                        id={`draft-deadline-${draft.draftKey}`}
                        value={
                          DEADLINE_OPTIONS.some((o) => o.hours === draft.prazoHoras)
                            ? draft.prazoHoras
                            : 72
                        }
                        onChange={(e) =>
                          updateDraft(draft.draftKey, {
                            prazoHoras: Number(e.target.value),
                          })
                        }
                        className="w-full min-h-[44px] rounded-xl border border-slate-300 bg-white px-3 text-sm text-[#0F172A] focus:border-[#1E3A8A] outline-none"
                      >
                        {DEADLINE_OPTIONS.map((opt) => (
                          <option key={opt.hours} value={opt.hours}>
                            {opt.label}
                          </option>
                        ))}
                      </select>
                    </div>

                    <div>
                      <label
                        htmlFor={`draft-benef-${draft.draftKey}`}
                        className="block text-xs font-bold text-slate-700 mb-1"
                      >
                        Beneficiários
                      </label>
                      <input
                        id={`draft-benef-${draft.draftKey}`}
                        type="number"
                        min={0}
                        max={500}
                        value={draft.beneficiariosImpactados}
                        onChange={(e) =>
                          updateDraft(draft.draftKey, {
                            beneficiariosImpactados: Math.max(
                              0,
                              Number(e.target.value) || 0
                            ),
                          })
                        }
                        className="w-full min-h-[44px] rounded-xl border border-slate-300 px-3 text-sm text-[#0F172A] focus:border-[#1E3A8A] outline-none"
                      />
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>

      {validationError && (
        <div
          role="alert"
          className="rounded-xl border border-red-200 bg-red-50 px-3.5 py-2.5 text-xs sm:text-sm font-medium text-red-800"
        >
          {validationError}
        </div>
      )}

      {/* Botões de Ação: Cancelar vs Aceitar e Enviar para o Kanban */}
      <div className="pt-2 flex flex-col-reverse sm:flex-row sm:items-center justify-end gap-2.5 border-t border-slate-200">
        <button
          type="button"
          onClick={onCancel}
          className="min-h-[48px] px-5 rounded-xl border border-slate-300 bg-white hover:bg-red-50 hover:border-red-300 hover:text-red-700 text-slate-700 font-bold text-sm inline-flex items-center justify-center gap-2 transition-colors"
        >
          <X className="w-4 h-4" aria-hidden="true" />
          Cancelar
        </button>

        <button
          type="button"
          onClick={handleAccept}
          className="min-h-[48px] px-6 rounded-xl bg-[#059669] hover:bg-emerald-700 text-white font-bold text-sm inline-flex items-center justify-center gap-2 shadow-sm transition-colors"
        >
          <Check className="w-4 h-4" aria-hidden="true" />
          Aceitar e Enviar para o Kanban
        </button>
      </div>
    </div>
  );
}
