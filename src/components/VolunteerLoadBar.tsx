'use client';

import { Users } from 'lucide-react';
import { VolunteerWithLoad } from '@/types/cuidasimples';

interface VolunteerLoadBarProps {
  volunteers: VolunteerWithLoad[];
}

export default function VolunteerLoadBar({ volunteers }: VolunteerLoadBarProps) {
  return (
    <section
      aria-label="Carga semanal dos voluntários e educadores"
      className="bg-white border border-slate-200 rounded-2xl p-4 sm:p-5 shadow-sm"
    >
      <div className="flex flex-wrap items-center justify-between gap-2 mb-4">
        <div className="flex items-center gap-2.5">
          <div className="w-9 h-9 rounded-xl bg-sky-100 text-cuida-blue flex items-center justify-center shrink-0">
            <Users className="w-5 h-5" aria-hidden="true" />
          </div>
          <div>
            <h2 className="text-base sm:text-lg font-bold text-slate-900">
              Cuidado com a Equipe — Carga Semanal dos Voluntários
            </h2>
            <p className="text-xs sm:text-sm text-slate-600">
              Monitoramento preventivo (teto saudável: até 12h/semana e 3 tarefas ativas).
            </p>
          </div>
        </div>

        <div className="flex items-center gap-3 text-xs font-medium text-slate-600">
          <span className="inline-flex items-center gap-1.5">
            <span className="w-2.5 h-2.5 rounded-full bg-emerald-500" /> Saudável
          </span>
          <span className="inline-flex items-center gap-1.5">
            <span className="w-2.5 h-2.5 rounded-full bg-amber-500" /> Atenção
          </span>
          <span className="inline-flex items-center gap-1.5">
            <span className="w-2.5 h-2.5 rounded-full bg-red-500" /> Sobrecarga
          </span>
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-3">
        {volunteers.map((vol) => {
          const pct = Math.min(100, Math.round((vol.horasSemanais / vol.limiteHoras) * 100));
          const isOver = vol.statusCarga === 'sobrecarregado';
          const isWarn = vol.statusCarga === 'atencao';

          const barColor = isOver
            ? 'bg-red-500'
            : isWarn
              ? 'bg-amber-500'
              : 'bg-emerald-500';

          const cardBorder = isOver
            ? 'border-red-300 bg-red-50/60'
            : isWarn
              ? 'border-amber-200 bg-amber-50/40'
              : 'border-slate-200 bg-slate-50/60';

          const statusPill = isOver
            ? 'bg-red-100 text-red-900'
            : isWarn
              ? 'bg-amber-100 text-amber-900'
              : 'bg-emerald-100 text-emerald-900';

          const statusText = isOver
            ? 'Sobrecarga'
            : isWarn
              ? 'No limite'
              : 'Saudável';

          return (
            <div
              key={vol.id}
              className={`rounded-xl border p-3.5 transition-all ${cardBorder}`}
            >
              <div className="flex items-center gap-2.5">
                <div
                  className={`w-9 h-9 rounded-full ${vol.corAvatar} text-white text-xs font-bold flex items-center justify-center shrink-0`}
                >
                  {vol.avatarIniciais}
                </div>
                <div className="min-w-0">
                  <p className="text-sm font-bold text-slate-900 truncate" title={vol.nome}>
                    {vol.nome}
                  </p>
                  <p className="text-xs text-slate-500 truncate">{vol.papel}</p>
                </div>
              </div>

              <div className="mt-3 flex items-center justify-between text-xs">
                <span className="font-bold text-slate-800">
                  {vol.horasSemanais}h / {vol.limiteHoras}h
                </span>
                <span className={`font-semibold px-2 py-0.5 rounded-full ${statusPill}`}>
                  {statusText}
                </span>
              </div>

              <div className="w-full h-2.5 bg-slate-200 rounded-full overflow-hidden mt-1.5">
                <div
                  className={`h-full rounded-full transition-all duration-300 ${barColor}`}
                  style={{ width: `${Math.max(pct, vol.horasSemanais > 0 ? 8 : 0)}%` }}
                />
              </div>

              <p className="text-xs text-slate-600 mt-1.5">
                <strong className={isOver ? 'text-red-700' : 'text-slate-800'}>
                  {vol.tarefasAtivas}/{vol.limiteTarefas}
                </strong>{' '}
                tarefas ativas
              </p>
            </div>
          );
        })}
      </div>
    </section>
  );
}
