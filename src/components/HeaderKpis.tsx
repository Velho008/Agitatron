'use client';

import {
  HeartHandshake,
  LayoutDashboard,
  LayoutGrid,
  RotateCcw,
  Share2,
  Shield,
  Target,
  Users,
} from 'lucide-react';
import { UserRole } from '@/types/cuidasimples';

export type ActiveTab = 'painel' | 'oficinas' | 'equipe' | 'metas' | 'compartilhar';

interface TopNavHeaderProps {
  activeTab: ActiveTab;
  userRole: UserRole;
  onSelectTab: (tab: ActiveTab) => void;
  onChangeRole: (role: UserRole) => void;
  criticalAlertsCount: number;
  goalDeviationCount: number;
  onResetDemo: () => void;
}

export default function TopNavHeader({
  activeTab,
  userRole,
  onSelectTab,
  onChangeRole,
  criticalAlertsCount,
  goalDeviationCount,
  onResetDemo,
}: TopNavHeaderProps) {
  const tabs: Array<{
    id: ActiveTab;
    label: string;
    icon: typeof LayoutDashboard;
    badge?: number;
    badgeTone?: 'danger' | 'warning';
  }> = [
    {
      id: 'painel',
      label: 'Painel Geral',
      icon: LayoutDashboard,
    },
    {
      id: 'oficinas',
      label: 'Oficinas & Kanban',
      icon: LayoutGrid,
    },
    {
      id: 'equipe',
      label: 'Equipe & Carga',
      icon: Users,
      badge: criticalAlertsCount > 0 ? criticalAlertsCount : undefined,
      badgeTone: 'danger',
    },
    {
      id: 'metas',
      label: 'Metas & Monitoramento',
      icon: Target,
      badge: goalDeviationCount > 0 ? goalDeviationCount : undefined,
      badgeTone: 'warning',
    },
    {
      id: 'compartilhar',
      label: 'Compartilhar & Relatórios',
      icon: Share2,
    },
  ];

  return (
    <header className="sticky top-0 z-30 bg-white border-b border-slate-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 min-h-[64px] py-2 xl:py-0 flex flex-wrap xl:flex-nowrap items-center justify-between gap-2.5">
        {/* Marca */}
        <button
          type="button"
          onClick={() => onSelectTab('painel')}
          className="flex items-center gap-2.5 shrink-0 text-left min-h-[44px]"
        >
          <div className="w-9 h-9 rounded-xl bg-[#1E3A8A] text-white flex items-center justify-center shrink-0">
            <HeartHandshake className="w-5 h-5 text-amber-300" aria-hidden="true" />
          </div>
          <div className="leading-tight">
            <span className="text-base font-bold text-[#0F172A] block">
              CuidaSimples
            </span>
            <span className="text-xs text-slate-500 block">Quem Ama Cuida</span>
          </div>
        </button>

        {/* 5 Abas Centrais (Grid responsivo no mobile/tablet para zero scroll oculto; linha única no desktop) */}
        <nav
          aria-label="Navegação principal"
          className="order-3 xl:order-2 w-full xl:w-auto grid grid-cols-2 sm:grid-cols-3 xl:flex items-center gap-1.5 pb-1 xl:pb-0"
        >
          {tabs.map((tab, idx) => {
            const Icon = tab.icon;
            const isActive = activeTab === tab.id;
            const spanLastMobile =
              idx === tabs.length - 1 ? 'col-span-2 sm:col-span-1' : '';
            const inactiveBadgeClass =
              tab.badgeTone === 'warning'
                ? 'bg-amber-100 text-amber-900'
                : 'bg-red-100 text-red-800';

            return (
              <button
                key={tab.id}
                type="button"
                onClick={() => onSelectTab(tab.id)}
                aria-current={isActive ? 'page' : undefined}
                className={`${spanLastMobile} min-h-[44px] px-2.5 xl:px-3 rounded-xl text-xs sm:text-sm font-semibold inline-flex items-center justify-center xl:justify-start gap-1.5 whitespace-nowrap transition-colors ${
                  isActive
                    ? 'bg-[#1E3A8A] text-white shadow-sm'
                    : 'text-slate-700 bg-slate-50 xl:bg-transparent hover:bg-slate-100 hover:text-[#0F172A]'
                }`}
              >
                <Icon className="w-4 h-4 shrink-0" aria-hidden="true" />
                <span>{tab.label}</span>
                {tab.badge !== undefined && (
                  <span
                    className={`text-xs font-bold px-2 py-0.5 rounded-full leading-none shrink-0 ${
                      isActive
                        ? 'bg-white text-[#1E3A8A]'
                        : inactiveBadgeClass
                    }`}
                  >
                    {tab.badge}
                  </span>
                )}
              </button>
            );
          })}
        </nav>

        {/* Seletor de Perfil (Gestor / Voluntário) + Botão Resetar Demo */}
        <div className="order-2 xl:order-3 flex items-center gap-2 shrink-0">
          <label className="inline-flex items-center gap-1.5 min-h-[44px] px-2.5 rounded-xl bg-slate-100 border border-slate-200 text-xs font-semibold text-slate-700">
            <Shield className="w-3.5 h-3.5 text-[#1E3A8A] shrink-0" aria-hidden="true" />
            <span className="sr-only">Selecionar perfil de acesso</span>
            <select
              aria-label="Perfil ativo"
              value={userRole}
              onChange={(e) => onChangeRole(e.target.value as UserRole)}
              className="bg-transparent font-bold text-[#0F172A] outline-none cursor-pointer pr-1"
            >
              <option value="gestor">Perfil: Gestor</option>
              <option value="voluntario">Perfil: Voluntário</option>
            </select>
          </label>

          <button
            type="button"
            onClick={onResetDemo}
            className="min-h-[44px] px-3 rounded-xl text-xs sm:text-sm font-medium text-slate-600 hover:text-[#0F172A] hover:bg-slate-100 inline-flex items-center gap-1.5 transition-colors shrink-0"
            title="Restaura os dados sintéticos iniciais"
          >
            <RotateCcw className="w-4 h-4 shrink-0" aria-hidden="true" />
            <span className="hidden sm:inline">Resetar Demo</span>
            <span className="sm:hidden">Resetar</span>
          </button>
        </div>
      </div>
    </header>
  );
}
