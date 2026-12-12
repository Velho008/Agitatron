'use client';

import { useEffect, useMemo, useState } from 'react';
import { CheckCircle2, Share2, ShieldCheck } from 'lucide-react';
import CriticalAlertsBanner from '@/components/CriticalAlertsBanner';
import HeaderKpis from '@/components/HeaderKpis';
import KanbanBoard from '@/components/KanbanBoard';
import QuickLogCard from '@/components/QuickLogCard';
import ShareImpactModal from '@/components/ShareImpactModal';
import VolunteerLoadBar from '@/components/VolunteerLoadBar';
import {
  BUSINESS_RULES,
  SYNTHETIC_VOLUNTEERS,
  createInitialAppState,
} from '@/data/syntheticData';
import {
  applyAlertResolution,
  computeVolunteerMetrics,
  evaluateCriticalAlerts,
  generateShareOutputs,
  parseQuickLog,
} from '@/lib/aiEngine';
import {
  ActivityLogEntry,
  AppState,
  CriticalAlert,
  Eixo,
  QuickLogParseResult,
  ShareOutputs,
  Task,
  TaskStatus,
} from '@/types/cuidasimples';

const STORAGE_KEY = 'cuidasimples_state_v1';

export default function CuidaSimplesApp() {
  const [state, setState] = useState<AppState>(() => createInitialAppState());
  const [hydrated, setHydrated] = useState(false);
  const [selectedEixo, setSelectedEixo] = useState<Eixo | 'todos'>('todos');
  const [isProcessingLog, setIsProcessingLog] = useState(false);
  const [lastLogResult, setLastLogResult] = useState<QuickLogParseResult | null>(null);
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  // Modal de compartilhamento em 1 clique
  const [isShareOpen, setIsShareOpen] = useState(false);
  const [isGeneratingShare, setIsGeneratingShare] = useState(false);
  const [shareOutputs, setShareOutputs] = useState<ShareOutputs | null>(null);

  // Carrega estado salvo em localStorage ao montar
  useEffect(() => {
    try {
      const saved = window.localStorage.getItem(STORAGE_KEY);
      if (saved) {
        const parsed = JSON.parse(saved) as AppState;
        if (parsed && Array.isArray(parsed.tasks) && Array.isArray(parsed.volunteers)) {
          // Garante compatibilidade com estados salvos antes da adição do campo email
          const volunteersWithEmail = parsed.volunteers.map((v) => {
            if (v.email) return v;
            const match = SYNTHETIC_VOLUNTEERS.find((sv) => sv.id === v.id);
            return {
              ...v,
              email: match?.email ?? `${v.id}@demo.cuidasimples.org`,
            };
          });
          setState({ ...parsed, volunteers: volunteersWithEmail });
        }
      }
    } catch {
      // Mantém base sintética inicial
    } finally {
      setHydrated(true);
    }
  }, []);

  // Persiste alterações no localStorage
  useEffect(() => {
    if (!hydrated) return;
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch {
      // Ignora erro de quota
    }
  }, [state, hydrated]);

  function showToast(msg: string) {
    setToastMessage(msg);
    setTimeout(() => {
      setToastMessage((curr) => (curr === msg ? null : curr));
    }, 4500);
  }

  const volunteersWithLoad = useMemo(
    () => computeVolunteerMetrics(state.volunteers, state.tasks),
    [state.volunteers, state.tasks]
  );

  const criticalAlerts = useMemo(
    () => evaluateCriticalAlerts(state.tasks, state.volunteers),
    [state.tasks, state.volunteers]
  );

  const completedTasks = useMemo(
    () => state.tasks.filter((t) => t.status === 'concluido').length,
    [state.tasks]
  );

  const totalBeneficiaries = useMemo(() => {
    const sumTasks = state.tasks.reduce(
      (acc, task) => acc + (task.beneficiariosImpactados || 0),
      0
    );
    return Math.max(BUSINESS_RULES.BENEFICIARIOS_BASE, sumTasks);
  }, [state.tasks]);

  function handleResetDemo() {
    const fresh = createInitialAppState(Date.now());
    setState(fresh);
    setSelectedEixo('todos');
    setLastLogResult(null);
    setShareOutputs(null);
    try {
      window.localStorage.removeItem(STORAGE_KEY);
    } catch {
      // Ignora
    }
    showToast('Demonstração restaurada para o cenário inicial (100% dados sintéticos).');
  }

  function handleResolveAlert(alert: CriticalAlert) {
    const { updatedTasks, feedbackMessage } = applyAlertResolution(alert, state.tasks);
    setState((prev) => ({
      ...prev,
      tasks: updatedTasks,
      horasPoupadasIA: Number((prev.horasPoupadasIA + 0.3).toFixed(1)),
    }));
    showToast(feedbackMessage);
  }

  function handleChangeStatus(taskId: string, newStatus: TaskStatus) {
    const nowISO = new Date().toISOString();
    setState((prev) => ({
      ...prev,
      tasks: prev.tasks.map((task) =>
        task.id === taskId
          ? { ...task, status: newStatus, ultimaAtualizacao: nowISO }
          : task
      ),
    }));
  }

  function handleChangeAssignee(taskId: string, volunteerId: string | null) {
    const nowISO = new Date().toISOString();
    setState((prev) => ({
      ...prev,
      tasks: prev.tasks.map((task) =>
        task.id === taskId
          ? { ...task, responsavelId: volunteerId, ultimaAtualizacao: nowISO }
          : task
      ),
    }));
  }

  async function handleSubmitQuickLog(rawText: string) {
    setIsProcessingLog(true);
    try {
      const result = await parseQuickLog(rawText, state.tasks, state.volunteers);
      const nowMs = Date.now();
      const nowISO = new Date(nowMs).toISOString();

      let nextTasks: Task[] = [...state.tasks];
      const acoesExecutadas: string[] = [];

      // 1. Atualiza tarefa existente se detectada
      if (result.tarefaAtualizadaId && result.novoStatusTarefa) {
        nextTasks = nextTasks.map((task) => {
          if (task.id !== result.tarefaAtualizadaId) return task;
          return {
            ...task,
            status: result.novoStatusTarefa ?? task.status,
            ultimaAtualizacao: nowISO,
          };
        });
        acoesExecutadas.push(
          `Atualizou "${result.tarefaAtualizadaTitulo}" para ${
            result.novoStatusTarefa === 'concluido' ? 'Concluído' : 'Em Andamento'
          }`
        );
      }

      // 2. Cria novas pendências detectadas pela IA
      if (result.novasTarefasCriadas.length > 0) {
        const created: Task[] = result.novasTarefasCriadas.map((proposal, index) => ({
          id: `task-ia-${nowMs}-${index}`,
          titulo: proposal.titulo,
          descricao: proposal.descricao,
          eixo: proposal.eixo,
          status: 'a_fazer',
          responsavelId: proposal.responsavelId,
          horasEstimadas: proposal.horasEstimadas,
          prazoISO: new Date(
            nowMs + proposal.prazoHoras * 60 * 60 * 1000
          ).toISOString(),
          beneficiariosImpactados: 0,
          criadoPorIA: true,
          ultimaAtualizacao: nowISO,
        }));
        nextTasks = [...created, ...nextTasks];
        acoesExecutadas.push(
          `Criou ${created.length} pendência(s): ${created.map((c) => c.titulo).join(', ')}`
        );
      }

      const newLogEntry: ActivityLogEntry = {
        id: `log-${nowMs}`,
        timestampISO: nowISO,
        resumoLimpo: result.resumoLimpo,
        eixo: result.eixoDetectado,
        beneficiariosSomados: result.beneficiariosSomados,
        acoesExecutadas,
        lgpdBloqueios: result.lgpd.redactedItems,
        fonteIA: result.fonteIA,
      };

      setState((prev) => ({
        ...prev,
        tasks: nextTasks,
        activityLogs: [newLogEntry, ...prev.activityLogs],
        lgpdHistory: [...result.lgpd.redactedItems, ...prev.lgpdHistory],
        atendimentosRegistradosHoje:
          prev.atendimentosRegistradosHoje + result.beneficiariosSomados,
        horasPoupadasIA: Number((prev.horasPoupadasIA + 0.5).toFixed(1)),
      }));

      setLastLogResult(result);
      showToast(result.explicacaoIA);
    } finally {
      setIsProcessingLog(false);
    }
  }

  async function handleOpenShare() {
    setIsShareOpen(true);
    setIsGeneratingShare(true);
    try {
      const outputs = await generateShareOutputs(
        state.tasks,
        state.volunteers,
        totalBeneficiaries,
        state.activityLogs,
        state.lgpdHistory
      );
      setShareOutputs(outputs);
    } finally {
      setIsGeneratingShare(false);
    }
  }

  return (
    <div className="min-h-screen flex flex-col">
      <HeaderKpis
        totalBeneficiaries={totalBeneficiaries}
        atendimentosHoje={state.atendimentosRegistradosHoje}
        horasPoupadasIA={state.horasPoupadasIA}
        criticalAlertsCount={criticalAlerts.length}
        completedTasks={completedTasks}
        totalTasks={state.tasks.length}
        onResetDemo={handleResetDemo}
        onOpenShare={handleOpenShare}
      />

      {/* Toast flutuante de feedback */}
      {toastMessage && (
        <div
          role="status"
          aria-live="polite"
          className="fixed bottom-4 right-4 z-40 max-w-md bg-slate-900 text-white px-4 py-3 rounded-2xl shadow-xl border border-slate-700 flex items-start gap-2.5 text-sm"
        >
          <CheckCircle2 className="w-5 h-5 text-emerald-400 shrink-0 mt-0.5" aria-hidden="true" />
          <span>{toastMessage}</span>
        </div>
      )}

      <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-6 space-y-6">
        {/* 1. Faixa de Alertas Críticos (IA Proativa) */}
        <CriticalAlertsBanner
          alerts={criticalAlerts}
          onResolveAlert={handleResolveAlert}
        />

        {/* 2. Bloco Principal: IA Trabalhe Para Nós (Registro em 20s) */}
        <QuickLogCard
          isProcessing={isProcessingLog}
          lastResult={lastLogResult}
          activityLogs={state.activityLogs}
          onSubmitLog={handleSubmitQuickLog}
        />

        {/* 3. Barra de Carga Horária dos Voluntários */}
        <VolunteerLoadBar volunteers={volunteersWithLoad} />

        {/* 4. Quadro Visual Kanban por Eixo */}
        <KanbanBoard
          tasks={state.tasks}
          volunteers={state.volunteers}
          selectedEixo={selectedEixo}
          onSelectEixo={setSelectedEixo}
          onChangeStatus={handleChangeStatus}
          onChangeAssignee={handleChangeAssignee}
        />

        {/* 5. Chamada de Destaque para Compartilhamento em 1 Clique */}
        <section
          aria-label="Compartilhamento de impacto em 1 clique"
          className="bg-gradient-to-r from-cuida-blue to-cuida-blueLight text-white rounded-2xl p-5 sm:p-6 shadow-sm flex flex-col md:flex-row md:items-center justify-between gap-4"
        >
          <div className="space-y-1">
            <div className="inline-flex items-center gap-1.5 text-xs font-semibold px-2.5 py-1 rounded-full bg-white/15 text-emerald-200">
              <ShieldCheck className="w-4 h-4" aria-hidden="true" />
              Dupla Saída Automática com Proteção LGPD/ECA
            </div>
            <h2 className="text-lg sm:text-xl font-bold">
              Pronto para prestar contas e celebrar com a comunidade?
            </h2>
            <p className="text-sm text-sky-100">
              Gere em 1 clique o texto para WhatsApp/Instagram e o Boletim Executivo para doadores e parceiros — sem digitar relatórios do zero.
            </p>
          </div>
          <button
            type="button"
            onClick={handleOpenShare}
            className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl bg-cuida-orange hover:bg-orange-600 text-white font-bold text-base shadow-md transition-colors shrink-0"
          >
            <Share2 className="w-5 h-5" aria-hidden="true" />
            Compartilhar Impacto (1 Clique)
          </button>
        </section>
      </main>

      <footer className="border-t border-slate-200 bg-white mt-8">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-5 flex flex-col sm:flex-row items-center justify-between gap-2 text-xs text-slate-500">
          <p>
            <strong>CuidaSimples</strong> — Equipe <strong>Agitatron</strong> • Hackathon PMI-DF (Edital Nº 01/2026) • Desafio 03 em apoio ao{' '}
            <strong>Programa Quem Ama Cuida</strong> (@programaquemamacuida, Recife/PE).
          </p>
          <p className="font-medium text-emerald-700">
            100% Código Gerado por IA • 100% Dados Sintéticos (LGPD/ECA)
          </p>
        </div>
      </footer>

      <ShareImpactModal
        isOpen={isShareOpen}
        isLoading={isGeneratingShare}
        outputs={shareOutputs}
        volunteers={state.volunteers}
        metrics={{
          totalBeneficiaries,
          completedTasks,
          totalTasks: state.tasks.length,
          criticalAlertsCount: criticalAlerts.length,
          horasPoupadasIA: state.horasPoupadasIA,
        }}
        onClose={() => setIsShareOpen(false)}
      />
    </div>
  );
}
