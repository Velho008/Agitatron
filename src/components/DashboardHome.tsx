'use client';

import {
  AlertTriangle,
  ArrowRight,
  CheckCircle2,
  Clock,
  FileText,
  Flame,
  Plus,
  Sparkles,
  Target,
  Users,
} from 'lucide-react';
import { EIXO_LIST } from '@/data/syntheticData';
import { CriticalAlert, Eixo, Task } from '@/types/cuidasimples';

interface DashboardHomeProps {
  tasks: Task[];
  alerts: CriticalAlert[];
  totalBeneficiaries: number;
  atendimentosHoje: number;
  horasPoupadasIA: number;
  onResolveAlert: (alert: CriticalAlert) => void;
  onManualAdjustAlert: (alert: CriticalAlert) => void;
  onOpenNewTaskModal: () => void;
  onOpenQuickAI: () => void;
  onGoToGoals: () => void;
  onGoToShare: () => void;
}

export default function DashboardHome({
  tasks,
  alerts,
  totalBeneficiaries,
  atendimentosHoje,
  horasPoupadasIA,
  onResolveAlert,
  onManualAdjustAlert,
  onOpenNewTaskModal,
  onOpenQuickAI,
  onGoToGoals,
  onGoToShare,
}: DashboardHomeProps) {
  const completedTasks = tasks.filter((t) => t.status === 'concluido').length;
  const totalTasks = tasks.length;
  const completionPct = Math.round((completedTasks / Math.max(totalTasks, 1)) * 100);
  const highPriorityOpen = tasks.filter(
    (t) => t.status !== 'concluido' && t.prioridade === 'Alta'
  ).length;
  const savedHoursDisplay = Math.max(6, Math.round(horasPoupadasIA));

  function getEixoProgress(eixo: Eixo) {
    const eixoTasks = tasks.filter((t) => t.eixo === eixo);
    const done = eixoTasks.filter((t) => t.status === 'concluido').length;
    const pct = Math.round((done / Math.max(eixoTasks.length, 1)) * 100);
    const people = eixoTasks.reduce((sum, t) => sum + (t.beneficiariosImpactados || 0), 0);
    return { total: eixoTasks.length, done, pct, people };
  }

  return (
    <section aria-label="Painel Geral da Organização" className="space-y-6">
      {/* Saudação simples */}
      <div className="flex items-center gap-3.5">
        <img
          src="/logo.png"
          alt="Mascote CuidaSimples"
          className="w-14 h-14 object-contain shrink-0 hidden sm:block"
        />
        <div>
          <h1 className="text-2xl sm:text-3xl font-bold text-[#0F172A] tracking-tight">
            Painel Geral: Programa Quem Ama Cuida
          </h1>
          <p className="text-sm sm:text-base text-slate-600 mt-1">
            Acompanhe o dia a dia das oficinas, resolva gargalos e preste contas com controle total.
          </p>
        </div>
      </div>

      {/* BLOCO 1 — Faixa de Atenção Imediata (Alertas Críticos) */}
      {alerts.length > 0 ? (
        <div className="bg-white border-2 border-red-200 rounded-2xl p-5 shadow-sm space-y-4">
          <div className="flex items-center gap-2.5">
            <div className="w-9 h-9 rounded-xl bg-red-100 text-red-700 flex items-center justify-center shrink-0">
              <AlertTriangle className="w-5 h-5" aria-hidden="true" />
            </div>
            <div>
              <h2 className="text-base sm:text-lg font-bold text-[#0F172A]">
                Atenção Imediata ({alerts.length}{' '}
                {alerts.length === 1 ? 'ponto crítico' : 'pontos críticos'})
              </h2>
              <p className="text-sm text-slate-600">
                Resolva automaticamente com IA ou ajuste manualmente como preferir.
              </p>
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
            {alerts.map((alert) => (
              <article
                key={alert.id}
                className="rounded-xl border border-slate-200 bg-slate-50 p-4 flex flex-col justify-between gap-3.5"
              >
                <div className="space-y-1.5">
                  <h3 className="text-sm sm:text-base font-bold text-[#0F172A]">
                    {alert.titulo}
                  </h3>
                  <p className="text-sm text-slate-700 leading-relaxed">
                    {alert.sugestao.descricaoAcao}
                  </p>
                </div>

                <div className="flex flex-col sm:flex-row lg:flex-col gap-2">
                  <button
                    type="button"
                    onClick={() => onResolveAlert(alert)}
                    className="w-full min-h-[44px] px-4 rounded-xl bg-[#EA580C] hover:bg-orange-700 text-white font-semibold text-sm inline-flex items-center justify-center gap-2 transition-colors"
                  >
                    <Sparkles className="w-4 h-4 shrink-0" aria-hidden="true" />
                    Redistribuir com IA
                  </button>
                  <button
                    type="button"
                    onClick={() => onManualAdjustAlert(alert)}
                    className="w-full min-h-[44px] px-4 rounded-xl bg-white hover:bg-slate-100 border border-slate-300 text-[#1E3A8A] font-semibold text-sm inline-flex items-center justify-center gap-1.5 transition-colors"
                  >
                    Ajustar manualmente
                    <ArrowRight className="w-4 h-4 shrink-0" aria-hidden="true" />
                  </button>
                </div>
              </article>
            ))}
          </div>
        </div>
      ) : (
        <div className="bg-emerald-50 border border-emerald-200 rounded-2xl p-4 sm:p-5 flex items-center gap-3">
          <CheckCircle2 className="w-6 h-6 text-[#059669] shrink-0" aria-hidden="true" />
          <div>
            <p className="text-base font-bold text-emerald-950">
              Tudo equilibrado na organização!
            </p>
            <p className="text-sm text-emerald-900">
              Nenhum voluntário sobrecarregado, nenhuma tarefa de prioridade Alta parada e todos os responsáveis definidos.
            </p>
          </div>
        </div>
      )}

      {/* BLOCO 2 — Resumo Visual de Impacto (4 Cards Limpos) */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {/* Card 1 */}
        <div className="bg-white border border-slate-200 rounded-2xl p-5 shadow-sm space-y-2">
          <div className="flex items-center justify-between">
            <span className="text-sm font-medium text-slate-600">Beneficiários Ativos</span>
            <Users className="w-5 h-5 text-[#1E3A8A]" aria-hidden="true" />
          </div>
          <div className="flex items-baseline gap-2 flex-wrap">
            <span className="text-3xl font-bold text-[#0F172A]">{totalBeneficiaries}</span>
            {atendimentosHoje > 0 && (
              <span className="text-xs font-semibold px-2 py-0.5 rounded-full bg-emerald-100 text-[#059669]">
                +{atendimentosHoje} registrados
              </span>
            )}
          </div>
          <p className="text-xs text-slate-500">Crianças, jovens e famílias atendidas</p>
        </div>

        {/* Card 2 */}
        <div className="bg-white border border-slate-200 rounded-2xl p-5 shadow-sm space-y-2">
          <div className="flex items-center justify-between">
            <span className="text-sm font-medium text-slate-600">Oficinas Concluídas</span>
            <CheckCircle2 className="w-5 h-5 text-[#059669]" aria-hidden="true" />
          </div>
          <div className="flex items-baseline justify-between gap-2">
            <span className="text-3xl font-bold text-[#0F172A]">
              {completedTasks}/{totalTasks}
            </span>
            <span className="text-sm font-bold text-[#059669]">{completionPct}%</span>
          </div>
          <div className="w-full h-2 bg-slate-100 rounded-full overflow-hidden">
            <div
              className="h-full bg-[#059669] rounded-full transition-all duration-300"
              style={{ width: `${Math.max(completionPct, completedTasks > 0 ? 8 : 0)}%` }}
            />
          </div>
        </div>

        {/* Card 3 */}
        <div className="bg-white border border-slate-200 rounded-2xl p-5 shadow-sm space-y-2">
          <div className="flex items-center justify-between">
            <span className="text-sm font-medium text-slate-600">Tempo Poupado na Gestão</span>
            <Clock className="w-5 h-5 text-[#EA580C]" aria-hidden="true" />
          </div>
          <span className="text-3xl font-bold text-[#0F172A] block">
            ~{savedHoursDisplay}h/sem
          </span>
          <p className="text-xs text-slate-500">Estimadas sem relatórios manuais</p>
        </div>

        {/* Card 4 */}
        <div className="bg-white border border-slate-200 rounded-2xl p-5 shadow-sm space-y-2">
          <div className="flex items-center justify-between">
            <span className="text-sm font-medium text-slate-600">
              Prioridades Altas Pendentes
            </span>
            <Flame
              className={`w-5 h-5 ${highPriorityOpen > 0 ? 'text-red-600' : 'text-[#059669]'}`}
              aria-hidden="true"
            />
          </div>
          <span className="text-3xl font-bold text-[#0F172A] block">
            {highPriorityOpen}
          </span>
          <p className="text-xs text-slate-500">
            {highPriorityOpen > 0
              ? 'Tarefas críticas ainda em aberto'
              : 'Todas as prioridades altas concluídas'}
          </p>
        </div>
      </div>

      {/* BLOCO 3 — Progresso por Eixo da OSC */}
      <div className="bg-white border border-slate-200 rounded-2xl p-5 sm:p-6 shadow-sm space-y-4">
        <div>
          <h2 className="text-lg font-bold text-[#0F172A]">
            Progresso por Eixo da Organização
          </h2>
          <p className="text-sm text-slate-600">
            Visão rápida das 3 frentes de atuação do Programa Quem Ama Cuida.
          </p>
        </div>

        <div className="space-y-4">
          {EIXO_LIST.map((eixo) => {
            const stats = getEixoProgress(eixo.id);
            const barColor =
              eixo.id === 'educacao_infantil'
                ? 'bg-[#1E3A8A]'
                : eixo.id === 'cultura_esporte'
                  ? 'bg-[#EA580C]'
                  : 'bg-[#059669]';

            return (
              <div key={eixo.id} className="space-y-1.5">
                <div className="flex flex-wrap items-baseline justify-between gap-2">
                  <div>
                    <span className="text-sm sm:text-base font-bold text-[#0F172A]">
                      {eixo.label}
                    </span>
                    <span className="text-xs sm:text-sm text-slate-500 ml-2 hidden sm:inline">
                      : {eixo.description}
                    </span>
                  </div>
                  <span className="text-sm font-semibold text-slate-700">
                    {stats.done} de {stats.total} concluídas ({stats.pct}%)
                    {stats.people > 0 ? ` • ${stats.people} pessoas` : ''}
                  </span>
                </div>
                <div className="w-full h-3 bg-slate-100 rounded-full overflow-hidden">
                  <div
                    className={`h-full rounded-full transition-all duration-300 ${barColor}`}
                    style={{ width: `${Math.max(stats.pct, stats.done > 0 ? 6 : 0)}%` }}
                  />
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* BLOCO 4 — Ações Rápidas (Manual ou IA) */}
      <div className="bg-white border border-slate-200 rounded-2xl p-5 sm:p-6 shadow-sm space-y-4">
        <h2 className="text-lg font-bold text-[#0F172A]">Ações Rápidas</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3.5">
          <button
            type="button"
            onClick={onOpenNewTaskModal}
            className="min-h-[52px] px-5 py-3 rounded-xl bg-[#1E3A8A] hover:bg-blue-900 text-white font-bold text-sm sm:text-base inline-flex items-center justify-center gap-2 shadow-sm transition-colors"
          >
            <Plus className="w-5 h-5 shrink-0" aria-hidden="true" />
            Nova Tarefa Manual
          </button>

          <button
            type="button"
            onClick={onOpenQuickAI}
            className="min-h-[52px] px-5 py-3 rounded-xl bg-[#EA580C] hover:bg-orange-700 text-white font-bold text-sm sm:text-base inline-flex items-center justify-center gap-2 shadow-sm transition-colors"
          >
            <Sparkles className="w-5 h-5 shrink-0" aria-hidden="true" />
            Registrar Atividade com IA
          </button>

          <button
            type="button"
            onClick={onGoToGoals}
            className="min-h-[52px] px-5 py-3 rounded-xl bg-emerald-700 hover:bg-emerald-800 text-white font-bold text-sm sm:text-base inline-flex items-center justify-center gap-2 shadow-sm transition-colors"
          >
            <Target className="w-5 h-5 shrink-0" aria-hidden="true" />
            Metas & Monitoramento
          </button>

          <button
            type="button"
            onClick={onGoToShare}
            className="min-h-[52px] px-5 py-3 rounded-xl bg-white hover:bg-slate-50 border-2 border-[#1E3A8A] text-[#1E3A8A] font-bold text-sm sm:text-base inline-flex items-center justify-center gap-2 transition-colors"
          >
            <FileText className="w-5 h-5 shrink-0" aria-hidden="true" />
            Gerar e Enviar Relatórios
          </button>
        </div>
      </div>
    </section>
  );
}
