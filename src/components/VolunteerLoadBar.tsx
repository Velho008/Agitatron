'use client';

import { ArrowRight, Check, CheckCircle2, Sparkles, Undo2, UserPlus } from 'lucide-react';
import {
  CriticalAlert,
  RebalanceSummary,
  Task,
  Volunteer,
  VolunteerWithLoad,
} from '@/types/cuidasimples';

interface VolunteerLoadBarProps {
  volunteers: VolunteerWithLoad[];
  allVolunteers: Volunteer[];
  tasks: Task[];
  overloadAlerts: CriticalAlert[];
  lastRebalance: RebalanceSummary | null;
  onOpenAddVolunteer: () => void;
  onReassignTask: (taskId: string, newVolunteerId: string | null) => void;
  onAutoRebalanceAll: () => void;
  onUndoRebalance: () => void;
  onKeepRebalance: () => void;
}

const STATUS_LABELS: Record<VolunteerWithLoad['statusCarga'], string> = {
  saudavel: 'Saudável',
  atencao: 'Atenção',
  sobrecarregado: 'Sobrecarga',
};

const STATUS_STYLES: Record<VolunteerWithLoad['statusCarga'], string> = {
  saudavel: 'bg-emerald-100 text-[#059669]',
  atencao: 'bg-amber-100 text-amber-900',
  sobrecarregado: 'bg-red-100 text-red-800',
};

