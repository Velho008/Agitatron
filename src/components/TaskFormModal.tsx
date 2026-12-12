'use client';

import { useEffect, useState } from 'react';
import { X } from 'lucide-react';
import { EIXO_LIST } from '@/data/syntheticData';
import { getRemainingHours } from '@/lib/aiEngine';
import {
  Eixo,
  Task,
  TaskPriority,
  TaskStatus,
  VolunteerWithLoad,
} from '@/types/cuidasimples';

export interface TaskFormData {
  titulo: string;
  eixo: Eixo;
  prioridade: TaskPriority;
  responsavelId: string | null;
  prazoPresetHoras: number;
  horasEstimadas: number;
  beneficiariosImpactados: number;
  status: TaskStatus;
}

interface TaskFormModalProps {
  isOpen: boolean;
  editingTask: Task | null;
  volunteers: VolunteerWithLoad[];
  onClose: () => void;
  onSave: (data: TaskFormData, editingTaskId?: string) => void;
}

const DEADLINE_OPTIONS = [
  { label: 'Já vencido (-24h)', hours: -24 },
  { label: 'Hoje', hours: 10 },
  { label: 'Amanhã', hours: 24 },
  { label: '2 dias', hours: 48 },
  { label: '4 dias', hours: 96 },
  { label: '7 dias', hours: 168 },
];

function inferDeadlinePreset(task: Task | null): number {
  if (!task) return 48;
  const rem = getRemainingHours(task.prazoISO);
  if (rem < 0) return -24;
  if (rem <= 14) return 10;
  if (rem <= 36) return 24;
  if (rem <= 60) return 48;
  if (rem <= 120) return 96;
  return 168;
}

