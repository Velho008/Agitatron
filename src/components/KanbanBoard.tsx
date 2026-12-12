'use client';

import {
  ArrowRight,
  CheckCircle2,
  Clock,
  Flame,
  RotateCcw,
  Sparkles,
  UserCheck,
  Users,
} from 'lucide-react';
import { BUSINESS_RULES, EIXO_LIST, EIXOS_META } from '@/data/syntheticData';
import { formatDeadlineLabel, getRemainingHours } from '@/lib/aiEngine';
import { Eixo, Task, TaskStatus, Volunteer } from '@/types/cuidasimples';

interface KanbanBoardProps {
  tasks: Task[];
  volunteers: Volunteer[];
  selectedEixo: Eixo | 'todos';
  onSelectEixo: (eixo: Eixo | 'todos') => void;
  onChangeStatus: (taskId: string, newStatus: TaskStatus) => void;
  onChangeAssignee: (taskId: string, volunteerId: string | null) => void;
}

const COLUMNS: Array<{
  id: TaskStatus;
  title: string;
  subtitle: string;
  headerBg: string;
  dotColor: string;
}> = [
  {
    id: 'a_fazer',
    title: 'A Fazer',
    subtitle: 'Próximas ações planejadas',
    headerBg: 'bg-slate-100 border-slate-200 text-slate-900',
    dotColor: 'bg-slate-500',
  },
  {
    id: 'em_andamento',
    title: 'Em Andamento',
    subtitle: 'Oficinas e entregas ativas agora',
    headerBg: 'bg-sky-100 border-sky-200 text-sky-950',
    dotColor: 'bg-sky-600',
  },
  {
    id: 'concluido',
    title: 'Concluído',
    subtitle: 'Pronto para compartilhar impacto',
    headerBg: 'bg-emerald-100 border-emerald-200 text-emerald-950',
    dotColor: 'bg-emerald-600',
  },
];