export default function VolunteerLoadBar({
  volunteers,
  allVolunteers,
  tasks,
  overloadAlerts,
  lastRebalance,
  onOpenAddVolunteer,
  onReassignTask,
  onAutoRebalanceAll,
  onUndoRebalance,
  onKeepRebalance,
}: VolunteerLoadBarProps) {
  const movedTaskIds = new Set(lastRebalance?.changes.map((c) => c.taskId) ?? []);

  return (
    <section aria-label="Equipe e Carga Semanal" className="space-y-5">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-3">
        <div>
          <h1 className="text-2xl font-bold text-[#0F172A]">Equipe & Carga</h1>
          <p className="text-sm text-slate-600">
            Limite saudável: até 12h por semana e 3 tarefas ativas por pessoa. Reatribua manualmente ou use a IA.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2.5">
          <button
            type="button"
            onClick={onOpenAddVolunteer}
            className="min-h-[44px] px-4 rounded-xl bg-[#1E3A8A] hover:bg-blue-900 text-white font-bold text-sm inline-flex items-center gap-2 shadow-sm transition-colors"
          >
            <UserPlus className="w-4 h-4 shrink-0" aria-hidden="true" />
            Adicionar Voluntário
          </button>

          {overloadAlerts.length > 0 && (
            <button
              type="button"
              onClick={onAutoRebalanceAll}
              className="min-h-[44px] px-4 rounded-xl bg-[#EA580C] hover:bg-orange-700 text-white font-bold text-sm inline-flex items-center gap-2 shadow-sm transition-colors"
            >
              <Sparkles className="w-4 h-4 shrink-0" aria-hidden="true" />
              Rebalancear Carga Automaticamente
            </button>
          )}

          {lastRebalance && (
            <button
              type="button"
              onClick={onUndoRebalance}
              className="min-h-[44px] px-4 rounded-xl border border-slate-300 bg-white hover:bg-slate-100 text-[#0F172A] font-bold text-sm inline-flex items-center gap-2 shadow-sm transition-colors"
            >
              <Undo2 className="w-4 h-4 shrink-0 text-[#EA580C]" aria-hidden="true" />
              Desfazer Rebalanceamento
            </button>
          )}
        </div>
      </div>

      {/* Resumo simplificado do que mudou no rebalanceamento */}
      {lastRebalance && (
        <section
          aria-label="Resumo do rebalanceamento automático"
          className="bg-white border-2 border-blue-200 rounded-2xl p-5 shadow-sm space-y-4"
        >
          <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-3">
            <div className="flex items-start gap-3">
              <div className="w-10 h-10 rounded-xl bg-emerald-100 text-[#059669] flex items-center justify-center shrink-0">
                <CheckCircle2 className="w-5 h-5" aria-hidden="true" />
              </div>
              <div>
                <h2 className="text-base sm:text-lg font-bold text-[#0F172A]">
                  Rebalanceamento aplicado — confira o que mudou
                </h2>
                <p className="text-sm text-slate-600">
                  Revise as mudanças abaixo e escolha se deseja manter o novo equilíbrio ou voltar como estava antes.
                </p>
              </div>
            </div>
          </div>

          {/* Lista simples de tarefas movidas */}
          <div className="space-y-2">
            <p className="text-xs font-bold uppercase tracking-wide text-slate-500">
              Tarefas transferidas ({lastRebalance.changes.length})
            </p>
            {lastRebalance.changes.length === 0 ? (
              <p className="text-sm text-slate-600">
                Nenhuma tarefa precisou mudar de responsável.
              </p>
            ) : (
              <ul className="space-y-2">
                {lastRebalance.changes.map((change) => (
                  <li
                    key={change.taskId}
                    className="rounded-xl bg-slate-50 border border-slate-200 px-3.5 py-3 flex flex-col sm:flex-row sm:items-center justify-between gap-2"
                  >
                    <div className="space-y-0.5">
                      <p className="text-sm font-bold text-[#0F172A]">
                        {change.taskTitulo}
                      </p>
                      <p className="text-xs text-slate-600">
                        {change.horasEstimadas}h na semana • Prioridade {change.prioridade}
                      </p>
                    </div>

                    <div className="flex flex-wrap items-center gap-2 text-xs sm:text-sm">
                      <span className="px-2.5 py-1 rounded-lg bg-red-50 text-red-800 font-semibold border border-red-200">
                        Saiu de: {change.fromVolunteerNome}
                      </span>
                      <ArrowRight
                        className="w-4 h-4 text-slate-400 shrink-0"
                        aria-hidden="true"
                      />
                      <span className="px-2.5 py-1 rounded-lg bg-emerald-50 text-[#059669] font-semibold border border-emerald-200">
                        Foi para: {change.toVolunteerNome}
                      </span>
                    </div>
                  </li>
                ))}
              </ul>
            )}
          </div>

          {/* Impacto resumido na carga de cada pessoa afetada */}
          {lastRebalance.volunteerImpacts.length > 0 && (
            <div className="space-y-2">
              <p className="text-xs font-bold uppercase tracking-wide text-slate-500">
                Como ficou a carga de quem mudou
              </p>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                {lastRebalance.volunteerImpacts.map((impact) => (
                  <div
                    key={impact.volunteerId}
                    className="rounded-xl bg-blue-50/50 border border-blue-100 px-3.5 py-2.5 flex flex-wrap items-center justify-between gap-2"
                  >
                    <div>
                      <p className="text-sm font-bold text-[#0F172A]">
                        {impact.volunteerNome}
                      </p>
                      <p className="text-xs text-slate-600">
                        {impact.horasAntes}h ({impact.tarefasAntes}{' '}
                        {impact.tarefasAntes === 1 ? 'tarefa' : 'tarefas'})
                        {' → '}
                        <strong className="text-[#0F172A]">
                          {impact.horasDepois}h ({impact.tarefasDepois}{' '}
                          {impact.tarefasDepois === 1 ? 'tarefa' : 'tarefas'})
                        </strong>
                      </p>
                    </div>

                    <div className="flex items-center gap-1.5 text-xs font-semibold">
                      <span
                        className={`px-2 py-0.5 rounded-full ${STATUS_STYLES[impact.statusAntes]}`}
                      >
                        {STATUS_LABELS[impact.statusAntes]}
                      </span>
                      <ArrowRight
                        className="w-3.5 h-3.5 text-slate-400 shrink-0"
                        aria-hidden="true"
                      />
                      <span
                        className={`px-2 py-0.5 rounded-full ${STATUS_STYLES[impact.statusDepois]}`}
                      >
                        {STATUS_LABELS[impact.statusDepois]}
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Decisão do gestor: Manter ou Desfazer */}
          <div className="pt-2 border-t border-slate-100 flex flex-wrap items-center justify-end gap-2.5">
            <button
              type="button"
              onClick={onUndoRebalance}
              className="min-h-[44px] px-4 rounded-xl border border-slate-300 bg-white hover:bg-slate-100 text-[#0F172A] font-bold text-sm inline-flex items-center gap-2 transition-colors"
            >
              <Undo2 className="w-4 h-4 shrink-0 text-[#EA580C]" aria-hidden="true" />
              Desfazer Rebalanceamento
            </button>

            <button
              type="button"
              onClick={onKeepRebalance}
              className="min-h-[44px] px-4 rounded-xl bg-[#059669] hover:bg-emerald-700 text-white font-bold text-sm inline-flex items-center gap-2 shadow-sm transition-colors"
            >
              <Check className="w-4 h-4 shrink-0" aria-hidden="true" />
              Manter Alterações
            </button>
          </div>
        </section>
      )}

      {/* Grid espaçado de 2 ou 3 colunas (sem truncar nomes) */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {volunteers.map((vol) => {
          const pct = Math.min(100, Math.round((vol.horasSemanais / vol.limiteHoras) * 100));
          const isOver = vol.statusCarga === 'sobrecarregado';
          const isWarn = vol.statusCarga === 'atencao';

          const barColor = isOver
            ? 'bg-red-500'
            : isWarn
              ? 'bg-amber-500'
              : 'bg-[#059669]';

          const badgeStyle = isOver
            ? 'bg-red-100 text-red-800'
            : isWarn
              ? 'bg-amber-100 text-amber-900'
              : 'bg-emerald-100 text-[#059669]';

          const badgeLabel = isOver
            ? 'Sobrecarga'
            : isWarn
              ? 'Atenção'
              : 'Saudável';

          const assignedTasks = tasks.filter(
            (t) => t.responsavelId === vol.id && t.status !== 'concluido'
          );

          return (
            <article
              key={vol.id}
              className={`bg-white rounded-2xl border p-5 shadow-sm flex flex-col justify-between gap-4 ${
                isOver ? 'border-red-300' : 'border-slate-200'
              }`}
            >
              <div className="space-y-4">
                {/* Cabeçalho do voluntário */}
                <div className="flex items-start justify-between gap-3">
                  <div className="flex items-start gap-3">
                    <div
                      className={`w-11 h-11 rounded-full ${vol.corAvatar} text-white text-sm font-bold flex items-center justify-center shrink-0`}
                    >
                      {vol.avatarIniciais}
                    </div>
                    <div>
                      <h2 className="text-base font-bold text-[#0F172A] leading-snug">
                        {vol.nome}
                      </h2>
                      <p className="text-sm text-slate-600">{vol.papel}</p>
                    </div>
                  </div>

                  <span
                    className={`text-xs font-semibold px-2.5 py-1 rounded-full shrink-0 ${badgeStyle}`}
                  >
                    {badgeLabel}
                  </span>
                </div>

                {/* Barra de horas */}
                <div className="space-y-2">
                  <div className="flex items-center justify-between text-sm">
                    <span className="font-bold text-[#0F172A]">
                      {vol.horasSemanais}h / {vol.limiteHoras}h
                    </span>
                    <span className="text-slate-600">
                      {vol.tarefasAtivas}{' '}
                      {vol.tarefasAtivas === 1 ? 'tarefa ativa' : 'tarefas ativas'}
                    </span>
                  </div>

                  <div className="w-full h-2.5 bg-slate-100 rounded-full overflow-hidden">
                    <div
                      className={`h-full rounded-full transition-all duration-300 ${barColor}`}
                      style={{ width: `${Math.max(pct, vol.horasSemanais > 0 ? 8 : 0)}%` }}
                    />
                  </div>
                </div>

                {/* Lista resumida das tarefas atribuídas + reatribuição manual */}
                <div className="pt-2 border-t border-slate-100 space-y-2">
                  <p className="text-xs font-semibold uppercase text-slate-500">
                    Tarefas atribuídas ({assignedTasks.length})
                  </p>
                  {assignedTasks.length === 0 ? (
                    <p className="text-sm text-slate-500">
                      Disponível para novas atividades.
                    </p>
                  ) : (
                    <ul className="space-y-2">
                      {assignedTasks.map((task) => {
                        const wasMovedNow = movedTaskIds.has(task.id);
                        return (
                          <li
                            key={task.id}
                            className={`rounded-xl border p-2.5 space-y-1.5 ${
                              wasMovedNow
                                ? 'bg-emerald-50/70 border-emerald-300'
                                : 'bg-slate-50 border-slate-200'
                            }`}
                          >
                            <div className="flex items-center justify-between gap-2 text-xs">
                              <span className="font-bold text-[#0F172A] leading-snug">
                                {task.titulo}
                              </span>
                              <span className="shrink-0 font-semibold text-slate-600">
                                {task.prioridade ?? 'Média'} • {task.horasEstimadas}h
                              </span>
                            </div>
                            {wasMovedNow && (
                              <span className="inline-block text-[11px] font-semibold px-2 py-0.5 rounded-full bg-emerald-100 text-[#059669]">
                                Transferida no rebalanceamento
                              </span>
                            )}
                            <div>
                            <label htmlFor={`reassign-${task.id}`} className="sr-only">
                              Reatribuir {task.titulo}
                            </label>
                            <select
                              id={`reassign-${task.id}`}
                              value={task.responsavelId ?? ''}
                              onChange={(e) =>
                                onReassignTask(
                                  task.id,
                                  e.target.value ? e.target.value : null
                                )
                              }
                              className="w-full min-h-[40px] px-2.5 rounded-lg border border-slate-200 bg-white text-xs font-medium text-slate-700 outline-none focus:border-[#1E3A8A]"
                            >
                              <option value="">Deixar sem responsável</option>
                              {allVolunteers.map((candidate) => (
                                <option key={candidate.id} value={candidate.id}>
                                  {candidate.id === vol.id
                                    ? `Mantido com ${candidate.nome}`
                                    : `Transferir para ${candidate.nome}`}
                                </option>
                              ))}
                            </select>
                            </div>
                          </li>
                        );
                      })}
                    </ul>
                  )}
                </div>
              </div>
            </article>
          );
        })}
      </div>
    </section>
  );
}
