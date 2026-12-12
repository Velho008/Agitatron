'use client';

import { useMemo, useState } from 'react';
import {
  AlertTriangle,
  BookmarkPlus,
  Calendar,
  CheckCircle2,
  Clock,
  FileBarChart2,
  History,
  Lock,
  Pencil,
  Plus,
  Target,
  Trash2,
  TrendingUp,
} from 'lucide-react';
import { EIXOS_META } from '@/data/syntheticData';
import {
  canManageGoals,
  computeMonitoringSummary,
  formatYMDToBR,
  toLocalYMD,
} from '@/lib/goalsEngine';
import {
  DeliveryRecord,
  Eixo,
  Goal,
  GoalProgress,
  MonitoringReportSummary,
  ReportChannel,
  ReportHistoryEntry,
  UserRole,
} from '@/types/cuidasimples';

interface GoalsMonitoringViewProps {
  userRole: UserRole;
  goalsProgress: GoalProgress[];
  deliveryRecords: DeliveryRecord[];
  reportHistory: ReportHistoryEntry[];
  onSwitchRole: (role: UserRole) => void;
  onOpenNewGoal: () => void;
  onOpenEditGoal: (goal: Goal) => void;
  onDeleteGoal: (goalId: string) => void;
  onSaveMonitoringSnapshot: (
    summary: MonitoringReportSummary,
    eixo: Eixo | 'todos',
    periodoLabel: string
  ) => void;
}

const EIXO_FILTER_OPTIONS: Array<{ id: Eixo | 'todos'; label: string }> = [
  { id: 'todos', label: 'Todos os Eixos' },
  { id: 'educacao_infantil', label: 'Educação Infantil' },
  { id: 'cultura_esporte', label: 'Cultura e Esporte' },
  { id: 'autonomia_renda', label: 'Autonomia e Renda' },
];

const EIXO_DISPLAY_LABEL: Record<Eixo, string> = {
  educacao_infantil: 'Educação Infantil',
  cultura_esporte: 'Cultura e Esporte',
  autonomia_renda: 'Autonomia e Renda',
};

const CHANNEL_META: Record<
  ReportChannel,
  { label: string; badgeClass: string }
> = {
  boletim_executivo: {
    label: 'Boletim Executivo',
    badgeClass: 'bg-blue-100 text-[#1E3A8A]',
  },
  comunitario_whatsapp: {
    label: 'WhatsApp Comunitário',
    badgeClass: 'bg-emerald-100 text-[#059669]',
  },
  comunitario_instagram: {
    label: 'Instagram Comunitário',
    badgeClass: 'bg-orange-100 text-[#EA580C]',
  },
  monitoramento_gestao: {
    label: 'Painel de Monitoramento',
    badgeClass: 'bg-slate-200 text-slate-800',
  },
  pdf_download: {
    label: 'Relatório PDF',
    badgeClass: 'bg-sky-100 text-sky-900',
  },
  email_pdf: {
    label: 'Envio por E-mail (PDF)',
    badgeClass: 'bg-indigo-100 text-indigo-900',
  },
};

function offsetYMD(days: number): string {
  return toLocalYMD(Date.now() + days * 24 * 60 * 60 * 1000);
}

function formatDateTimeBR(iso: string): string {
  const date = new Date(iso);
  if (Number.isNaN(date.getTime())) return iso;
  return new Intl.DateTimeFormat('pt-BR', {
    day: '2-digit',
    month: '2-digit',
    year: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
  }).format(date);
}