export default function TaskFormModal({
  isOpen,
  editingTask,
  volunteers,
  onClose,
  onSave,
}: TaskFormModalProps) {
  const [titulo, setTitulo] = useState('');
  const [eixo, setEixo] = useState<Eixo>('educacao_infantil');
  const [prioridade, setPrioridade] = useState<TaskPriority>('Média');
  const [responsavelId, setResponsavelId] = useState<string>('');
  const [prazoPresetHoras, setPrazoPresetHoras] = useState<number>(48);
  const [horasEstimadas, setHorasEstimadas] = useState<number>(2);
  const [beneficiariosImpactados, setBeneficiariosImpactados] = useState<number>(0);
  const [status, setStatus] = useState<TaskStatus>('a_fazer');

  useEffect(() => {
    if (!isOpen) return;
    if (editingTask) {
      setTitulo(editingTask.titulo);
      setEixo(editingTask.eixo);
      setPrioridade(editingTask.prioridade ?? 'Média');
      setResponsavelId(editingTask.responsavelId ?? '');
      setPrazoPresetHoras(inferDeadlinePreset(editingTask));
      setHorasEstimadas(editingTask.horasEstimadas);
      setBeneficiariosImpactados(editingTask.beneficiariosImpactados);
      setStatus(editingTask.status);
    } else {
      setTitulo('');
      setEixo('educacao_infantil');
      setPrioridade('Alta');
      setResponsavelId('');
      setPrazoPresetHoras(48);
      setHorasEstimadas(2);
      setBeneficiariosImpactados(0);
      setStatus('a_fazer');
    }
  }, [isOpen, editingTask]);

  if (!isOpen) return null;

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    const cleaned = titulo.trim();
    if (!cleaned) return;
    onSave(
      {
        titulo: cleaned,
        eixo,
        prioridade,
        responsavelId: responsavelId || null,
        prazoPresetHoras,
        horasEstimadas,
        beneficiariosImpactados: Math.max(0, beneficiariosImpactados),
        status,
      },
      editingTask?.id
    );
    onClose();
  }

  return (
    <div
      className="fixed inset-0 z-50 bg-slate-900/50 backdrop-blur-sm flex items-center justify-center p-4 overflow-y-auto"
      role="dialog"
      aria-modal="true"
      aria-labelledby="task-modal-title"
    >
      <div className="bg-white rounded-2xl border border-slate-200 shadow-xl w-full max-w-xl overflow-hidden">
        <div className="px-5 py-4 border-b border-slate-200 flex items-center justify-between">
          <h2 id="task-modal-title" className="text-lg font-bold text-[#0F172A]">
            {editingTask ? 'Editar Tarefa' : 'Nova Tarefa Manual'}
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

        <form onSubmit={handleSubmit} className="p-5 space-y-4">
          {/* Título */}
          <div>
            <label
              htmlFor="task-title-input"
              className="block text-sm font-semibold text-[#0F172A] mb-1"
            >
              Título da tarefa ou oficina
            </label>
            <input
              id="task-title-input"
              type="text"
              required
              value={titulo}
              onChange={(e) => setTitulo(e.target.value)}
              placeholder="Ex.: Compra de materiais para Turma CECRE"
              className="w-full min-h-[44px] px-3.5 rounded-xl border border-slate-300 focus:border-[#1E3A8A] focus:ring-2 focus:ring-blue-100 outline-none text-sm sm:text-base text-[#0F172A]"
            />
          </div>

          {/* Eixo e Prioridade */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label
                htmlFor="task-eixo-select"
                className="block text-sm font-semibold text-[#0F172A] mb-1"
              >
                Eixo de atuação
              </label>
              <select
                id="task-eixo-select"
                value={eixo}
                onChange={(e) => setEixo(e.target.value as Eixo)}
                className="w-full min-h-[44px] px-3 rounded-xl border border-slate-300 bg-white text-sm text-[#0F172A] outline-none focus:border-[#1E3A8A]"
              >
                {EIXO_LIST.map((item) => (
                  <option key={item.id} value={item.id}>
                    {item.label}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label
                htmlFor="task-priority-select"
                className="block text-sm font-semibold text-[#0F172A] mb-1"
              >
                Prioridade
              </label>
              <select
                id="task-priority-select"
                value={prioridade}
                onChange={(e) => setPrioridade(e.target.value as TaskPriority)}
                className="w-full min-h-[44px] px-3 rounded-xl border border-slate-300 bg-white text-sm text-[#0F172A] outline-none focus:border-[#1E3A8A]"
              >
                <option value="Alta">Alta (Urgente)</option>
                <option value="Média">Média</option>
                <option value="Baixa">Baixa</option>
              </select>
            </div>
          </div>

          {/* Responsável e Status */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label
                htmlFor="task-volunteer-select"
                className="block text-sm font-semibold text-[#0F172A] mb-1"
              >
                Responsável
              </label>
              <select
                id="task-volunteer-select"
                value={responsavelId}
                onChange={(e) => setResponsavelId(e.target.value)}
                className="w-full min-h-[44px] px-3 rounded-xl border border-slate-300 bg-white text-sm text-[#0F172A] outline-none focus:border-[#1E3A8A]"
              >
                <option value="">Sem responsável</option>
                {volunteers.map((v) => {
                  const statusText =
                    v.statusCarga === 'sobrecarregado'
                      ? 'Sobrecarregado'
                      : v.statusCarga === 'atencao'
                        ? 'Quase no limite'
                        : 'Disponível';
                  return (
                    <option key={v.id} value={v.id}>
                      {v.nome} ({v.horasSemanais}h/{v.limiteHoras}h — {statusText})
                    </option>
                  );
                })}
              </select>
            </div>

            <div>
              <label
                htmlFor="task-status-select"
                className="block text-sm font-semibold text-[#0F172A] mb-1"
              >
                Etapa atual
              </label>
              <select
                id="task-status-select"
                value={status}
                onChange={(e) => setStatus(e.target.value as TaskStatus)}
                className="w-full min-h-[44px] px-3 rounded-xl border border-slate-300 bg-white text-sm text-[#0F172A] outline-none focus:border-[#1E3A8A]"
              >
                <option value="a_fazer">A Fazer</option>
                <option value="em_andamento">Em Andamento</option>
                <option value="concluido">Concluído</option>
              </select>
            </div>
          </div>

          {/* Prazo, Carga Horária e Pessoas Atendidas */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <div>
              <label
                htmlFor="task-deadline-select"
                className="block text-sm font-semibold text-[#0F172A] mb-1"
              >
                Prazo
              </label>
              <select
                id="task-deadline-select"
                value={prazoPresetHoras}
                onChange={(e) => setPrazoPresetHoras(Number(e.target.value))}
                className="w-full min-h-[44px] px-3 rounded-xl border border-slate-300 bg-white text-sm text-[#0F172A] outline-none focus:border-[#1E3A8A]"
              >
                {DEADLINE_OPTIONS.map((opt) => (
                  <option key={opt.hours} value={opt.hours}>
                    {opt.label}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label
                htmlFor="task-hours-select"
                className="block text-sm font-semibold text-[#0F172A] mb-1"
              >
                Carga semanal
              </label>
              <select
                id="task-hours-select"
                value={horasEstimadas}
                onChange={(e) => setHorasEstimadas(Number(e.target.value))}
                className="w-full min-h-[44px] px-3 rounded-xl border border-slate-300 bg-white text-sm text-[#0F172A] outline-none focus:border-[#1E3A8A]"
              >
                {[1, 2, 3, 4, 5, 6, 7, 8].map((h) => (
                  <option key={h} value={h}>
                    {h}h por semana
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label
                htmlFor="task-people-input"
                className="block text-sm font-semibold text-[#0F172A] mb-1"
              >
                Pessoas atendidas
              </label>
              <input
                id="task-people-input"
                type="number"
                min={0}
                max={500}
                value={beneficiariosImpactados}
                onChange={(e) => setBeneficiariosImpactados(Number(e.target.value) || 0)}
                className="w-full min-h-[44px] px-3 rounded-xl border border-slate-300 text-sm text-[#0F172A] outline-none focus:border-[#1E3A8A]"
              />
            </div>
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
              {editingTask ? 'Salvar Alterações' : 'Criar Tarefa'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
