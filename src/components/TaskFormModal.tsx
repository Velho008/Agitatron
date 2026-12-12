'use client';

import { useEffect, useState } from 'react';
import {
  CalendarClock,
  ClipboardList,
  Clock,
  Flame,
  Layers,
  UserCheck,
  Users,
  X,
} from 'lucide-react';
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

const PRIORITY_OPTIONS: Array<{
  id: TaskPriority;
  label: string;
  activeClass: string;
}> = [
  {
    id: 'Alta',
    label: 'Alta',
    activeClass: 'bg-red-600 text-white border-red-600 shadow-sm',
  },
  {
    id: 'Média',
    label: 'Média',
    activeClass: 'bg-amber-500 text-slate-950 border-amber-500 shadow-sm',
  },
  {
    id: 'Baixa',
    label: 'Baixa',
    activeClass: 'bg-slate-700 text-white border-slate-700 shadow-sm',
  },
];

const STATUS_OPTIONS: Array<{
  id: TaskStatus;
  label: string;
  activeClass: string;
}> = [
  {
    id: 'a_fazer',
    label: 'A Fazer',
    activeClass: 'bg-slate-700 text-white border-slate-700 shadow-sm',
  },
  {
    id: 'em_andamento',
    label: 'Em Andamento',
    activeClass: 'bg-[#1E3A8A] text-white border-[#1E3A8A] shadow-sm',
  },
  {
    id: 'concluido',
    label: 'Concluído',
    activeClass: 'bg-[#059669] text-white border-[#059669] shadow-sm',
  },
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
      className="fixed inset-0 z-50 bg-slate-900/60 backdrop-blur-sm flex items-center justify-center p-4 overflow-y-auto"
      role="dialog"
      aria-modal="true"
      aria-labelledby="task-modal-title"
    >
      <div className="bg-white rounded-3xl border border-slate-200 shadow-2xl w-full max-w-2xl overflow-hidden my-auto">
        {/* Cabeçalho alinhado ao tema CuidaSimples */}
        <div className="bg-gradient-to-r from-[#1E3A8A] to-blue-800 text-white px-6 py-4 flex items-center justify-between gap-3">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-white/15 border border-white/20 flex items-center justify-center shrink-0">
              <ClipboardList className="w-5 h-5 text-amber-300" aria-hidden="true" />
            </div>
            <div>
              <h2 id="task-modal-title" className="text-lg font-bold leading-snug">
                {editingTask ? 'Editar Tarefa ou Oficina' : 'Nova Tarefa Manual'}
              </h2>
              <p className="text-xs text-sky-100">
                Defina prioridade, responsável e prazo para manter o quadro organizado.
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="min-h-[44px] min-w-[44px] rounded-xl bg-white/10 hover:bg-white/20 flex items-center justify-center text-white transition-colors shrink-0"
            aria-label="Fechar janela"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <form onSubmit={handleSubmit}>
          <div className="p-6 space-y-5 max-h-[75vh] overflow-y-auto">
            {/* Bloco 1: O que será feito */}
            <div className="rounded-2xl bg-[#F8FAFC] border border-slate-200 p-4 space-y-4">
              <div>
                <label
                  htmlFor="task-title-input"
                  className="block text-xs font-bold uppercase tracking-wide text-slate-600 mb-1.5"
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
                  className="w-full h-[44px] px-3.5 rounded-xl border border-slate-300 bg-white focus:border-[#1E3A8A] focus:ring-2 focus:ring-blue-100 outline-none text-sm sm:text-base text-[#0F172A] placeholder:text-slate-400"
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label
                    htmlFor="task-eixo-select"
                    className="flex items-center gap-1.5 text-xs font-bold uppercase tracking-wide text-slate-600 mb-1.5"
                  >
                    <Layers className="w-3.5 h-3.5 text-[#1E3A8A]" aria-hidden="true" />
                    Eixo de atuação
                  </label>
                  <select
                    id="task-eixo-select"
                    value={eixo}
                    onChange={(e) => setEixo(e.target.value as Eixo)}
                    className="w-full h-[44px] px-3 rounded-xl border border-slate-300 bg-white text-sm text-[#0F172A] outline-none focus:border-[#1E3A8A]"
                  >
                    {EIXO_LIST.map((item) => (
                      <option key={item.id} value={item.id}>
                        {item.shortLabel}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label
                    htmlFor="task-volunteer-select"
                    className="flex items-center gap-1.5 text-xs font-bold uppercase tracking-wide text-slate-600 mb-1.5"
                  >
                    <UserCheck className="w-3.5 h-3.5 text-[#059669]" aria-hidden="true" />
                    Responsável
                  </label>
                  <select
                    id="task-volunteer-select"
                    value={responsavelId}
                    onChange={(e) => setResponsavelId(e.target.value)}
                    className="w-full h-[44px] px-3 rounded-xl border border-slate-300 bg-white text-sm text-[#0F172A] outline-none focus:border-[#1E3A8A]"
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
              </div>
            </div>

            {/* Bloco 2: Prioridade e Etapa (Pílulas visuais) */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <span className="flex items-center gap-1.5 text-xs font-bold uppercase tracking-wide text-slate-600 mb-2">
                  <Flame className="w-3.5 h-3.5 text-[#EA580C]" aria-hidden="true" />
                  Prioridade
                </span>
                <div className="grid grid-cols-3 gap-2">
                  {PRIORITY_OPTIONS.map((opt) => {
                    const active = prioridade === opt.id;
                    return (
                      <button
                        key={opt.id}
                        type="button"
                        onClick={() => setPrioridade(opt.id)}
                        className={`min-h-[44px] rounded-xl text-xs sm:text-sm font-bold border transition-all ${
                          active
                            ? opt.activeClass
                            : 'bg-white text-slate-700 border-slate-200 hover:bg-slate-50'
                        }`}
                      >
                        {opt.label}
                      </button>
                    );
                  })}
                </div>
              </div>

              <div>
                <span className="block text-xs font-bold uppercase tracking-wide text-slate-600 mb-2">
                  Etapa atual
                </span>
                <div className="grid grid-cols-3 gap-2">
                  {STATUS_OPTIONS.map((opt) => {
                    const active = status === opt.id;
                    return (
                      <button
                        key={opt.id}
                        type="button"
                        onClick={() => setStatus(opt.id)}
                        className={`min-h-[44px] px-2 rounded-xl text-xs font-bold border transition-all ${
                          active
                            ? opt.activeClass
                            : 'bg-white text-slate-700 border-slate-200 hover:bg-slate-50'
                        }`}
                      >
                        {opt.label}
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>

            {/* Bloco 3: Prazo, Carga e Pessoas Atendidas (alturas idênticas) */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              <div>
                <label
                  htmlFor="task-deadline-select"
                  className="flex items-center gap-1.5 text-xs font-bold uppercase tracking-wide text-slate-600 mb-1.5"
                >
                  <CalendarClock className="w-3.5 h-3.5 text-[#EA580C]" aria-hidden="true" />
                  Prazo
                </label>
                <select
                  id="task-deadline-select"
                  value={prazoPresetHoras}
                  onChange={(e) => setPrazoPresetHoras(Number(e.target.value))}
                  className="w-full h-[44px] px-3 rounded-xl border border-slate-300 bg-white text-sm text-[#0F172A] outline-none focus:border-[#1E3A8A]"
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
                  className="flex items-center gap-1.5 text-xs font-bold uppercase tracking-wide text-slate-600 mb-1.5"
                >
                  <Clock className="w-3.5 h-3.5 text-[#1E3A8A]" aria-hidden="true" />
                  Carga semanal
                </label>
                <select
                  id="task-hours-select"
                  value={horasEstimadas}
                  onChange={(e) => setHorasEstimadas(Number(e.target.value))}
                  className="w-full h-[44px] px-3 rounded-xl border border-slate-300 bg-white text-sm text-[#0F172A] outline-none focus:border-[#1E3A8A]"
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
                  className="flex items-center gap-1.5 text-xs font-bold uppercase tracking-wide text-slate-600 mb-1.5"
                >
                  <Users className="w-3.5 h-3.5 text-[#059669]" aria-hidden="true" />
                  Pessoas atendidas
                </label>
                <input
                  id="task-people-input"
                  type="number"
                  min={0}
                  max={500}
                  value={beneficiariosImpactados}
                  onChange={(e) => setBeneficiariosImpactados(Number(e.target.value) || 0)}
                  className="w-full h-[44px] px-3 rounded-xl border border-slate-300 bg-white text-sm text-[#0F172A] outline-none focus:border-[#1E3A8A]"
                />
              </div>
            </div>
          </div>

          {/* Rodapé */}
          <div className="px-6 py-4 bg-slate-50 border-t border-slate-200 flex flex-col-reverse sm:flex-row justify-end gap-2.5">
            <button
              type="button"
              onClick={onClose}
              className="min-h-[44px] px-5 rounded-xl border border-slate-300 bg-white hover:bg-slate-100 text-slate-700 font-semibold text-sm transition-colors"
            >
              Cancelar
            </button>
            <button
              type="submit"
              className="min-h-[44px] px-6 rounded-xl bg-[#1E3A8A] hover:bg-blue-900 text-white font-bold text-sm shadow-sm transition-colors"
            >
              {editingTask ? 'Salvar Alterações' : 'Criar Tarefa'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