export default function GoalsMonitoringView({
  userRole,
  goalsProgress,
  deliveryRecords,
  reportHistory,
  onSwitchRole,
  onOpenNewGoal,
  onOpenEditGoal,
  onDeleteGoal,
  onSaveMonitoringSnapshot,
}: GoalsMonitoringViewProps) {
  const [filterEixo, setFilterEixo] = useState<Eixo | 'todos'>('todos');
  const [dataInicio, setDataInicio] = useState<string>(() => offsetYMD(-20));
  const [dataFim, setDataFim] = useState<string>(() => offsetYMD(15));
  const [activePreset, setActivePreset] = useState<'ciclo' | 'semana' | 'hoje' | 'custom'>('ciclo');
  const [confirmDeleteId, setConfirmDeleteId] = useState<string | null>(null);

  const isGestor = canManageGoals(userRole);

  const summary = useMemo(
    () =>
      computeMonitoringSummary(deliveryRecords, goalsProgress, {
        eixo: filterEixo,
        dataInicio,
        dataFim,
      }),
    [deliveryRecords, goalsProgress, filterEixo, dataInicio, dataFim]
  );

  const visibleGoals = useMemo(() => {
    if (filterEixo === 'todos') return goalsProgress;
    return goalsProgress.filter((gp) => gp.goal.eixo === filterEixo);
  }, [goalsProgress, filterEixo]);

  const sortedHistory = useMemo(
    () =>
      [...reportHistory].sort(
        (a, b) =>
          new Date(b.geradoEmISO).getTime() - new Date(a.geradoEmISO).getTime()
      ),
    [reportHistory]
  );

  function applyPeriodPreset(preset: 'ciclo' | 'semana' | 'hoje') {
    setActivePreset(preset);
    if (preset === 'ciclo') {
      setDataInicio(offsetYMD(-20));
      setDataFim(offsetYMD(15));
    } else if (preset === 'semana') {
      setDataInicio(offsetYMD(-7));
      setDataFim(offsetYMD(0));
    } else {
      const today = offsetYMD(0);
      setDataInicio(today);
      setDataFim(today);
    }
  }

  const periodoLabel =
    dataInicio && dataFim
      ? `${formatYMDToBR(dataInicio)} a ${formatYMDToBR(dataFim)}`
      : 'Período completo';

  return (
    <section
      aria-label="Gestão de Metas e Monitoramento de Relatórios"
      className="space-y-6"
    >
      {/* Cabeçalho do Módulo */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-3">
        <div>
          <h1 className="text-2xl font-bold text-[#0F172A]">
            Metas & Monitoramento de Relatórios
          </h1>
          <p className="text-sm text-slate-600">
            Acompanhe o termômetro das metas em tempo real, filtre resultados por período e consulte o histórico de relatórios.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2.5">
          {isGestor ? (
            <button
              type="button"
              onClick={onOpenNewGoal}
              className="min-h-[44px] px-4 rounded-xl bg-[#1E3A8A] hover:bg-blue-900 text-white font-bold text-sm inline-flex items-center gap-2 shadow-sm transition-colors"
            >
              <Plus className="w-4 h-4 shrink-0" aria-hidden="true" />
              Nova Meta
            </button>
          ) : (
            <button
              type="button"
              onClick={() => onSwitchRole('gestor')}
              className="min-h-[44px] px-4 rounded-xl bg-amber-100 hover:bg-amber-200 text-amber-950 border border-amber-300 font-semibold text-sm inline-flex items-center gap-2 transition-colors"
            >
              <Lock className="w-4 h-4 shrink-0" aria-hidden="true" />
              Modo Voluntário (Alternar para Gestor)
            </button>
          )}
        </div>
      </div>

      {/* Aviso de permissão quando em perfil Voluntário */}
      {!isGestor && (
        <div
          role="status"
          className="rounded-2xl bg-amber-50 border border-amber-200 p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-sm text-amber-950"
        >
          <div className="flex items-center gap-2.5">
            <Lock className="w-5 h-5 text-amber-700 shrink-0" aria-hidden="true" />
            <span>
              <strong>Visualização em modo leitura:</strong> apenas o perfil{' '}
              <strong>Gestor</strong> pode criar, editar ou excluir metas da organização.
            </span>
          </div>
        </div>
      )}

      {/* BLOCO 1 — Painel Geral de Monitoramento de Relatórios (Filtros + KPIs) */}
      <div className="bg-white border border-slate-200 rounded-2xl p-5 sm:p-6 shadow-sm space-y-5">
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-3">
          <div className="flex items-start gap-3">
            <div className="w-10 h-10 rounded-xl bg-blue-50 text-[#1E3A8A] flex items-center justify-center shrink-0">
              <FileBarChart2 className="w-5 h-5" aria-hidden="true" />
            </div>
            <div>
              <h2 className="text-lg font-bold text-[#0F172A]">
                Painel Geral de Monitoramento
              </h2>
              <p className="text-sm text-slate-600">
                Visão consolidada de entregas, pontualidade e metas para o recorte selecionado.
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={() =>
              onSaveMonitoringSnapshot(summary, filterEixo, periodoLabel)
            }
            className="min-h-[44px] px-4 rounded-xl bg-white hover:bg-slate-50 border border-slate-300 text-[#1E3A8A] font-semibold text-sm inline-flex items-center justify-center gap-2 transition-colors self-start lg:self-auto"
          >
            <BookmarkPlus className="w-4 h-4 shrink-0" aria-hidden="true" />
            Salvar Resumo no Histórico
          </button>
        </div>

        {/* Filtros por Eixo e Período */}
        <div className="rounded-xl bg-slate-50 border border-slate-200 p-4 space-y-4">
          {/* Eixo */}
          <div className="flex flex-col sm:flex-row sm:items-center gap-2.5">
            <span className="text-xs font-bold uppercase tracking-wide text-slate-500 shrink-0">
              Filtrar Eixo:
            </span>
            <div className="flex flex-wrap gap-1.5">
              {EIXO_FILTER_OPTIONS.map((opt) => {
                const active = filterEixo === opt.id;
                return (
                  <button
                    key={opt.id}
                    type="button"
                    onClick={() => setFilterEixo(opt.id)}
                    className={`min-h-[40px] px-3.5 rounded-xl text-xs sm:text-sm font-semibold transition-colors ${
                      active
                        ? 'bg-[#1E3A8A] text-white shadow-sm'
                        : 'bg-white border border-slate-200 text-slate-700 hover:bg-slate-100'
                    }`}
                  >
                    {opt.label}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Período */}
          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-3 pt-2 border-t border-slate-200">
            <div className="flex flex-wrap items-center gap-1.5">
              <span className="text-xs font-bold uppercase tracking-wide text-slate-500 mr-1">
                Período:
              </span>
              <button
                type="button"
                onClick={() => applyPeriodPreset('ciclo')}
                className={`min-h-[38px] px-3 rounded-lg text-xs font-semibold transition-colors ${
                  activePreset === 'ciclo'
                    ? 'bg-[#0F172A] text-white'
                    : 'bg-white border border-slate-200 text-slate-700 hover:bg-slate-100'
                }`}
              >
                Ciclo Atual
              </button>
              <button
                type="button"
                onClick={() => applyPeriodPreset('semana')}
                className={`min-h-[38px] px-3 rounded-lg text-xs font-semibold transition-colors ${
                  activePreset === 'semana'
                    ? 'bg-[#0F172A] text-white'
                    : 'bg-white border border-slate-200 text-slate-700 hover:bg-slate-100'
                }`}
              >
                Últimos 7 dias
              </button>
              <button
                type="button"
                onClick={() => applyPeriodPreset('hoje')}
                className={`min-h-[38px] px-3 rounded-lg text-xs font-semibold transition-colors ${
                  activePreset === 'hoje'
                    ? 'bg-[#0F172A] text-white'
                    : 'bg-white border border-slate-200 text-slate-700 hover:bg-slate-100'
                }`}
              >
                Hoje
              </button>
            </div>

            <div className="flex flex-wrap items-center gap-2">
              <label
                htmlFor="filter-start-date"
                className="text-xs font-semibold text-slate-600 flex items-center gap-1.5"
              >
                <span>De:</span>
                <input
                  id="filter-start-date"
                  type="date"
                  value={dataInicio}
                  onChange={(e) => {
                    setActivePreset('custom');
                    setDataInicio(e.target.value);
                  }}
                  className="min-h-[40px] px-2.5 rounded-lg border border-slate-300 bg-white text-xs sm:text-sm text-[#0F172A] outline-none focus:border-[#1E3A8A]"
                />
              </label>

              <label
                htmlFor="filter-end-date"
                className="text-xs font-semibold text-slate-600 flex items-center gap-1.5"
              >
                <span>Até:</span>
                <input
                  id="filter-end-date"
                  type="date"
                  value={dataFim}
                  onChange={(e) => {
                    setActivePreset('custom');
                    setDataFim(e.target.value);
                  }}
                  className="min-h-[40px] px-2.5 rounded-lg border border-slate-300 bg-white text-xs sm:text-sm text-[#0F172A] outline-none focus:border-[#1E3A8A]"
                />
              </label>
            </div>
          </div>
        </div>

        {/* Mensagem explícita obrigatória para período sem entregas */}
        {summary.periodoVazio && summary.mensagemPeriodoVazio && (
          <div
            role="status"
            className="rounded-xl bg-slate-100 border border-slate-300 px-4 py-3.5 flex items-center gap-3 text-sm text-slate-800"
          >
            <Calendar className="w-5 h-5 text-slate-600 shrink-0" aria-hidden="true" />
            <span className="font-semibold">{summary.mensagemPeriodoVazio}</span>
          </div>
        )}

        {/* Cards Consolidados */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {/* Card 1: Total de entregas/atendimentos */}
          <div className="rounded-2xl border border-slate-200 bg-slate-50/70 p-4 space-y-1.5">
            <div className="flex items-center justify-between">
              <span className="text-xs sm:text-sm font-medium text-slate-600">
                Entregas no Período
              </span>
              <CheckCircle2 className="w-5 h-5 text-[#1E3A8A]" aria-hidden="true" />
            </div>
            <div className="flex items-baseline gap-2">
              <span className="text-3xl font-bold text-[#0F172A]">
                {summary.totalEntregas}
              </span>
              <span className="text-xs font-semibold text-slate-600">
                {summary.totalEntregas === 1 ? 'entrega' : 'entregas'}
              </span>
            </div>
            <p className="text-xs text-slate-500">
              {summary.totalAtendimentos} atendimentos vinculados no recorte
            </p>
          </div>

          {/* Card 2: Taxa de conclusão no prazo (%) */}
          <div className="rounded-2xl border border-slate-200 bg-slate-50/70 p-4 space-y-2">
            <div className="flex items-center justify-between">
              <span className="text-xs sm:text-sm font-medium text-slate-600">
                Conclusão no Prazo
              </span>
              <Clock className="w-5 h-5 text-[#059669]" aria-hidden="true" />
            </div>
            <div className="flex items-baseline justify-between gap-2">
              <span className="text-3xl font-bold text-[#0F172A]">
                {summary.taxaConclusaoNoPrazo}%
              </span>
              <span className="text-xs font-semibold text-slate-600">
                {summary.entregasNoPrazo}/{summary.totalEntregas} no prazo
              </span>
            </div>
            <div className="w-full h-2 bg-slate-200 rounded-full overflow-hidden">
              <div
                className="h-full bg-[#059669] rounded-full transition-all duration-300"
                style={{ width: `${Math.min(100, summary.taxaConclusaoNoPrazo)}%` }}
              />
            </div>
          </div>

          {/* Card 3: Metas Batidas vs Em Andamento */}
          <div className="rounded-2xl border border-slate-200 bg-slate-50/70 p-4 space-y-1.5">
            <div className="flex items-center justify-between">
              <span className="text-xs sm:text-sm font-medium text-slate-600">
                Resumo de Metas
              </span>
              <Target className="w-5 h-5 text-[#EA580C]" aria-hidden="true" />
            </div>
            <div className="flex items-baseline gap-2 flex-wrap">
              <span className="text-3xl font-bold text-[#059669]">
                {summary.metasBatidas}
              </span>
              <span className="text-xs font-semibold text-slate-700">
                batida{summary.metasBatidas === 1 ? '' : 's'}
              </span>
              <span className="text-slate-400">•</span>
              <span className="text-lg font-bold text-[#1E3A8A]">
                {summary.metasEmAndamento}
              </span>
              <span className="text-xs font-semibold text-slate-600">
                em andamento
              </span>
            </div>
            <p className="text-xs text-slate-500">
              Total de {summary.totalMetasFiltradas} meta(s) vigente(s) no filtro
            </p>
          </div>

          {/* Card 4: Alertas de Desvio de Meta */}
          <div className="rounded-2xl border border-slate-200 bg-slate-50/70 p-4 space-y-1.5">
            <div className="flex items-center justify-between">
              <span className="text-xs sm:text-sm font-medium text-slate-600">
                Risco de Desvio
              </span>
              <AlertTriangle
                className={`w-5 h-5 ${
                  summary.metasEmDesvio > 0 ? 'text-amber-600' : 'text-[#059669]'
                }`}
                aria-hidden="true"
              />
            </div>
            <span className="text-3xl font-bold text-[#0F172A] block">
              {summary.metasEmDesvio}
            </span>
            <p className="text-xs text-slate-500">
              {summary.metasEmDesvio > 0
                ? 'Acima de 50% do prazo e abaixo de 40% da meta'
                : 'Nenhuma meta atrasada em relação ao prazo'}
            </p>
          </div>
        </div>
      </div>

      {/* BLOCO 2 — Termômetro de Progresso de Metas */}
      <div className="space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
          <div>
            <h2 className="text-lg font-bold text-[#0F172A]">
              Termômetro de Progresso das Metas ({visibleGoals.length})
            </h2>
            <p className="text-sm text-slate-600">
              Atualizado automaticamente conforme oficinas e atendimentos são concluídos em cada eixo.
            </p>
          </div>
        </div>

        {visibleGoals.length === 0 ? (
          <div className="bg-white border border-slate-200 rounded-2xl p-8 text-center space-y-3">
            <p className="text-base font-bold text-[#0F172A]">
              Nenhuma meta cadastrada para este eixo.
            </p>
            {isGestor && (
              <button
                type="button"
                onClick={onOpenNewGoal}
                className="min-h-[44px] px-4 rounded-xl bg-[#1E3A8A] hover:bg-blue-900 text-white font-bold text-sm inline-flex items-center gap-2 transition-colors"
              >
                <Plus className="w-4 h-4" aria-hidden="true" />
                Criar Primeira Meta
              </button>
            )}
          </div>
        ) : (
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
            {visibleGoals.map((gp) => {
              const { goal } = gp;
              const eixoStyle = EIXOS_META[goal.eixo];
              const isBeaten = gp.status === 'Meta Batida';
              const isConfirmingDelete = confirmDeleteId === goal.id;
              const unitLabel =
                goal.unidade === 'atendimentos' ? 'atendimentos' : 'entregas';

              const barColor = isBeaten
                ? 'bg-[#059669]'
                : gp.alertaDesvio
                  ? 'bg-[#EA580C]'
                  : 'bg-[#1E3A8A]';

              return (
                <article
                  key={goal.id}
                  className={`bg-white rounded-2xl p-5 shadow-sm flex flex-col justify-between gap-4 border ${
                    gp.alertaDesvio
                      ? 'border-2 border-amber-400'
                      : isBeaten
                        ? 'border-emerald-300'
                        : 'border-slate-200'
                  }`}
                >
                  <div className="space-y-3.5">
                    {/* Topo do Card: Eixo, Status e Ações do Gestor */}
                    <div className="flex items-start justify-between gap-2">
                      <div className="flex flex-wrap items-center gap-2">
                        <span
                          className={`text-xs font-bold px-2.5 py-1 rounded-full border ${eixoStyle.badgeBg} ${eixoStyle.badgeText} ${eixoStyle.borderColor}`}
                        >
                          {EIXO_DISPLAY_LABEL[goal.eixo]}
                        </span>

                        <span
                          className={`text-xs font-bold px-2.5 py-1 rounded-full inline-flex items-center gap-1 ${
                            isBeaten
                              ? 'bg-emerald-100 text-emerald-900 border border-emerald-300'
                              : 'bg-blue-50 text-[#1E3A8A] border border-blue-200'
                          }`}
                        >
                          {isBeaten ? (
                            <CheckCircle2 className="w-3.5 h-3.5" aria-hidden="true" />
                          ) : (
                            <TrendingUp className="w-3.5 h-3.5" aria-hidden="true" />
                          )}
                          {gp.status}
                        </span>
                      </div>

                      {isGestor && (
                        <div className="flex items-center gap-1 shrink-0">
                          <button
                            type="button"
                            onClick={() => onOpenEditGoal(goal)}
                            className="min-h-[44px] min-w-[44px] rounded-xl hover:bg-slate-100 text-slate-600 hover:text-[#1E3A8A] inline-flex items-center justify-center transition-colors"
                            aria-label={`Editar meta ${goal.titulo}`}
                            title="Editar meta"
                          >
                            <Pencil className="w-4 h-4" />
                          </button>
                          <button
                            type="button"
                            onClick={() =>
                              setConfirmDeleteId((curr) =>
                                curr === goal.id ? null : goal.id
                              )
                            }
                            className="min-h-[44px] min-w-[44px] rounded-xl hover:bg-red-50 text-slate-600 hover:text-red-700 inline-flex items-center justify-center transition-colors"
                            aria-label={`Excluir meta ${goal.titulo}`}
                            title="Excluir meta"
                          >
                            <Trash2 className="w-4 h-4" />
                          </button>
                        </div>
                      )}
                    </div>

                    {/* Confirmação inline de exclusão */}
                    {isGestor && isConfirmingDelete && (
                      <div className="rounded-xl bg-red-50 border border-red-200 p-3 flex flex-wrap items-center justify-between gap-2 text-xs text-red-950">
                        <span className="font-semibold">
                          Confirmar exclusão desta meta?
                        </span>
                        <div className="flex items-center gap-2">
                          <button
                            type="button"
                            onClick={() => setConfirmDeleteId(null)}
                            className="min-h-[36px] px-3 rounded-lg bg-white border border-slate-300 text-slate-700 font-semibold"
                          >
                            Cancelar
                          </button>
                          <button
                            type="button"
                            onClick={() => {
                              onDeleteGoal(goal.id);
                              setConfirmDeleteId(null);
                            }}
                            className="min-h-[36px] px-3 rounded-lg bg-red-600 hover:bg-red-700 text-white font-bold"
                          >
                            Excluir
                          </button>
                        </div>
                      </div>
                    )}

                    {/* Título e Período */}
                    <div>
                      <h3 className="text-base sm:text-lg font-bold text-[#0F172A]">
                        {goal.titulo}
                      </h3>
                      <p className="text-xs text-slate-500 mt-0.5">
                        Vigência: {formatYMDToBR(goal.data_inicio)} até{' '}
                        {formatYMDToBR(goal.data_fim)} • Indicador em {unitLabel}
                      </p>
                    </div>

                    {/* Alerta de Desvio de Meta (>50% prazo e <40% progresso) */}
                    {gp.alertaDesvio && (
                      <div
                        role="alert"
                        className="rounded-xl bg-amber-50 border border-amber-300 px-3.5 py-2.5 flex items-start gap-2.5 text-xs sm:text-sm text-amber-950"
                      >
                        <AlertTriangle
                          className="w-4 h-4 text-[#EA580C] shrink-0 mt-0.5"
                          aria-hidden="true"
                        />
                        <span>
                          <strong>Alerta de Desvio de Meta:</strong>{' '}
                          {Math.round(gp.prazoDecorridoPct)}% do prazo decorrido com{' '}
                          {gp.progressoPercentual}% concluído (abaixo de 40% do valor-alvo).
                        </span>
                      </div>
                    )}

                    {/* Métricas Numéricas do Termômetro: Atual, Meta, Faltante e Percentual */}
                    <div className="grid grid-cols-4 gap-2 rounded-xl bg-slate-50 border border-slate-200 p-3 text-center">
                      <div>
                        <span className="text-[11px] font-semibold uppercase text-slate-500 block">
                          Atual
                        </span>
                        <span className="text-lg sm:text-xl font-bold text-[#0F172A]">
                          {gp.atual}
                        </span>
                      </div>
                      <div>
                        <span className="text-[11px] font-semibold uppercase text-slate-500 block">
                          Meta
                        </span>
                        <span className="text-lg sm:text-xl font-bold text-[#0F172A]">
                          {gp.meta}
                        </span>
                      </div>
                      <div>
                        <span className="text-[11px] font-semibold uppercase text-slate-500 block">
                          Faltante
                        </span>
                        <span className="text-lg sm:text-xl font-bold text-[#0F172A]">
                          {gp.faltante}
                        </span>
                      </div>
                      <div>
                        <span className="text-[11px] font-semibold uppercase text-slate-500 block">
                          Atingido
                        </span>
                        <span
                          className={`text-lg sm:text-xl font-bold ${
                            isBeaten ? 'text-[#059669]' : 'text-[#1E3A8A]'
                          }`}
                        >
                          {gp.progressoPercentual}%
                        </span>
                      </div>
                    </div>

                    {/* Barra de Progresso Visual (limitada em 100%, mantendo valor real visível) */}
                    <div className="space-y-1.5">
                      <div
                        className="w-full h-3 bg-slate-100 rounded-full overflow-hidden"
                        role="progressbar"
                        aria-valuenow={gp.progressoPercentual}
                        aria-valuemin={0}
                        aria-valuemax={100}
                        aria-label={`Progresso de ${goal.titulo}`}
                      >
                        <div
                          className={`h-full rounded-full transition-all duration-300 ${barColor}`}
                          style={{
                            width: `${
                              gp.atual > 0 ? Math.max(gp.progressoBarra, 6) : 0
                            }%`,
                          }}
                        />
                      </div>

                      <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-slate-600">
                        <span>
                          {gp.registrosVinculados}{' '}
                          {gp.registrosVinculados === 1
                            ? 'registro concluído vinculado'
                            : 'registros concluídos vinculados'}
                        </span>

                        {gp.excedente > 0 && (
                          <span className="font-bold text-[#059669]">
                            +{gp.excedente} {unitLabel} acima da meta
                          </span>
                        )}
                      </div>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        )}
      </div>

      {/* BLOCO 3 — Histórico Cronológico de Relatórios */}
      <div className="bg-white border border-slate-200 rounded-2xl p-5 sm:p-6 shadow-sm space-y-4">
        <div className="flex items-start gap-3">
          <div className="w-10 h-10 rounded-xl bg-slate-100 text-[#0F172A] flex items-center justify-center shrink-0">
            <History className="w-5 h-5" aria-hidden="true" />
          </div>
          <div>
            <h2 className="text-lg font-bold text-[#0F172A]">
              Histórico de Relatórios ({sortedHistory.length})
            </h2>
            <p className="text-sm text-slate-600">
              Lista cronológica dos boletins e resumos consolidados gerados pela gestão (100% dados agregados LGPD/ECA).
            </p>
          </div>
        </div>

        {sortedHistory.length === 0 ? (
          <p className="text-sm text-slate-600">
            Nenhum relatório registrado no histórico até o momento.
          </p>
        ) : (
          <ul className="divide-y divide-slate-200 border border-slate-200 rounded-xl overflow-hidden">
            {sortedHistory.map((item) => {
              const channelInfo = CHANNEL_META[item.canal];
              const eixoText =
                item.eixoFiltro === 'todos'
                  ? 'Todos os Eixos'
                  : EIXO_DISPLAY_LABEL[item.eixoFiltro];

              return (
                <li
                  key={item.id}
                  className="p-4 bg-white hover:bg-slate-50/80 transition-colors flex flex-col lg:flex-row lg:items-center justify-between gap-3"
                >
                  <div className="space-y-1">
                    <div className="flex flex-wrap items-center gap-2">
                      <span
                        className={`text-xs font-bold px-2.5 py-0.5 rounded-full ${channelInfo.badgeClass}`}
                      >
                        {channelInfo.label}
                      </span>
                      <span className="text-xs font-medium text-slate-500">
                        Gerado em {formatDateTimeBR(item.geradoEmISO)}
                      </span>
                    </div>
                    <p className="text-sm sm:text-base font-bold text-[#0F172A]">
                      {item.titulo}
                    </p>
                    <p className="text-xs text-slate-600">
                      Período: <strong>{item.periodoLabel}</strong> • Escopo:{' '}
                      <strong>{eixoText}</strong>
                    </p>
                  </div>

                  <div className="flex flex-wrap items-center gap-2 text-xs font-semibold">
                    <span className="px-2.5 py-1.5 rounded-lg bg-slate-100 text-slate-800">
                      {item.resumoNumerico.totalEntregas} entregas
                    </span>
                    <span className="px-2.5 py-1.5 rounded-lg bg-slate-100 text-slate-800">
                      {item.resumoNumerico.totalAtendimentos} atendimentos
                    </span>
                    <span className="px-2.5 py-1.5 rounded-lg bg-emerald-50 text-[#059669] border border-emerald-200">
                      {item.resumoNumerico.taxaNoPrazoPct}% no prazo
                    </span>
                    <span className="px-2.5 py-1.5 rounded-lg bg-blue-50 text-[#1E3A8A] border border-blue-200">
                      {item.resumoNumerico.metasBatidas}/{item.resumoNumerico.totalMetas} metas batidas
                    </span>
                  </div>
                </li>
              );
            })}
          </ul>
        )}
      </div>
    </section>
  );
}
