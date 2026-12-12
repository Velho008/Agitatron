'use client';

import { useState } from 'react';
import { X } from 'lucide-react';
import { EIXO_LIST } from '@/data/syntheticData';
import { Eixo } from '@/types/cuidasimples';

export interface NewVolunteerData {
  nome: string;
  email?: string;
  papel: string;
  eixoPrincipal: Eixo;
  limiteHoras: number;
}

interface AddVolunteerModalProps {
  isOpen: boolean;
  onClose: () => void;
  onAdd: (data: NewVolunteerData) => void;
}

export default function AddVolunteerModal({
  isOpen,
  onClose,
  onAdd,
}: AddVolunteerModalProps) {
  const [nome, setNome] = useState('');
  const [email, setEmail] = useState('');
  const [papel, setPapel] = useState('');
  const [eixoPrincipal, setEixoPrincipal] = useState<Eixo>('educacao_infantil');
  const [limiteHoras, setLimiteHoras] = useState<number>(12);

  if (!isOpen) return null;

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!nome.trim() || !papel.trim()) return;
    onAdd({
      nome: nome.trim(),
      email: email.trim() || undefined,
      papel: papel.trim(),
      eixoPrincipal,
      limiteHoras,
    });
    setNome('');
    setEmail('');
    setPapel('');
    setEixoPrincipal('educacao_infantil');
    setLimiteHoras(12);
    onClose();
  }

  return (
    <div
      className="fixed inset-0 z-50 bg-slate-900/50 backdrop-blur-sm flex items-center justify-center p-4"
      role="dialog"
      aria-modal="true"
      aria-labelledby="add-volunteer-title"
    >
      <div className="bg-white rounded-2xl border border-slate-200 shadow-xl w-full max-w-md overflow-hidden">
        <div className="px-5 py-4 border-b border-slate-200 flex items-center justify-between">
          <h2 id="add-volunteer-title" className="text-lg font-bold text-[#0F172A]">
            Adicionar Voluntário ou Educador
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
          <div>
            <label
              htmlFor="vol-name-input"
              className="block text-sm font-semibold text-[#0F172A] mb-1"
            >
              Nome completo (fictício/sintético)
            </label>
            <input
              id="vol-name-input"
              type="text"
              required
              value={nome}
              onChange={(e) => setNome(e.target.value)}
              placeholder="Ex.: Voluntário Rafael Souza"
              className="w-full min-h-[44px] px-3.5 rounded-xl border border-slate-300 focus:border-[#1E3A8A] outline-none text-sm text-[#0F172A]"
            />
          </div>

          <div>
            <label
              htmlFor="vol-role-input"
              className="block text-sm font-semibold text-[#0F172A] mb-1"
            >
              Função na organização
            </label>
            <input
              id="vol-role-input"
              type="text"
              required
              value={papel}
              onChange={(e) => setPapel(e.target.value)}
              placeholder="Ex.: Apoio Pedagógico ou Logística"
              className="w-full min-h-[44px] px-3.5 rounded-xl border border-slate-300 focus:border-[#1E3A8A] outline-none text-sm text-[#0F172A]"
            />
          </div>

          <div>
            <label
              htmlFor="vol-email-input"
              className="block text-sm font-semibold text-[#0F172A] mb-1"
            >
              E-mail para relatórios (opcional, fictício/sintético)
            </label>
            <input
              id="vol-email-input"
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="Ex.: rafael.souza@demo.cuidasimples.org"
              className="w-full min-h-[44px] px-3.5 rounded-xl border border-slate-300 focus:border-[#1E3A8A] outline-none text-sm text-[#0F172A]"
            />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label
                htmlFor="vol-eixo-select"
                className="block text-sm font-semibold text-[#0F172A] mb-1"
              >
                Eixo principal
              </label>
              <select
                id="vol-eixo-select"
                value={eixoPrincipal}
                onChange={(e) => setEixoPrincipal(e.target.value as Eixo)}
                className="w-full min-h-[44px] px-3 rounded-xl border border-slate-300 bg-white text-sm text-[#0F172A] outline-none focus:border-[#1E3A8A]"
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
                htmlFor="vol-limit-select"
                className="block text-sm font-semibold text-[#0F172A] mb-1"
              >
                Limite semanal
              </label>
              <select
                id="vol-limit-select"
                value={limiteHoras}
                onChange={(e) => setLimiteHoras(Number(e.target.value))}
                className="w-full min-h-[44px] px-3 rounded-xl border border-slate-300 bg-white text-sm text-[#0F172A] outline-none focus:border-[#1E3A8A]"
              >
                {[8, 10, 12, 16].map((h) => (
                  <option key={h} value={h}>
                    Até {h}h / semana
                  </option>
                ))}
              </select>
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
              Adicionar Voluntário
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