export default function KanbanBoard({
  tasks,
  volunteers,
  selectedEixo,
  onSelectEixo,
  onChangeStatus,
  onChangeAssignee,
}: KanbanBoardProps) {
  const filteredTasks =
    selectedEixo === 'todos'
      ? tasks
      : tasks.filter((task) => task.eixo === selectedEixo);

  const countByEixo = (eixo: Eixo | 'todos') =>
    eixo === 'todos' ? tasks.length : tasks.filter((t) => t.eixo === eixo).length;

  return (
    <section aria-label="Quadro visual de oficinas e tarefas" className="space-y-4">
      {/* Cabeçalho + Filtros por eixo */}
      <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-3">
        <div>
          <h2 className="text-lg sm:text-xl font-bold text-slate-900">
            Quadro Visual de Oficinas e Entregas
          </h2>
          <p className="text-sm text-slate-600">
            Filtre por eixo ou clique nos botões grandes para avançar e concluir cada atividade.
          </p>
        </div>

        <div className="flex flex-wrap gap-2" role="tablist" aria-label="Filtro por eixo">
          <button
            type="button"
            role="tab"
            aria-selected={selectedEixo === 'todos'}
            onClick={() => onSelectEixo('todos')}
            className={`px-3.5 py-2 rounded-xl text-sm font-semibold border transition-colors ${
              selectedEixo === 'todos'
                ? 'bg-cuida-blue text-white border-cuida-blue shadow-sm'
                : 'bg-white text-slate-700 border-slate-200 hover:bg-slate-50'
            }`}
          >
            Todos ({countByEixo('todos')})
          </button>

          {EIXO_LIST.map((eixo) => {
            const active = selectedEixo === eixo.id;
            return (
              <button
                key={eixo.id}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => onSelectEixo(eixo.id)}
                className={`px-3.5 py-2 rounded-xl text-sm font-semibold border transition-colors ${
                  active
                    ? 'bg-cuida-blue text-white border-cuida-blue shadow-sm'
                    : 'bg-white text-slate-700 border-slate-200 hover:bg-slate-50'
                }`}
              >
                {eixo.shortLabel} ({countByEixo(eixo.id)})
              </button>
            );
          })}
        </div>
      </div>

      {/* 3 Colunas Kanban */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4 items-start">
        {COLUMNS.map((column) => {
          const columnTasks = filteredTasks.filter((t) => t.status === column.id);

          return (
            <div
              key={column.id}
              className="bg-slate-100/70 border border-slate-200 rounded-2xl p-3.5 space-y-3"
            >
              <div
                className={`rounded-xl border px-3.5 py-2.5 flex items-center justify-between ${column.headerBg}`}
              >
                <div className="flex items-center gap-2">
                  <span className={`w-2.5 h-2.5 rounded-full ${column.dotColor}`} />
                  <div>
                    <h3 className="text-sm sm:text-base font-bold">{column.title}</h3>
                    <p className="text-xs opacity-80">{column.subtitle}</p>
                  </div>
                </div>
                <span className="text-sm font-extrabold px-2.5 py-0.5 rounded-full bg-white/80 text-slate-900">
                  {columnTasks.length}
                </span>
              </div>

              {columnTasks.length === 0 ? (
                <div className="bg-white/70 border border-dashed border-slate-300 rounded-xl p-6 text-center text-sm text-slate-500">
                  Nenhuma atividade nesta coluna para o filtro selecionado.
                </div>
              ) : (
                <div className="space-y-3">
                  {columnTasks.map((task) => {
                    const eixoMeta = EIXOS_META[task.eixo];
                    const remHours = getRemainingHours(task.prazoISO);
                    const isUrgentDeadline =
                      task.status !== 'concluido' &&
                      remHours < BUSINESS_RULES.SLA_PRAZO_CRITICO_HORAS;
                    const isUnassigned =
                      task.status !== 'concluido' && task.responsavelId === null;

                    return (
                      <article
                        key={task.id}
                        className={`bg-white rounded-xl border p-4 shadow-sm space-y-3 transition-all ${
                          isUrgentDeadline
                            ? 'border-red-300 ring-1 ring-red-100'
                            : isUnassigned
                              ? 'border-indigo-300'
                              : 'border-slate-200'
                        }`}
                      >
                        {/* Badges superiores */}
                        <div className="flex flex-wrap items-center gap-1.5">
                          <span
                            className={`text-[11px] font-bold px-2.5 py-0.5 rounded-full ${eixoMeta.badgeBg} ${eixoMeta.badgeText}`}
                          >
                            {eixoMeta.shortLabel}
                          </span>

                          {task.criadoPorIA && (
                            <span className="inline-flex items-center gap-1 text-[11px] font-bold px-2 py-0.5 rounded-full bg-purple-100 text-purple-900">
                              <Sparkles className="w-3 h-3" aria-hidden="true" />
                              Criada pela IA
                            </span>
                          )}

                          {task.priorizada && task.status !== 'concluido' && (
                            <span className="inline-flex items-center gap-1 text-[11px] font-bold px-2 py-0.5 rounded-full bg-amber-100 text-amber-950">
                              <Flame className="w-3 h-3 text-amber-600" aria-hidden="true" />
                              Prioridade IA
                            </span>
                          )}
                        </div>

                        {/* Título e descrição */}
                        <div>
                          <h4 className="text-base font-bold text-slate-900 leading-snug">
                            {task.titulo}
                          </h4>
                          <p className="text-xs sm:text-sm text-slate-600 mt-1 leading-relaxed">
                            {task.descricao}
                          </p>
                        </div>

                        {/* Metadados: Prazo, Horas, Beneficiários */}
                        <div className="flex flex-wrap items-center gap-2 text-xs">
                          <span
                            className={`inline-flex items-center gap-1 px-2 py-1 rounded-lg font-semibold ${
                              isUrgentDeadline
                                ? 'bg-red-100 text-red-900'
                                : 'bg-slate-100 text-slate-700'
                            }`}
                          >
                            <Clock className="w-3.5 h-3.5" aria-hidden="true" />
                            {task.status === 'concluido'
                              ? 'Entregue no prazo'
                              : formatDeadlineLabel(task.prazoISO)}
                          </span>

                          <span className="px-2 py-1 rounded-lg bg-slate-100 text-slate-700 font-semibold">
                            {task.horasEstimadas}h/sem
                          </span>

                          {task.beneficiariosImpactados > 0 && (
                            <span className="inline-flex items-center gap-1 px-2 py-1 rounded-lg bg-emerald-50 text-emerald-900 font-semibold">
                              <Users className="w-3.5 h-3.5" aria-hidden="true" />
                              {task.beneficiariosImpactados} pessoas
                            </span>
                          )}
                        </div>

                        {/* Responsável (editável em 1 toque) */}
                        <div className="pt-2 border-t border-slate-100">
                          <label
                            htmlFor={`assignee-${task.id}`}
                            className="flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-wide text-slate-500 mb-1"
                          >
                            <UserCheck className="w-3.5 h-3.5" aria-hidden="true" />
                            Responsável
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
                            className={`w-full text-sm rounded-lg border px-2.5 py-2 font-medium outline-none focus:ring-2 focus:ring-sky-200 ${
                              isUnassigned
                                ? 'border-indigo-300 bg-indigo-50 text-indigo-950'
                                : 'border-slate-200 bg-slate-50 text-slate-800'
                            }`}
                          >
                            <option value="">⚠️ Sem responsável (definir)</option>
                            {volunteers.map((vol) => (
                              <option key={vol.id} value={vol.id}>
                                {vol.nome}
                              </option>
                            ))}
                          </select>
                        </div>

                        {/* Botões grandes de avanço de etapa */}
                        <div className="flex items-center gap-2 pt-1">
                          {task.status === 'a_fazer' && (
                            <button
                              type="button"
                              onClick={() => onChangeStatus(task.id, 'em_andamento')}
                              className="flex-1 inline-flex items-center justify-center gap-1.5 px-3.5 py-2.5 rounded-xl bg-cuida-blue hover:bg-cuida-blueLight text-white font-semibold text-sm transition-colors"
                            >
                              Iniciar Atividade
                              <ArrowRight className="w-4 h-4" aria-hidden="true" />
                            </button>
                          )}

                          {task.status === 'em_andamento' && (
                            <button
                              type="button"
                              onClick={() => onChangeStatus(task.id, 'concluido')}
                              className="flex-1 inline-flex items-center justify-center gap-1.5 px-3.5 py-2.5 rounded-xl bg-cuida-green hover:bg-emerald-700 text-white font-semibold text-sm transition-colors"
                            >
                              <CheckCircle2 className="w-4 h-4" aria-hidden="true" />
                              Concluir Entrega
                            </button>
                          )}

                          {task.status === 'concluido' && (
                            <button
                              type="button"
                              onClick={() => onChangeStatus(task.id, 'em_andamento')}
                              className="flex-1 inline-flex items-center justify-center gap-1.5 px-3.5 py-2 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700 font-semibold text-sm transition-colors"
                            >
                              <RotateCcw className="w-4 h-4" aria-hidden="true" />
                              Reabrir
                            </button>
                          )}
                        </div>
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
