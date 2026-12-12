'use client';

import { useState } from 'react';
import {
  AlertTriangle,
  ArrowRight,
  CheckCircle2,
  Clock,
  Loader2,
  Pencil,
  Plus,
  RotateCcw,
  ShieldCheck,
  Sparkles,
  Trash2,
  X,
} from 'lucide-react';
import AITaskReviewPanel, {
  ConfirmedAIProposal,
} from '@/components/AITaskReviewPanel';
import { BUSINESS_RULES, EIXOS_META, QUICK_LOG_EXAMPLES } from '@/data/syntheticData';
import {
  formatDeadlineLabel,
  getRemainingHours,
  sortTasksByPriority,
} from '@/lib/aiEngine';
import {
  Eixo,
  QuickLogParseResult,
  Task,
  TaskPriority,
  TaskStatus,
  Volunteer,
  VolunteerWithLoad,
} from '@/types/cuidasimples';

interface KanbanBoardProps {
  tasks: Task[];
  volunteers: Volunteer[];
  volunteersWithLoad: VolunteerWithLoad[];
  selectedEixo: Eixo | 'todos';
  selectedPriority: TaskPriority | 'todas';
  showQuickAI: boolean;
  isProcessingAI: boolean;
  pendingAIProposal: QuickLogParseResult | null;
  lastAIResult: QuickLogParseResult | null;
  onSelectEixo: (eixo: Eixo | 'todos') => void;
  onSelectPriority: (priority: TaskPriority | 'todas') => void;
  onToggleQuickAI: () => void;
  onSubmitQuickAI: (text: string) => Promise<void>;
  onConfirmAIProposal: (confirmed: ConfirmedAIProposal) => void;
  onCancelAIProposal: () => void;
  onOpenNewTask: () => void;
  onOpenEditTask: (task: Task) => void;
  onDeleteTask: (taskId: string) => void;
  onChangeStatus: (taskId: string, newStatus: TaskStatus) => void;
  onChangeAssignee: (taskId: string, volunteerId: string | null) => void;
  onChangePriority: (taskId: string, priority: TaskPriority) => void;
}

const EIXO_FILTERS: Array<{ id: Eixo | 'todos'; label: string }> = [
  { id: 'todos', label: 'Todos os Eixos' },
  { id: 'educacao_infantil', label: 'CECRE 2-5 anos' },
  { id: 'cultura_esporte', label: 'Cultura e Esporte' },
  { id: 'autonomia_renda', label: 'Autonomia e Renda' },
];

const PRIORITY_FILTERS: Array<{ id: TaskPriority | 'todas'; label: string }> = [
  { id: 'todas', label: 'Todas' },
  { id: 'Alta', label: 'Alta' },
  { id: 'Média', label: 'Média' },
  { id: 'Baixa', label: 'Baixa' },
];

const COLUMNS: Array<{
  id: TaskStatus;
  title: string;
  dotColor: string;
}> = [
  { id: 'a_fazer', title: 'A Fazer', dotColor: 'bg-slate-400' },
  { id: 'em_andamento', title: 'Em Andamento', dotColor: 'bg-[#1E3A8A]' },
  { id: 'concluido', title: 'Concluído', dotColor: 'bg-[#059669]' },
];

function getPriorityBadgeClasses(priority: TaskPriority): string {
  if (priority === 'Alta') return 'bg-red-100 text-red-800 border-red-200';
  if (priority === 'Média') return 'bg-amber-100 text-amber-900 border-amber-200';
  return 'bg-slate-100 text-slate-700 border-slate-200';
}

