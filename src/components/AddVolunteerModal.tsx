'use client';

import { useState } from 'react';
import { Briefcase, Clock, Mail, ShieldCheck, User, UserPlus, X } from 'lucide-react';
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

const HOUR_LIMITS = [8, 10, 12, 16];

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
      className="fixed inset-0 z-50 bg-slate-900/60 backdrop-blur-sm flex items-center justify-center p-4 overflow-y-auto"
      role="dialog"
      aria-modal="true"
      aria-labelledby="add-volunteer-title"
    >
      <div className="bg-white rounded-3xl border border-slate-200 shadow-2xl w-full max-w-lg overflow-hidden">
        {/* Cabeçalho alinhado ao tema CuidaSimples */}
        <div className="bg-gradient-to-r from-[#1E3A8A] to-blue-800 text-white px-6 py-4 flex items-center justify-between gap-3">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-white/15 border border-white/20 flex items-center justify-center shrink-0">
              <UserPlus className="w-5 h-5 text-amber-300" aria-hidden="true" />
            </div>
            <div>
              <h2 id="add-volunteer-title" className="text-lg font-bold leading-snug">
                Adicionar Voluntário ou Educador
              </h2>
              <p className="text-xs text-sky-100">
                Cadastre um novo membro na equipe para distribuir tarefas com equilíbrio.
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
          <div className="p-6 space-y-5">
            {/* Bloco 1: Identificação */}
            <div className="rounded-2xl bg-[#F8FAFC] border border-slate-200 p-4 space-y-4">
              <div>
                <label
                  htmlFor="vol-name-input"
                  className="flex items-center gap-1.5 text-xs font-bold uppercase tracking-wide text-slate-600 mb-1.5"
                >
                  <User className="w-3.5 h-3.5 text-[#1E3A8A]" aria-hidden="true" />
                  Nome completo (fictício/sintético)
                </label>
                <input
                  id="vol-name-input"
                  type="text"
                  required
                  value={nome}
                  onChange={(e) => setNome(e.target.value)}
                  placeholder="Ex.: Voluntário Rafael Souza"
                  className="w-full h-[44px] px-3.5 rounded-xl border border-slate-300 bg-white focus:border-[#1E3A8A] focus:ring-2 focus:ring-blue-100 outline-none text-sm text-[#0F172A] placeholder:text-slate-400"
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                <div>
                  <label
                    htmlFor="vol-role-input"
                    className="flex items-center gap-1.5 text-xs font-bold uppercase tracking-wide text-slate-600 mb-1.5"
                  >
                    <Briefcase className="w-3.5 h-3.5 text-[#EA580C]" aria-hidden="true" />
                    Função na ONG
                  </label>
                  <input
                    id="vol-role-input"
                    type="text"
                    required
                    value={papel}
                    onChange={(e) => setPapel(e.target.value)}
                    placeholder="Ex.: Apoio Pedagógico"
                    className="w-full h-[44px] px-3.5 rounded-xl border border-slate-300 bg-white focus:border-[#1E3A8A] focus:ring-2 focus:ring-blue-100 outline-none text-sm text-[#0F172A] placeholder:text-slate-400"
                  />
                </div>

                <div>
                  <label
                    htmlFor="vol-email-input"
                    className="flex items-center gap-1.5 text-xs font-bold uppercase tracking-wide text-slate-600 mb-1.5"
                  >
                    <Mail className="w-3.5 h-3.5 text-[#059669]" aria-hidden="true" />
                    E-mail (opcional)
                  </label>
                  <input
                    id="vol-email-input"
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="rafael@demo.cuidasimples.org"
                    className="w-full h-[44px] px-3.5 rounded-xl border border-slate-300 bg-white focus:border-[#1E3A8A] focus:ring-2 focus:ring-blue-100 outline-none text-sm text-[#0F172A] placeholder:text-slate-400"
                  />
                </div>
              </div>
            </div>

            {/* Bloco 2: Eixo principal (pílulas visuais) */}
            <div>
              <span className="block text-xs font-bold uppercase tracking-wide text-slate-600 mb-2">
                Eixo principal de atuação
              </span>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
                {EIXO_LIST.map((item) => {
                  const active = eixoPrincipal === item.id;
                  return (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() => setEixoPrincipal(item.id)}
                      className={`min-h-[44px] px-3 py-2 rounded-xl text-xs font-bold border text-center transition-all ${
                        active
                          ? 'bg-[#1E3A8A] text-white border-[#1E3A8A] shadow-sm'
                          : 'bg-white text-slate-700 border-slate-200 hover:border-slate-300 hover:bg-slate-50'
                      }`}
                    >
                      {item.shortLabel}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Bloco 3: Limite semanal saudável */}
            <div>
              <span className="flex items-center gap-1.5 text-xs font-bold uppercase tracking-wide text-slate-600 mb-2">
                <Clock className="w-3.5 h-3.5 text-[#1E3A8A]" aria-hidden="true" />
                Limite semanal saudável
              </span>
              <div className="grid grid-cols-4 gap-2">
                {HOUR_LIMITS.map((h) => {
                  const active = limiteHoras === h;
                  return (
                    <button
                      key={h}
                      type="button"
                      onClick={() => setLimiteHoras(h)}
                      className={`min-h-[44px] rounded-xl text-xs sm:text-sm font-bold border transition-all ${
                        active
                          ? 'bg-[#059669] text-white border-[#059669] shadow-sm'
                          : 'bg-white text-slate-700 border-slate-200 hover:bg-slate-50'
                      }`}
                    >
                      {h}h/sem
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="flex items-center gap-2 text-xs text-emerald-900 bg-emerald-50 border border-emerald-200 rounded-xl px-3.5 py-2.5">
              <ShieldCheck className="w-4 h-4 text-[#059669] shrink-0" aria-hidden="true" />
              <span>Use sempre dados fictícios/sintéticos em conformidade com a LGPD.</span>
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
              className="min-h-[44px] px-6 rounded-xl bg-[#1E3A8A] hover:bg-blue-900 text-white font-bold text-sm shadow-sm inline-flex items-center justify-center gap-2 transition-colors"
            >
              <UserPlus className="w-4 h-4" aria-hidden="true" />
              Adicionar Voluntário
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
