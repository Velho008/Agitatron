'use client';

import {
  AlertTriangle,
  CheckCircle2,
  Clock,
  HeartHandshake,
  RotateCcw,
  Share2,
  ShieldCheck,
  Users,
} from 'lucide-react';

interface HeaderKpisProps {
  totalBeneficiaries: number;
  atendimentosHoje: number;
  horasPoupadasIA: number;
  criticalAlertsCount: number;
  completedTasks: number;
  totalTasks: number;
  onResetDemo: () => void;
  onOpenShare: () => void;
}

export default function HeaderKpis({
  totalBeneficiaries,
  atendimentosHoje,
  horasPoupadasIA,
  criticalAlertsCount,
  completedTasks,
  totalTasks,
  onResetDemo,
  onOpenShare,
}: HeaderKpisProps) {
  return (
    <header className="bg-gradient-to-br from-cuida-blue via-[#124978] to-[#0c3152] text-white shadow-md">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-5 sm:py-6">
        {/* Barra superior: Identidade + Selo LGPD + Ações */}
        <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4">
          <div className="flex items-start sm:items-center gap-3.5">
            <div className="w-12 h-12 rounded-2xl bg-white/15 backdrop-blur-sm border border-white/20 flex items-center justify-center shrink-0">
              <HeartHandshake className="w-7 h-7 text-amber-300" aria-hidden="true" />
            </div>
            <div>
              <div className="flex flex-wrap items-center gap-2">
                <h1 className="text-xl sm:text-2xl font-bold tracking-tight">
                  CuidaSimples
                </h1>
                <span className="text-xs font-semibold px-2.5 py-0.5 rounded-full bg-amber-400/20 text-amber-200 border border-amber-300/30">
                  IA Trabalhe Para Nós
                </span>
              </div>
              <p className="text-sm text-sky-100 mt-0.5">
                Programa Quem Ama Cuida • Recife/PE • Equipe Agitatron (PMI-DF 2026)
              </p>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-2.5">
            <span className="inline-flex items-center gap-1.5 text-xs font-semibold px-3 py-1.5 rounded-full bg-emerald-500/20 text-emerald-100 border border-emerald-300/40">
              <ShieldCheck className="w-4 h-4 text-emerald-300 shrink-0" aria-hidden="true" />
              100% Dados Sintéticos • Conformidade LGPD/ECA
            </span>

            <button
              type="button"
              onClick={onResetDemo}
              className="inline-flex items-center gap-1.5 text-sm font-medium px-3.5 py-2 rounded-xl bg-white/10 hover:bg-white/20 text-white border border-white/20 transition-colors"
              title="Restaura os dados sintéticos iniciais para uma nova demonstração"
            >
              <RotateCcw className="w-4 h-4" aria-hidden="true" />
              Resetar Demo
            </button>

            <button
              type="button"
              onClick={onOpenShare}
              className="inline-flex items-center gap-2 text-sm font-bold px-4 py-2.5 rounded-xl bg-cuida-orange hover:bg-orange-600 text-white shadow-sm transition-colors"
            >
              <Share2 className="w-4 h-4" aria-hidden="true" />
              Compartilhar Impacto (1 Clique)
            </button>
          </div>
        </div>

        {/* 4 Cards de KPI */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4 mt-6">
          {/* KPI 1: Beneficiários */}
          <div className="bg-white/10 backdrop-blur-sm border border-white/15 rounded-2xl p-4">
            <div className="flex items-center justify-between">
              <span className="text-xs sm:text-sm font-medium text-sky-100">
                Beneficiários Ativos
              </span>
              <Users className="w-5 h-5 text-sky-200 shrink-0" aria-hidden="true" />
            </div>
            <div className="mt-2 flex items-baseline gap-2 flex-wrap">
              <span className="text-2xl sm:text-3xl font-extrabold">{totalBeneficiaries}</span>
              {atendimentosHoje > 0 && (
                <span className="text-xs font-semibold px-2 py-0.5 rounded-full bg-emerald-400/25 text-emerald-100">
                  +{atendimentosHoje} hoje
                </span>
              )}
            </div>
            <p className="text-xs text-sky-200 mt-1">
              3 eixos • crianças, jovens e famílias
            </p>
          </div>

          {/* KPI 2: Tempo poupado */}
          <div className="bg-white/10 backdrop-blur-sm border border-white/15 rounded-2xl p-4">
            <div className="flex items-center justify-between">
              <span className="text-xs sm:text-sm font-medium text-sky-100">
                Poupadas com IA
              </span>
              <Clock className="w-5 h-5 text-emerald-300 shrink-0" aria-hidden="true" />
            </div>
            <div className="mt-2 flex items-baseline gap-1.5">
              <span className="text-2xl sm:text-3xl font-extrabold">
                ~{horasPoupadasIA.toFixed(1).replace('.', ',')}h/sem
              </span>
            </div>
            <p className="text-xs text-emerald-200 mt-1">
              ~70% menos tempo em relatórios manuais
            </p>
          </div>

          {/* KPI 3: Alertas Críticos */}
          <div
            className={`rounded-2xl p-4 border transition-colors ${
              criticalAlertsCount > 0
                ? 'bg-red-500/25 border-red-300/50'
                : 'bg-emerald-500/25 border-emerald-300/50'
            }`}
          >
            <div className="flex items-center justify-between">
              <span className="text-xs sm:text-sm font-medium text-white">
                Alertas Críticos
              </span>
              <AlertTriangle
                className={`w-5 h-5 shrink-0 ${
                  criticalAlertsCount > 0 ? 'text-amber-300' : 'text-emerald-200'
                }`}
                aria-hidden="true"
              />
            </div>
            <div className="mt-2 flex items-baseline gap-2">
              <span className="text-2xl sm:text-3xl font-extrabold">
                {criticalAlertsCount}
              </span>
              <span className="text-xs font-semibold text-white/90">
                {criticalAlertsCount > 0 ? 'atenção imediata' : 'tudo equilibrado'}
              </span>
            </div>
            <p className="text-xs text-white/85 mt-1">
              {criticalAlertsCount > 0
                ? 'Rebalanceie em 1 clique abaixo'
                : 'Equipe e prazos dentro do saudável'}
            </p>
          </div>

          {/* KPI 4: Entregas Concluídas */}
          <div className="bg-white/10 backdrop-blur-sm border border-white/15 rounded-2xl p-4">
            <div className="flex items-center justify-between">
              <span className="text-xs sm:text-sm font-medium text-sky-100">
                Entregas Concluídas
              </span>
              <CheckCircle2 className="w-5 h-5 text-amber-300 shrink-0" aria-hidden="true" />
            </div>
            <div className="mt-2 flex items-baseline gap-2">
              <span className="text-2xl sm:text-3xl font-extrabold">
                {completedTasks}
                <span className="text-lg font-semibold text-sky-200">/{totalTasks}</span>
              </span>
              <span className="text-xs font-semibold text-amber-200">
                {Math.round((completedTasks / Math.max(totalTasks, 1)) * 100)}%
              </span>
            </div>
            <p className="text-xs text-sky-200 mt-1">
              Atualizado automaticamente no quadro
            </p>
          </div>
        </div>
      </div>
    </header>
  );
}