export default function KanbanBoard({
  tasks,
  volunteers,
  volunteersWithLoad,
  selectedEixo,
  selectedPriority,
  showQuickAI,
  isProcessingAI,
  pendingAIProposal,
  lastAIResult,
  onSelectEixo,
  onSelectPriority,
  onToggleQuickAI,
  onSubmitQuickAI,
  onConfirmAIProposal,
  onCancelAIProposal,
  onOpenNewTask,
  onOpenEditTask,
  onDeleteTask,
  onChangeStatus,
  onChangeAssignee,
  onChangePriority,
}: KanbanBoardProps) {
  const [aiText, setAiText] = useState('');
  const [confirmDeleteId, setConfirmDeleteId] = useState<string | null>(null);

  const filteredTasks = tasks.filter((task) => {
    const matchesEixo = selectedEixo === 'todos' || task.eixo === selectedEixo;
    const matchesPriority =
      selectedPriority === 'todas' || (task.prioridade ?? 'Média') === selectedPriority;
    return matchesEixo && matchesPriority;
  });

  async function handleAISubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!aiText.trim() || isProcessingAI) return;
    await onSubmitQuickAI(aiText.trim());
    setAiText('');
  }

  return (
    <section aria-label="Oficinas e Quadro Kanban" className="space-y-5">
      {/* Cabeçalho com Ações Manuais e IA */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-3">
        <div>
          <h1 className="text-2xl font-bold text-[#0F172A]">Oficinas & Kanban</h1>
          <p className="text-sm text-slate-600">
            Tarefas de prioridade Alta aparecem automaticamente no topo de cada coluna.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2.5">
          <button
            type="button"
            onClick={onOpenNewTask}
            className="min-h-[44px] px-4 rounded-xl bg-[#1E3A8A] hover:bg-blue-900 text-white font-bold text-sm inline-flex items-center gap-2 shadow-sm transition-colors"
          >
            <Plus className="w-4 h-4 shrink-0" aria-hidden="true" />
            Nova Tarefa
          </button>

          <button
            type="button"
            onClick={onToggleQuickAI}
            className={`min-h-[44px] px-4 rounded-xl font-bold text-sm inline-flex items-center gap-2 border transition-colors ${
              showQuickAI
                ? 'bg-orange-50 border-[#EA580C] text-[#EA580C]'
                : 'bg-[#EA580C] hover:bg-orange-700 border-[#EA580C] text-white shadow-sm'
            }`}
          >
            <Sparkles className="w-4 h-4 shrink-0" aria-hidden="true" />
            {showQuickAI ? 'Fechar Registro com IA' : 'Registrar com IA'}
          </button>
        </div>
      </div>

      {/* Gaveta Opcional de Entrada Rápida com IA */}
      {showQuickAI && (
        <div className="bg-white border-2 border-orange-200 rounded-2xl p-5 shadow-sm space-y-4">
          <div className="flex items-start justify-between gap-3">
            <div>
              <h2 className="text-base font-bold text-[#0F172A]">
                Registrar atividade em linguagem natural (com proteção LGPD)
              </h2>
              <p className="text-sm text-slate-600">
                Escreva o que aconteceu. A IA prepara a sugestão de tarefa com proteção LGPD para você revisar, editar manualmente e decidir se envia ao Kanban.
              </p>
            </div>
            <button
              type="button"
              onClick={onToggleQuickAI}
              className="min-h-[44px] min-w-[44px] rounded-xl hover:bg-slate-100 flex items-center justify-center text-slate-500"
              aria-label="Fechar painel de registro com IA"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          <form onSubmit={handleAISubmit} className="space-y-3">
            <label htmlFor="kanban-ai-input" className="sr-only">
              Relato rápido da atividade
            </label>
            <textarea
              id="kanban-ai-input"
              rows={3}
              value={aiText}
              onChange={(e) => setAiText(e.target.value)}
              placeholder='Ex.: "Finalizamos a roda de capoeira com 24 crianças hoje. O João Pedro, 4 anos, faltou por gripe e precisamos comprar lanches urgentes para amanhã."'
              className="w-full rounded-xl border border-slate-300 focus:border-[#1E3A8A] focus:ring-2 focus:ring-blue-100 outline-none p-3.5 text-sm sm:text-base text-[#0F172A] resize-y"
            />

            <div className="flex flex-wrap gap-2">
              {QUICK_LOG_EXAMPLES.map((ex) => (
                <button
                  key={ex.id}
                  type="button"
                  onClick={() => setAiText(ex.text)}
                  className="min-h-[40px] px-3 rounded-lg bg-slate-50 hover:bg-slate-100 border border-slate-200 text-xs font-medium text-slate-700 transition-colors"
                >
                  Exemplo: {ex.label}
                </button>
              ))}
            </div>

            <div className="flex justify-end">
              <button
                type="submit"
                disabled={isProcessingAI || !aiText.trim()}
                className="min-h-[44px] px-6 rounded-xl bg-[#EA580C] hover:bg-orange-700 disabled:bg-slate-300 text-white font-bold text-sm inline-flex items-center gap-2 transition-colors"
              >
                {isProcessingAI ? (
                  <>
                    <Loader2 className="w-4 h-4 animate-spin" aria-hidden="true" />
                    Processando...
                  </>
                ) : (
                  <>
                    <Sparkles className="w-4 h-4" aria-hidden="true" />
                    Analisar com IA
                  </>
                )}
              </button>
            </div>
          </form>

          {/* Painel de Revisão e Edição Humana antes de enviar ao Kanban */}
          {pendingAIProposal && (
            <AITaskReviewPanel
              proposal={pendingAIProposal}
              volunteers={volunteersWithLoad}
              onConfirm={onConfirmAIProposal}
              onCancel={onCancelAIProposal}
            />
          )}

          {!pendingAIProposal && lastAIResult && (
            <div className="rounded-xl bg-emerald-50 border border-emerald-200 p-4 space-y-3 text-sm">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <p className="font-bold text-emerald-950">{lastAIResult.explicacaoIA}</p>
                <span className="inline-flex items-center gap-1 text-xs font-semibold px-2.5 py-0.5 rounded-full bg-white border border-emerald-300 text-emerald-900">
                  <Sparkles className="w-3.5 h-3.5 text-[#EA580C]" aria-hidden="true" />
                  {lastAIResult.fonteIA === 'gemini'
                    ? 'Gemini AI'
                    : lastAIResult.fonteIA === 'openai'
                      ? 'OpenAI'
                      : 'Motor Offline'}
                </span>
              </div>

              <p className="text-emerald-900 text-xs sm:text-sm">“{lastAIResult.resumoLimpo}”</p>

              {(lastAIResult.tarefaAtualizadaTitulo ||
                lastAIResult.novasTarefasCriadas.length > 0) && (
                <div className="space-y-1.5 pt-1">
                  {lastAIResult.tarefaAtualizadaTitulo && (
                    <div className="rounded-lg bg-white/90 border border-emerald-200 px-3 py-2 text-xs text-slate-800">
                      <span className="font-bold text-[#1E3A8A]">Tarefa atualizada: </span>
                      {lastAIResult.tarefaAtualizadaTitulo} →{' '}
                      <strong>
                        {lastAIResult.novoStatusTarefa === 'concluido'
                          ? 'Concluído'
                          : lastAIResult.novoStatusTarefa === 'em_andamento'
                            ? 'Em Andamento'
                            : 'A Fazer'}
                      </strong>
                    </div>
                  )}

                  {lastAIResult.novasTarefasCriadas.length > 0 && (
                    <ul className="space-y-1.5">
                      {lastAIResult.novasTarefasCriadas.map((t, idx) => {
                        const assignee = t.responsavelId
                          ? volunteers.find((v) => v.id === t.responsavelId)?.nome
                          : null;
                        return (
                          <li
                            key={`${t.titulo}-${idx}`}
                            className="rounded-lg bg-white/90 border border-emerald-200 px-3 py-2 flex flex-wrap items-center justify-between gap-2 text-xs"
                          >
                            <div className="space-y-0.5">
                              <p className="font-bold text-[#0F172A]">{t.titulo}</p>
                              <p className="text-slate-600">{t.descricao}</p>
                            </div>
                            <div className="flex flex-wrap items-center gap-1.5 shrink-0">
                              <span
                                className={`px-2 py-0.5 rounded-full font-semibold ${EIXOS_META[t.eixo].badgeBg} ${EIXOS_META[t.eixo].badgeText}`}
                              >
                                {EIXOS_META[t.eixo].shortLabel}
                              </span>
                              <span
                                className={`px-2 py-0.5 rounded-full font-semibold border ${getPriorityBadgeClasses(t.prioridade)}`}
                              >
                                {t.prioridade}
                              </span>
                              <span className="px-2 py-0.5 rounded-full bg-slate-100 text-slate-700 font-semibold">
                                {t.horasEstimadas}h • {assignee ?? 'Sem responsável'}
                              </span>
                            </div>
                          </li>
                        );
                      })}
                    </ul>
                  )}
                </div>
              )}
              {lastAIResult.lgpd.hadSensitiveData && (
                <div className="flex items-start gap-2 pt-1 text-xs text-emerald-950 font-medium">
                  <ShieldCheck className="w-4 h-4 text-[#059669] shrink-0 mt-0.5" aria-hidden="true" />
                  <span>
                    Dados pessoais protegidos automaticamente (LGPD/ECA):{' '}
                    {lastAIResult.lgpd.redactedItems
                      .map((item) => `${item.categoria} → ${item.substituicao}`)
                      .join(' • ')}
                  </span>
                </div>
              )}
            </div>
          )}
        </div>
      )}

      {/* Filtros Rápidos: Eixo + Prioridade */}
      <div className="bg-white border border-slate-200 rounded-2xl p-4 flex flex-col lg:flex-row lg:items-center justify-between gap-3">
        <div className="flex flex-wrap items-center gap-2">
          <span className="text-xs font-bold uppercase text-slate-500 mr-1">Eixo:</span>
          {EIXO_FILTERS.map((opt) => {
            const active = selectedEixo === opt.id;
            return (
              <button
                key={opt.id}
                type="button"
                onClick={() => onSelectEixo(opt.id)}
                className={`min-h-[44px] px-3.5 rounded-xl text-sm font-semibold border transition-colors ${
                  active
                    ? 'bg-[#1E3A8A] text-white border-[#1E3A8A]'
                    : 'bg-slate-50 text-slate-700 border-slate-200 hover:bg-slate-100'
                }`}
              >
                {opt.label}
              </button>
            );
          })}
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <span className="text-xs font-bold uppercase text-slate-500 mr-1">
            Prioridade:
          </span>
          {PRIORITY_FILTERS.map((opt) => {
            const active = selectedPriority === opt.id;
            return (
              <button
                key={opt.id}
                type="button"
                onClick={() => onSelectPriority(opt.id)}
                className={`min-h-[44px] px-3.5 rounded-xl text-sm font-semibold border transition-colors ${
                  active
                    ? 'bg-[#0F172A] text-white border-[#0F172A]'
                    : 'bg-slate-50 text-slate-700 border-slate-200 hover:bg-slate-100'
                }`}
              >
                {opt.label}
              </button>
            );
          })}
        </div>
      </div>

      {/* 3 Colunas Kanban (Ordenadas com Prioridade Alta no Topo) */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-5 items-start">
        {COLUMNS.map((column) => {
          const columnTasks = sortTasksByPriority(
            filteredTasks.filter((t) => t.status === column.id)
          );

          return (
            <div
              key={column.id}
              className="bg-slate-100/80 border border-slate-200 rounded-2xl p-3.5 space-y-3"
            >
              <div className="px-2 py-1 flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <span className={`w-2.5 h-2.5 rounded-full ${column.dotColor}`} />
                  <h2 className="text-base font-bold text-[#0F172A]">{column.title}</h2>
                </div>
                <span className="text-xs font-bold px-2.5 py-1 rounded-full bg-white border border-slate-200 text-slate-700">
                  {columnTasks.length}
                </span>
              </div>

              {columnTasks.length === 0 ? (
                <div className="bg-white border border-dashed border-slate-300 rounded-xl p-6 text-center text-sm text-slate-500">
                  Nenhuma tarefa nesta coluna.
                </div>
              ) : (
                <div className="space-y-3">
                  {columnTasks.map((task) => {
                    const eixoMeta = EIXOS_META[task.eixo];
                    const prioridade = task.prioridade ?? 'Média';
                    const remHours = getRemainingHours(task.prazoISO);
                    const isOverdue =
                      task.status !== 'concluido' &&
                      new Date(task.prazoISO).getTime() < Date.now();
                    const isUrgent =
                      task.status !== 'concluido' &&
                      remHours < BUSINESS_RULES.SLA_PRAZO_CRITICO_HORAS;
                    const isUnassigned =
                      task.status !== 'concluido' && task.responsavelId === null;
                    const isConfirmingDelete = confirmDeleteId === task.id;

                    return (
                      <article
                        key={task.id}
                        className={`rounded-xl p-4 space-y-3 transition-all ${
                          isOverdue
                            ? 'bg-gradient-to-br from-red-100 via-rose-50 to-red-100 border-2 border-red-600 animate-overdue-card'
                            : prioridade === 'Alta' && task.status !== 'concluido'
                              ? 'bg-white border border-red-300 shadow-sm'
                              : isUnassigned
                                ? 'bg-white border border-orange-300 shadow-sm'
                                : 'bg-white border border-slate-200 shadow-sm'
                        }`}
                      >
                        {/* Alerta animado para card vencido não concluído */}
                        {isOverdue && (
                          <div className="flex items-center justify-between gap-2 rounded-lg bg-red-600 text-white px-3 py-1.5 text-xs font-extrabold tracking-wide shadow-sm">
                            <span className="inline-flex items-center gap-2">
                              <span className="relative flex h-2.5 w-2.5">
                                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-white opacity-90" />
                                <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-white" />
                              </span>
                              <AlertTriangle className="w-3.5 h-3.5 shrink-0 animate-bounce" aria-hidden="true" />
                              PRAZO VENCIDO
                            </span>
                            <span className="animate-pulse">Ação imediata</span>
                          </div>
                        )}
                        {/* Linha 1: Prioridade + Eixo + Ações Editar/Excluir */}
                        <div className="flex items-center justify-between gap-2">
                          <div className="flex flex-wrap items-center gap-1.5">
                            <span
                              className={`text-xs font-bold px-2.5 py-0.5 rounded-full border ${getPriorityBadgeClasses(
                                prioridade
                              )}`}
                            >
                              {prioridade}
                            </span>
                            <span
                              className={`text-xs font-semibold px-2.5 py-0.5 rounded-full ${eixoMeta.badgeBg} ${eixoMeta.badgeText}`}
                            >
                              {eixoMeta.shortLabel}
                            </span>
                          </div>

                          <div className="flex items-center gap-1 shrink-0">
                            <button
                              type="button"
                              onClick={() => onOpenEditTask(task)}
                              className="min-h-[44px] min-w-[44px] rounded-xl hover:bg-slate-100 text-slate-600 hover:text-[#1E3A8A] flex items-center justify-center transition-colors"
                              aria-label={`Editar ${task.titulo}`}
                              title="Editar tarefa"
                            >
                              <Pencil className="w-4 h-4" />
                            </button>
                            <button
                              type="button"
                              onClick={() =>
                                setConfirmDeleteId(isConfirmingDelete ? null : task.id)
                              }
                              className="min-h-[44px] min-w-[44px] rounded-xl hover:bg-red-50 text-slate-500 hover:text-red-700 flex items-center justify-center transition-colors"
                              aria-label={`Excluir ${task.titulo}`}
                              title="Excluir tarefa"
                            >
                              <Trash2 className="w-4 h-4" />
                            </button>
                          </div>
                        </div>

                        {/* Confirmação simples inline de exclusão */}
                        {isConfirmingDelete && (
                          <div className="rounded-xl bg-red-50 border border-red-200 p-3 flex items-center justify-between gap-2 text-xs">
                            <span className="font-semibold text-red-900">
                              Excluir esta tarefa?
                            </span>
                            <div className="flex items-center gap-1.5">
                              <button
                                type="button"
                                onClick={() => setConfirmDeleteId(null)}
                                className="px-2.5 py-1.5 rounded-lg bg-white border border-slate-300 text-slate-700 font-semibold"
                              >
                                Não
                              </button>
                              <button
                                type="button"
                                onClick={() => {
                                  onDeleteTask(task.id);
                                  setConfirmDeleteId(null);
                                }}
                                className="px-2.5 py-1.5 rounded-lg bg-red-600 text-white font-semibold"
                              >
                                Sim, excluir
                              </button>
                            </div>
                          </div>
                        )}

                        {/* Linha 2: Título + Prazo e Carga */}
                        <div>
                          <h3
                            className={`text-base font-bold leading-snug ${
                              isOverdue ? 'text-red-950' : 'text-[#0F172A]'
                            }`}
                          >
                            {task.titulo}
                          </h3>
                          <div className="flex flex-wrap items-center gap-3 mt-1.5 text-xs text-slate-600">
                            <span
                              className={`inline-flex items-center gap-1 font-semibold ${
                                isOverdue
                                  ? 'px-2 py-0.5 rounded-md bg-red-600 text-white animate-pulse'
                                  : isUrgent
                                    ? 'text-red-700'
                                    : 'text-slate-600'
                              }`}
                            >
                              <Clock className="w-3.5 h-3.5" aria-hidden="true" />
                              {task.status === 'concluido'
                                ? 'Entregue'
                                : formatDeadlineLabel(task.prazoISO)}
                            </span>
                            <span>{task.horasEstimadas}h/sem</span>
                            {task.beneficiariosImpactados > 0 && (
                              <span>{task.beneficiariosImpactados} pessoas</span>
                            )}
                          </div>
                        </div>

                        {/* Linha 3: Controle rápido de Prioridade e Responsável */}
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                          <div>
                            <label htmlFor={`prio-${task.id}`} className="sr-only">
                              Prioridade de {task.titulo}
                            </label>
                            <select
                              id={`prio-${task.id}`}
                              value={prioridade}
                              onChange={(e) =>
                                onChangePriority(task.id, e.target.value as TaskPriority)
                              }
                              className="w-full min-h-[44px] text-xs sm:text-sm rounded-xl border border-slate-200 bg-slate-50 px-2.5 font-medium text-slate-800 outline-none focus:border-[#1E3A8A]"
                            >
                              <option value="Alta">Prioridade: Alta</option>
                              <option value="Média">Prioridade: Média</option>
                              <option value="Baixa">Prioridade: Baixa</option>
                            </select>
                          </div>

                          <div>
                            <label htmlFor={`assignee-${task.id}`} className="sr-only">
                              Responsável por {task.titulo}
                            </label>
                            <select
                              id={`assignee-${task.id}`}
                              value={task.responsavelId ?? ''}
                              onChange={(e) =>
                                onChangeAssignee(
                                  task.id,
                                  e.target.value ? e.target.value : null
                                )
                              }
                              className={`w-full min-h-[44px] text-xs sm:text-sm rounded-xl border px-2.5 font-medium outline-none focus:border-[#1E3A8A] ${
                                isUnassigned
                                  ? 'border-orange-300 bg-orange-50 text-orange-950'
                                  : 'border-slate-200 bg-slate-50 text-slate-800'
                              }`}
                            >
                              <option value="">Sem responsável</option>
                              {volunteers.map((vol) => (
                                <option key={vol.id} value={vol.id}>
                                  {vol.nome}
                                </option>
                              ))}
                            </select>
                          </div>
                        </div>

                        {/* Linha 4: 1 único botão grande de avançar/concluir */}
                        {task.status === 'a_fazer' && (
                          <button
                            type="button"
                            onClick={() => onChangeStatus(task.id, 'em_andamento')}
                            className="w-full min-h-[44px] px-4 rounded-xl bg-[#1E3A8A] hover:bg-blue-900 text-white font-semibold text-sm inline-flex items-center justify-center gap-2 transition-colors"
                          >
                            Iniciar
                            <ArrowRight className="w-4 h-4" aria-hidden="true" />
                          </button>
                        )}

                        {task.status === 'em_andamento' && (
                          <button
                            type="button"
                            onClick={() => onChangeStatus(task.id, 'concluido')}
                            className="w-full min-h-[44px] px-4 rounded-xl bg-[#059669] hover:bg-emerald-700 text-white font-semibold text-sm inline-flex items-center justify-center gap-2 transition-colors"
                          >
                            <CheckCircle2 className="w-4 h-4" aria-hidden="true" />
                            Concluir
                          </button>
                        )}

                        {task.status === 'concluido' && (
                          <button
                            type="button"
                            onClick={() => onChangeStatus(task.id, 'em_andamento')}
                            className="w-full min-h-[44px] px-4 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700 font-semibold text-sm inline-flex items-center justify-center gap-2 transition-colors"
                          >
                            <RotateCcw className="w-4 h-4" aria-hidden="true" />
                            Reabrir
                          </button>
                        )}
                      </article>
                    );
                  })}
                </div>
              )}
            </div>
          );
        })}
      </div>
    </section>
  );
}
