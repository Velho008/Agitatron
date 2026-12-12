'use client';

import { useEffect, useState } from 'react';
import { AlertCircle, ShieldCheck, X } from 'lucide-react';
import { toLocalYMD } from '@/lib/goalsEngine';
import { Eixo, Goal, GoalInput, GoalMetricUnit } from '@/types/cuidasimples';

interface GoalFormModalProps {
  isOpen: boolean;
  editingGoal: Goal | null;
  onClose: () => void;
  onSave: (input: GoalInput, editingGoalId?: string) => { ok: boolean; error?: string };
}

const EIXO_OPTIONS: Array<{ id: Eixo; label: string }> = [
  { id: 'educacao_infantil', label: 'Educação Infantil' },
  { id: 'cultura_esporte', label: 'Cultura e Esporte' },
  { id: 'autonomia_renda', label: 'Autonomia e Renda' },
];

function defaultEndDateYMD(): string {
  return toLocalYMD(Date.now() + 14 * 24 * 60 * 60 * 1000);
}

export default function GoalFormModal({
  isOpen,
  editingGoal,
  onClose,
  onSave,
}: GoalFormModalProps) {
  const [titulo, setTitulo] = useState('');
  const [eixo, setEixo] = useState<Eixo>('educacao_infantil');
  const [valorAlvoText, setValorAlvoText] = useState('5');
  const [unidade, setUnidade] = useState<GoalMetricUnit>('entregas');
  const [dataInicio, setDataInicio] = useState(() => toLocalYMD());
  const [dataFim, setDataFim] = useState(() => defaultEndDateYMD());
  const [errorMessage, setErrorMessage] = useState<string | null>(null);

  useEffect(() => {
    if (!isOpen) return;
    setErrorMessage(null);
    if (editingGoal) {
      setTitulo(editingGoal.titulo);
      setEixo(editingGoal.eixo);
      setValorAlvoText(String(editingGoal.valor_alvo));
      setUnidade(editingGoal.unidade);
      setDataInicio(editingGoal.data_inicio);
      setDataFim(editingGoal.data_fim);
    } else {
      setTitulo('');
      setEixo('educacao_infantil');
      setValorAlvoText('5');
      setUnidade('entregas');
      setDataInicio(toLocalYMD());
      setDataFim(defaultEndDateYMD());
    }
  }, [isOpen, editingGoal]);

  if (!isOpen) return null;

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setErrorMessage(null);

    const parsedTarget =
      valorAlvoText.trim() === '' ? Number.NaN : Number(valorAlvoText);

    const result = onSave(
      {
        titulo,
        eixo,
        valor_alvo: parsedTarget,
        data_inicio: dataInicio,
        data_fim: dataFim,
        unidade,
      },
      editingGoal?.id
    );

    if (!result.ok) {
      setErrorMessage(result.error ?? 'Não foi possível salvar a meta. Verifique os campos.');
      return;
    }

    onClose();
  }

  return (
    <div
      className="fixed inset-0 z-50 bg-slate-900/50 backdrop-blur-sm flex items-center justify-center p-4 overflow-y-auto"
      role="dialog"
      aria-modal="true"
      aria-labelledby="goal-modal-title"
    >
      <div className="bg-white rounded-2xl border border-slate-200 shadow-xl w-full max-w-xl overflow-hidden">
        <div className="px-5 py-4 border-b border-slate-200 flex items-center justify-between">
          <h2 id="goal-modal-title" className="text-lg font-bold text-[#0F172A]">
            {editingGoal ? 'Editar Meta do Eixo' : 'Nova Meta Numérica'}
          </h2>
          <button
            type="button"
            onClick={onClose}
            className="min-h-[44px] min-w-[44px] rounded-xl hover:bg-slate-100 flex items-center justify-center text-slate-600"
            aria-label="Fechar janela"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <form onSubmit={handleSubmit} noValidate className="p-5 space-y-4">
          {errorMessage && (
            <div
              role="alert"
              className="rounded-xl bg-red-50 border border-red-200 px-4 py-3 flex items-start gap-2.5 text-sm text-red-900"
            >
              <AlertCircle className="w-5 h-5 text-red-600 shrink-0 mt-0.5" aria-hidden="true" />
              <span className="font-medium">{errorMessage}</span>
            </div>
          )}

          {/* Título */}
          <div>
            <label
              htmlFor="goal-title-input"
              className="block text-sm font-semibold text-[#0F172A] mb-1"
            >
              Título da meta
            </label>
            <input
              id="goal-title-input"
              type="text"
              value={titulo}
              onChange={(e) => setTitulo(e.target.value)}
              placeholder="Ex.: Oficinas concluídas de Educação Infantil no ciclo"
              className="w-full min-h-[44px] px-3.5 rounded-xl border border-slate-300 focus:border-[#1E3A8A] focus:ring-2 focus:ring-blue-100 outline-none text-sm sm:text-base text-[#0F172A]"
            />
          </div>

          {/* Eixo e Unidade */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label
                htmlFor="goal-eixo-select"
                className="block text-sm font-semibold text-[#0F172A] mb-1"
              >
                Eixo de atuação
              </label>
              <select
                id="goal-eixo-select"
                value={eixo}
                onChange={(e) => setEixo(e.target.value as Eixo)}
                className="w-full min-h-[44px] px-3 rounded-xl border border-slate-300 bg-white text-sm text-[#0F172A] outline-none focus:border-[#1E3A8A]"
              >
                {EIXO_OPTIONS.map((opt) => (
                  <option key={opt.id} value={opt.id}>
                    {opt.label}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label
                htmlFor="goal-unit-select"
                className="block text-sm font-semibold text-[#0F172A] mb-1"
              >
                Indicador vinculado
              </label>
              <select
                id="goal-unit-select"
                value={unidade}
                onChange={(e) => setUnidade(e.target.value as GoalMetricUnit)}
                className="w-full min-h-[44px] px-3 rounded-xl border border-slate-300 bg-white text-sm text-[#0F172A] outline-none focus:border-[#1E3A8A]"
              >
                <option value="entregas">Entregas / Oficinas concluídas</option>
                <option value="atendimentos">Atendimentos concluídos</option>
              </select>
            </div>
          </div>

          {/* Valor-alvo e Período */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <div>
              <label
                htmlFor="goal-target-input"
                className="block text-sm font-semibold text-[#0F172A] mb-1"
              >
                Valor-alvo (mín. 1)
              </label>
              <input
                id="goal-target-input"
                type="number"
                min={1}
                step={1}
                value={valorAlvoText}
                onChange={(e) => setValorAlvoText(e.target.value)}
                className="w-full min-h-[44px] px-3 rounded-xl border border-slate-300 text-sm text-[#0F172A] outline-none focus:border-[#1E3A8A]"
              />
            </div>

            <div>
              <label
                htmlFor="goal-start-input"
                className="block text-sm font-semibold text-[#0F172A] mb-1"
              >
                Data de início
              </label>
              <input
                id="goal-start-input"
                type="date"
                value={dataInicio}
                onChange={(e) => setDataInicio(e.target.value)}
                className="w-full min-h-[44px] px-3 rounded-xl border border-slate-300 text-sm text-[#0F172A] outline-none focus:border-[#1E3A8A]"
              />
            </div>

            <div>
              <label
                htmlFor="goal-end-input"
                className="block text-sm font-semibold text-[#0F172A] mb-1"
              >
                Data de fim
              </label>
              <input
                id="goal-end-input"
                type="date"
                value={dataFim}
                onChange={(e) => setDataFim(e.target.value)}
                className="w-full min-h-[44px] px-3 rounded-xl border border-slate-300 text-sm text-[#0F172A] outline-none focus:border-[#1E3A8A]"
              />
            </div>
          </div>

          <div className="flex items-center gap-2 text-xs text-slate-600 bg-slate-50 border border-slate-200 rounded-xl px-3.5 py-2.5">
            <ShieldCheck className="w-4 h-4 text-[#059669] shrink-0" aria-hidden="true" />
            <span>
              Indicadores agregados por eixo, sem identificação nominal de crianças ou famílias (LGPD/ECA).
            </span>
          </div>

          <div className="pt-2 flex flex-col-reverse sm:flex-row justify-end gap-2.5">
            <button
              type="button"
              onClick={onClose}
              className="min-h-[44px] px-5 rounded-xl border border-slate-300 bg-white hover:bg-slate-100 text-slate-700 font-semibold text-sm transition-colors"
            >
              Cancelar
            </button>
            <button
              type="submit"
              className="min-h-[44px] px-6 rounded-xl bg-[#1E3A8A] hover:bg-blue-900 text-white font-bold text-sm transition-colors"
            >
              {editingGoal ? 'Salvar Alterações' : 'Criar Meta'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
