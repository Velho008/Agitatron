'use client';

import { AlertTriangle, Sparkles, UserCheck, X } from 'lucide-react';
import { VolunteerAssignmentRisk } from '@/lib/aiEngine';

interface OverloadWarningModalProps {
  isOpen: boolean;
  taskTitle: string;
  risk: VolunteerAssignmentRisk | null;
  onConfirmSame: () => void;
  onUseSuggested: (volunteerId: string) => void;
  onCancel: () => void;
}

export default function OverloadWarningModal({
  isOpen,
  taskTitle,
  risk,
  onConfirmSame,
  onUseSuggested,
  onCancel,
}: OverloadWarningModalProps) {
  if (!isOpen || !risk) return null;

  const isOver = risk.nivel === 'sobrecarregado';

  return (
    <div
      className="fixed inset-0 z-[60] bg-slate-900/60 backdrop-blur-sm flex items-center justify-center p-4"
      role="alertdialog"
      aria-modal="true"
      aria-labelledby="overload-warning-title"
    >
      <div className="bg-white rounded-2xl border-2 border-red-300 shadow-2xl w-full max-w-lg overflow-hidden">
        {/* Cabeçalho de Alerta */}
        <div
          className={`px-5 py-4 flex items-center justify-between gap-3 ${
            isOver ? 'bg-red-600 text-white' : 'bg-amber-500 text-slate-950'
          }`}
        >
          <div className="flex items-center gap-2.5">
            <AlertTriangle className="w-6 h-6 shrink-0" aria-hidden="true" />
            <h2 id="overload-warning-title" className="text-base sm:text-lg font-bold">
              {isOver
                ? 'Aviso de Sobrecarga de Voluntário'
                : 'Aviso: Voluntário Quase Sobrecarregado'}
            </h2>
          </div>

          <button
            type="button"
            onClick={onCancel}
            className="min-h-[40px] min-w-[40px] rounded-xl bg-black/10 hover:bg-black/20 flex items-center justify-center transition-colors"
            aria-label="Fechar aviso"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Corpo */}
        <div className="p-5 space-y-4">
          <div className="space-y-1.5">
            <p className="text-xs font-bold uppercase tracking-wide text-slate-500">
              Tarefa: {taskTitle}
            </p>
            <p className="text-sm sm:text-base text-[#0F172A] leading-relaxed font-medium">
              {risk.motivo}
            </p>
          </div>

          {/* Comparativo visual antes -> depois */}
          <div className="grid grid-cols-2 gap-3 rounded-xl bg-slate-50 border border-slate-200 p-3.5 text-sm">
            <div>
              <span className="text-xs text-slate-500 block">Carga atual</span>
              <strong className="text-base text-[#0F172A]">
                {risk.volunteer.horasSemanais}h / {risk.volunteer.limiteHoras}h
              </strong>
              <span className="text-xs text-slate-600 block">
                {risk.volunteer.tarefasAtivas}/{risk.volunteer.limiteTarefas} tarefas ativas
              </span>
            </div>
            <div>
              <span className="text-xs text-slate-500 block">Como ficará</span>
              <strong
                className={`text-base ${
                  isOver ? 'text-red-700' : 'text-amber-700'
                }`}
              >
                {risk.horasDepois}h / {risk.volunteer.limiteHoras}h
              </strong>
              <span
                className={`text-xs block font-semibold ${
                  risk.tarefasDepois > risk.volunteer.limiteTarefas
                    ? 'text-red-700'
                    : 'text-slate-600'
                }`}
              >
                {risk.tarefasDepois}/{risk.volunteer.limiteTarefas} tarefas ativas
              </span>
            </div>
          </div>

          {/* Sugestão de alternativa saudável */}
          {risk.suggestedVolunteer && (
            <div className="rounded-xl bg-emerald-50 border border-emerald-200 p-3.5 space-y-2.5">
              <div className="flex items-start gap-2 text-sm text-emerald-950">
                <Sparkles
                  className="w-4 h-4 text-[#059669] shrink-0 mt-0.5"
                  aria-hidden="true"
                />
                <span>
                  Sugestão saudável: <strong>{risk.suggestedVolunteer.nome}</strong> está
                  com <strong>{risk.suggestedVolunteer.horasSemanais}h/sem</strong> e{' '}
                  <strong>{risk.suggestedVolunteer.tarefasAtivas} tarefa(s)</strong>.
                </span>
              </div>
              <button
                type="button"
                onClick={() => onUseSuggested(risk.suggestedVolunteer!.id)}
                className="w-full min-h-[44px] px-4 rounded-xl bg-[#059669] hover:bg-emerald-700 text-white font-bold text-sm inline-flex items-center justify-center gap-2 transition-colors"
              >
                <UserCheck className="w-4 h-4 shrink-0" aria-hidden="true" />
                Atribuir para {risk.suggestedVolunteer.nome}
              </button>
            </div>
          )}

          {/* Ações */}
          <div className="flex flex-col-reverse sm:flex-row justify-end gap-2.5 pt-1">
            <button
              type="button"
              onClick={onCancel}
              className="min-h-[44px] px-4 rounded-xl border border-slate-300 bg-white hover:bg-slate-100 text-slate-700 font-semibold text-sm transition-colors"
            >
              Escolher outro
            </button>
            <button
              type="button"
              onClick={onConfirmSame}
              className={`min-h-[44px] px-5 rounded-xl font-bold text-sm text-white transition-colors ${
                isOver
                  ? 'bg-red-600 hover:bg-red-700'
                  : 'bg-[#EA580C] hover:bg-orange-700'
              }`}
            >
              Atribuir mesmo assim
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
