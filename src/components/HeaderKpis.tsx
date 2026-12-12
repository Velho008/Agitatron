'use client';

import {
  HeartHandshake,
  LayoutDashboard,
  LayoutGrid,
  RotateCcw,
  Share2,
  Users,
} from 'lucide-react';

export type ActiveTab = 'painel' | 'oficinas' | 'equipe' | 'compartilhar';

interface TopNavHeaderProps {
  activeTab: ActiveTab;
  onSelectTab: (tab: ActiveTab) => void;
  criticalAlertsCount: number;
  onResetDemo: () => void;
}

export default function TopNavHeader({
  activeTab,
  onSelectTab,
  criticalAlertsCount,
  onResetDemo,
}: TopNavHeaderProps) {
  const tabs: Array<{
    id: ActiveTab;
    label: string;
    icon: typeof LayoutDashboard;
    badge?: number;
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
    },
    {
      id: 'compartilhar',
      label: 'Compartilhar & Relatórios',
      icon: Share2,
    },
  ];

  return (
    <header className="sticky top-0 z-30 bg-white border-b border-slate-200">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 min-h-[64px] py-2 lg:py-0 flex flex-wrap lg:flex-nowrap items-center justify-between gap-3">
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

        {/* 4 Abas Centrais (Grid 2x2 no mobile 390px para zero scroll oculto; linha única no desktop) */}
        <nav
          aria-label="Navegação principal"
          className="order-3 lg:order-2 w-full lg:w-auto grid grid-cols-2 lg:flex items-center gap-1.5 pb-1 lg:pb-0"
        >
          {tabs.map((tab) => {
            const Icon = tab.icon;
            const isActive = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                onClick={() => onSelectTab(tab.id)}
                aria-current={isActive ? 'page' : undefined}
                className={`min-h-[44px] px-2.5 sm:px-3.5 rounded-xl text-xs sm:text-sm font-semibold inline-flex items-center justify-center lg:justify-start gap-1.5 sm:gap-2 transition-colors ${
                  isActive
                    ? 'bg-[#1E3A8A] text-white shadow-sm'
                    : 'text-slate-700 bg-slate-50 lg:bg-transparent hover:bg-slate-100 hover:text-[#0F172A]'
                }`}
              >
                <Icon className="w-4 h-4 shrink-0" aria-hidden="true" />
                <span>{tab.label}</span>
                {tab.badge !== undefined && (
                  <span
                    className={`text-xs font-bold px-2 py-0.5 rounded-full leading-none shrink-0 ${
                      isActive
                        ? 'bg-white text-[#1E3A8A]'
                        : 'bg-red-100 text-red-800'
                    }`}
                  >
                    {tab.badge}
                  </span>
                )}
              </button>
            );
          })}
        </nav>

        {/* Botão discreto Resetar Demo */}
        <button
          type="button"
          onClick={onResetDemo}
          className="order-2 lg:order-3 min-h-[44px] px-3 rounded-xl text-xs sm:text-sm font-medium text-slate-600 hover:text-[#0F172A] hover:bg-slate-100 inline-flex items-center gap-1.5 transition-colors shrink-0"
          title="Restaura os dados sintéticos iniciais"
        >
          <RotateCcw className="w-4 h-4 shrink-0" aria-hidden="true" />
          <span>Resetar Demo</span>
        </button>
      </div>
    </header>
  );
}
