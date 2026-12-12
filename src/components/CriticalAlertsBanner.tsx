'use client';

import {
  AlertOctagon,
  CheckCircle2,
  Clock,
  Sparkles,
  UserPlus,
  Users,
} from 'lucide-react';
import { CriticalAlert } from '@/types/cuidasimples';

interface CriticalAlertsBannerProps {
  alerts: CriticalAlert[];
  onResolveAlert: (alert: CriticalAlert) => void;
}

export default function CriticalAlertsBanner({
  alerts,
  onResolveAlert,
}: CriticalAlertsBannerProps) {
  if (alerts.length === 0) {
    return (
      <section
        aria-label="Status dos alertas críticos"
        className="bg-emerald-50 border border-emerald-200 rounded-2xl p-4 sm:p-5 flex flex-col sm:flex-row sm:items-center gap-3 shadow-sm"
      >
        <div className="w-10 h-10 rounded-xl bg-emerald-100 text-emerald-700 flex items-center justify-center shrink-0">
          <CheckCircle2 className="w-6 h-6" aria-hidden="true" />
        </div>
        <div>
          <h2 className="text-base font-bold text-emerald-950">
            Tudo sob controle! Nenhum alerta crítico no momento
          </h2>
          <p className="text-sm text-emerald-800 mt-0.5">
            Todos os voluntários estão dentro do limite saudável (até 12h/semana e 3 tarefas ativas),
            não há tarefas sem responsável e os prazos urgentes foram priorizados.
          </p>
        </div>
      </section>
    );
  }

  return (
    <section
      aria-label="Alertas críticos da IA proativa"
      className="bg-white border-2 border-red-200 rounded-2xl p-4 sm:p-5 shadow-sm"
    >
      <div className="flex flex-wrap items-center justify-between gap-2 mb-4">
        <div className="flex items-center gap-2.5">
          <div className="w-9 h-9 rounded-xl bg-red-100 text-red-700 flex items-center justify-center shrink-0">
            <AlertOctagon className="w-5 h-5" aria-hidden="true" />
          </div>
          <div>
            <h2 className="text-base sm:text-lg font-bold text-slate-900">
              Alertas Críticos — IA Proativa ({alerts.length})
            </h2>
            <p className="text-xs sm:text-sm text-slate-600">
              Gargalos detectados automaticamente. Resolva cada item em 1 clique.
            </p>
          </div>
        </div>
        <span className="text-xs font-semibold px-3 py-1 rounded-full bg-red-50 text-red-800 border border-red-200">
          Teto saudável: 12h/sem • 3 tarefas • SLA &lt; 48h
        </span>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-3.5">
        {alerts.map((alert) => {
          const isOverload = alert.tipo === 'sobrecarga';
          const isDeadline = alert.tipo === 'prazo_critico';

          const badgeStyles = isOverload
            ? 'bg-red-100 text-red-900 border-red-200'
            : isDeadline
              ? 'bg-amber-100 text-amber-950 border-amber-300'
              : 'bg-indigo-100 text-indigo-900 border-indigo-200';

          const badgeLabel = isOverload
            ? 'Sobrecarga de Voluntário'
            : isDeadline
              ? 'Prazo Crítico (< 48h)'
              : 'Sem Responsável';

          const Icon = isOverload ? Users : isDeadline ? Clock : UserPlus;

          return (
            <article
              key={alert.id}
              className="rounded-xl border border-slate-200 bg-slate-50/80 p-4 flex flex-col justify-between gap-3.5"
            >
              <div>
                <div className="flex items-center justify-between gap-2 mb-2">
                  <span
                    className={`inline-flex items-center gap-1.5 text-xs font-bold px-2.5 py-1 rounded-full border ${badgeStyles}`}
                  >
                    <Icon className="w-3.5 h-3.5" aria-hidden="true" />
                    {badgeLabel}
                  </span>
                </div>

                <h3 className="text-sm sm:text-base font-bold text-slate-900">
                  {alert.titulo}
                </h3>
                <p className="text-sm text-slate-700 mt-1 leading-relaxed">
                  {alert.mensagem}
                </p>

                <div className="mt-3 p-2.5 rounded-lg bg-white border border-slate-200 text-xs text-slate-700">
                  <span className="font-semibold text-cuida-blue">Sugestão da IA: </span>
                  {alert.sugestao.descricaoAcao}
                </div>
              </div>

              <button
                type="button"
                onClick={() => onResolveAlert(alert)}
                className="w-full inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-cuida-blue hover:bg-cuida-blueLight text-white font-semibold text-sm shadow-sm transition-colors"
              >
                <Sparkles className="w-4 h-4 text-amber-300 shrink-0" aria-hidden="true" />
                Resolver / Redistribuir com IA
              </button>
            </article>
          );
        })}
      </div>
    </section>
  );
}
