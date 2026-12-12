'use client';

import { AlertTriangle, Clock, Sparkles, UserPlus, Users } from 'lucide-react';
import { CriticalAlert } from '@/types/cuidasimples';

interface CriticalAlertsBannerProps {
  alerts: CriticalAlert[];
  onResolveAlert: (alert: CriticalAlert) => void;
}

export default function CriticalAlertsBanner({
  alerts,
  onResolveAlert,
}: CriticalAlertsBannerProps) {
  // Exibir somente se existirem alertas ativos
  if (alerts.length === 0) {
    return null;
  }

  return (
    <section
      aria-label="Alertas críticos da equipe"
      className="bg-white border border-red-200 rounded-2xl p-5 sm:p-6 shadow-sm space-y-4"
    >
      <div className="flex items-center gap-2.5">
        <div className="w-9 h-9 rounded-xl bg-red-100 text-red-700 flex items-center justify-center shrink-0">
          <AlertTriangle className="w-5 h-5" aria-hidden="true" />
        </div>
        <div>
          <h2 className="text-lg font-bold text-[#0F172A]">
            Alertas Críticos ({alerts.length})
          </h2>
          <p className="text-sm text-slate-600">
            Pontos de atenção que podem causar desgaste ou atraso. Resolva com 1 clique.
          </p>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {alerts.map((alert) => {
          const isOverload = alert.tipo === 'sobrecarga';
          const isDeadline = alert.tipo === 'prazo_critico';
          const Icon = isOverload ? Users : isDeadline ? Clock : UserPlus;

          const badgeLabel = isOverload
            ? 'Sobrecarga'
            : isDeadline
              ? 'Prazo urgente'
              : 'Sem responsável';

          return (
            <article
              key={alert.id}
              className="rounded-xl border border-slate-200 bg-slate-50 p-4 flex flex-col justify-between gap-4"
            >
              <div className="space-y-2">
                <span className="inline-flex items-center gap-1.5 text-xs font-bold px-2.5 py-1 rounded-full bg-red-100 text-red-800">
                  <Icon className="w-3.5 h-3.5" aria-hidden="true" />
                  {badgeLabel}
                </span>

                <h3 className="text-base font-bold text-[#0F172A] leading-snug">
                  {alert.titulo}
                </h3>
                <p className="text-sm text-slate-700 leading-relaxed">
                  {alert.sugestao.descricaoAcao}
                </p>
              </div>

              <button
                type="button"
                onClick={() => onResolveAlert(alert)}
                className="w-full min-h-[44px] px-4 rounded-xl bg-[#EA580C] hover:bg-orange-700 text-white font-semibold text-sm inline-flex items-center justify-center gap-2 transition-colors"
              >
                <Sparkles className="w-4 h-4 shrink-0" aria-hidden="true" />
                Resolver em 1 Clique
              </button>
            </article>
          );
        })}
      </div>
    </section>
  );
}
