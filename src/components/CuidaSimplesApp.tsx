'use client';

import { useCallback, useEffect, useMemo, useState } from 'react';
import { CheckCircle2 } from 'lucide-react';
import AddVolunteerModal, { NewVolunteerData } from '@/components/AddVolunteerModal';
import CriticalAlertsBanner from '@/components/CriticalAlertsBanner';
import DashboardHome from '@/components/DashboardHome';
import TopNavHeader, { ActiveTab } from '@/components/HeaderKpis';
import KanbanBoard from '@/components/KanbanBoard';
import ShareImpactView from '@/components/ShareImpactModal';
import TaskFormModal, { TaskFormData } from '@/components/TaskFormModal';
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
  RebalanceSummary,
  RebalanceTaskChange,
  RebalanceVolunteerImpact,
  ShareOutputs,
  Task,
  TaskPriority,
  TaskStatus,
  Volunteer,
} from '@/types/cuidasimples';

const STORAGE_KEY = 'cuidasimples_state_v2';

const AVATAR_COLORS = [
  'bg-[#1E3A8A]',
  'bg-[#059669]',
  'bg-[#EA580C]',
  'bg-indigo-700',
  'bg-teal-700',
];

function getInitials(name: string): string {
  const parts = name.trim().split(/\s+/);
  if (parts.length === 1) return parts[0].slice(0, 2).toUpperCase();
  return `${parts[0][0]}${parts[parts.length - 1][0]}`.toUpperCase();
}

export default function CuidaSimplesApp() {
  const [state, setState] = useState<AppState>(() => createInitialAppState());
  const [hydrated, setHydrated] = useState(false);

  // Painel Geral é a primeira aba aberta ao entrar
  const [activeTab, setActiveTab] = useState<ActiveTab>('painel');
  const [selectedEixo, setSelectedEixo] = useState<Eixo | 'todos'>('todos');
  const [selectedPriority, setSelectedPriority] = useState<TaskPriority | 'todas'>('todas');

  // Modais manuais (Tarefas e Voluntários)
  const [isTaskModalOpen, setIsTaskModalOpen] = useState(false);
  const [editingTask, setEditingTask] = useState<Task | null>(null);
  const [isVolunteerModalOpen, setIsVolunteerModalOpen] = useState(false);

  // Entrada rápida com IA no Kanban
  const [showQuickAI, setShowQuickAI] = useState(false);
  const [isProcessingAI, setIsProcessingAI] = useState(false);
  const [lastAIResult, setLastAIResult] = useState<QuickLogParseResult | null>(null);

  // Compartilhar & Relatórios
  const [isGeneratingShare, setIsGeneratingShare] = useState(false);
  const [shareOutputs, setShareOutputs] = useState<ShareOutputs | null>(null);
  const [shareHasManualEdit, setShareHasManualEdit] = useState(false);

  // Histórico do último rebalanceamento automático (para revisar, manter ou desfazer)
  const [lastRebalance, setLastRebalance] = useState<RebalanceSummary | null>(null);

  const [toastMessage, setToastMessage] = useState<string | null>(null);

  useEffect(() => {
    try {
      const saved = window.localStorage.getItem(STORAGE_KEY);
      if (saved) {
        const parsed = JSON.parse(saved) as AppState;
        if (parsed && Array.isArray(parsed.tasks) && Array.isArray(parsed.volunteers)) {
          // Garante prioridade padrão e e-mail sintético caso existam dados legados
          const normalizedTasks = parsed.tasks.map((t) => ({
            ...t,
            prioridade: t.prioridade ?? 'Média',
          }));
          const volunteersWithEmail = parsed.volunteers.map((v) => {
            if (v.email) return v;
            const match = SYNTHETIC_VOLUNTEERS.find((sv) => sv.id === v.id);
            return {
              ...v,
              email: match?.email ?? `${v.id}@demo.cuidasimples.org`,
            };
          });
          setState({
            ...parsed,
            tasks: normalizedTasks,
            volunteers: volunteersWithEmail,
          });
        }
      }
    } catch {
      // Mantém base sintética inicial
    } finally {
      setHydrated(true);
    }
  }, []);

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
    }, 4000);
  }

  const volunteersWithLoad = useMemo(
    () => computeVolunteerMetrics(state.volunteers, state.tasks),
    [state.volunteers, state.tasks]
  );

  const criticalAlerts = useMemo(
    () => evaluateCriticalAlerts(state.tasks, state.volunteers),
    [state.tasks, state.volunteers]
  );

  const overloadAlerts = useMemo(
    () => criticalAlerts.filter((a) => a.tipo === 'sobrecarga'),
    [criticalAlerts]
  );

  const totalBeneficiaries = useMemo(() => {
    const sumTasks = state.tasks.reduce(
      (acc, task) => acc + (task.beneficiariosImpactados || 0),
      0
    );
    return Math.max(BUSINESS_RULES.BENEFICIARIOS_BASE, sumTasks) + state.atendimentosRegistradosHoje;
  }, [state.tasks, state.atendimentosRegistradosHoje]);

  const refreshShareOutputs = useCallback(async (forceResetManual = false) => {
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
      if (forceResetManual) {
        setShareHasManualEdit(false);
      }
    } finally {
      setIsGeneratingShare(false);
    }
  }, [
    state.tasks,
    state.volunteers,
    totalBeneficiaries,
    state.activityLogs,
    state.lgpdHistory,
  ]);

  useEffect(() => {
    if (activeTab === 'compartilhar' && !shareHasManualEdit) {
      void refreshShareOutputs(false);
    }
  }, [activeTab, shareHasManualEdit, refreshShareOutputs]);

  function handleResetDemo() {
    const fresh = createInitialAppState(Date.now());
    setState(fresh);
    setSelectedEixo('todos');
    setSelectedPriority('todas');
    setLastAIResult(null);
    setShareOutputs(null);
    setShareHasManualEdit(false);
    setShowQuickAI(false);
    setLastRebalance(null);
    setActiveTab('painel');
    try {
      window.localStorage.removeItem(STORAGE_KEY);
    } catch {
      // Ignora
    }
    showToast('Demonstração restaurada para o cenário inicial.');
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

  function handleAutoRebalanceAll() {
    if (overloadAlerts.length === 0) return;
    const previousTasks = state.tasks.map((t) => ({ ...t }));
    const previousHorasPoupadasIA = state.horasPoupadasIA;
    const beforeMetrics = computeVolunteerMetrics(state.volunteers, previousTasks);
    const volunteerNameMap = new Map(state.volunteers.map((v) => [v.id, v.nome]));

    let currentTasks = [...previousTasks];
    let resolvedCount = 0;

    for (const alert of overloadAlerts) {
      const res = applyAlertResolution(alert, currentTasks);
      currentTasks = res.updatedTasks;
      resolvedCount += 1;
    }

    const afterMetrics = computeVolunteerMetrics(state.volunteers, currentTasks);
    const previousTaskMap = new Map(previousTasks.map((t) => [t.id, t]));

    const changes: RebalanceTaskChange[] = [];
    for (const updated of currentTasks) {
      const prev = previousTaskMap.get(updated.id);
      if (prev && prev.responsavelId !== updated.responsavelId) {
        changes.push({
          taskId: updated.id,
          taskTitulo: updated.titulo,
          horasEstimadas: updated.horasEstimadas,
          prioridade: updated.prioridade ?? 'Média',
          fromVolunteerId: prev.responsavelId,
          fromVolunteerNome: prev.responsavelId
            ? (volunteerNameMap.get(prev.responsavelId) ?? 'Sem responsável')
            : 'Sem responsável',
          toVolunteerId: updated.responsavelId,
          toVolunteerNome: updated.responsavelId
            ? (volunteerNameMap.get(updated.responsavelId) ?? 'Sem responsável')
            : 'Sem responsável',
        });
      }
    }

    const beforeMap = new Map(beforeMetrics.map((v) => [v.id, v]));
    const volunteerImpacts: RebalanceVolunteerImpact[] = afterMetrics
      .map((after) => {
        const before = beforeMap.get(after.id);
        if (!before) return null;
        if (
          before.horasSemanais === after.horasSemanais &&
          before.tarefasAtivas === after.tarefasAtivas &&
          before.statusCarga === after.statusCarga
        ) {
          return null;
        }
        return {
          volunteerId: after.id,
          volunteerNome: after.nome,
          horasAntes: before.horasSemanais,
          horasDepois: after.horasSemanais,
          tarefasAntes: before.tarefasAtivas,
          tarefasDepois: after.tarefasAtivas,
          statusAntes: before.statusCarga,
          statusDepois: after.statusCarga,
        };
      })
      .filter((item): item is RebalanceVolunteerImpact => item !== null);

    setLastRebalance({
      appliedAtISO: new Date().toISOString(),
      previousTasks,
      previousHorasPoupadasIA,
      changes,
      volunteerImpacts,
    });

    setState((prev) => ({
      ...prev,
      tasks: currentTasks,
      horasPoupadasIA: Number((prev.horasPoupadasIA + 0.4).toFixed(1)),
    }));
    showToast(
      `Carga rebalanceada automaticamente (${resolvedCount} ajuste${
        resolvedCount > 1 ? 's' : ''
      } aplicado${resolvedCount > 1 ? 's' : ''}). Revise o resumo para manter ou desfazer.`
    );
  }

  function handleUndoRebalance() {
    if (!lastRebalance) return;
    setState((prev) => ({
      ...prev,
      tasks: lastRebalance.previousTasks,
      horasPoupadasIA: lastRebalance.previousHorasPoupadasIA,
    }));
    setLastRebalance(null);
    showToast('Rebalanceamento desfeito. As tarefas voltaram para os responsáveis anteriores.');
  }

  function handleKeepRebalance() {
    if (!lastRebalance) return;
    setLastRebalance(null);
    showToast('Alterações do rebalanceamento mantidas.');
  }

  function handleManualAdjustAlert(alert: CriticalAlert) {
    if (alert.tipo === 'sobrecarga') {
      setActiveTab('equipe');
    } else {
      setActiveTab('oficinas');
    }
  }

  // CRUD Manual de Tarefas
  function handleOpenNewTask() {
    setEditingTask(null);
    setIsTaskModalOpen(true);
  }

  function handleOpenEditTask(task: Task) {
    setEditingTask(task);
    setIsTaskModalOpen(true);
  }

  function handleSaveTask(data: TaskFormData, editingTaskId?: string) {
    const nowMs = Date.now();
    const nowISO = new Date(nowMs).toISOString();
    const prazoISO = new Date(
      nowMs + data.prazoPresetHoras * 60 * 60 * 1000
    ).toISOString();

    if (editingTaskId) {
      setState((prev) => ({
        ...prev,
        tasks: prev.tasks.map((task) =>
          task.id === editingTaskId
            ? {
                ...task,
                titulo: data.titulo,
                eixo: data.eixo,
                prioridade: data.prioridade,
                responsavelId: data.responsavelId,
                prazoISO,
                horasEstimadas: data.horasEstimadas,
                beneficiariosImpactados: data.beneficiariosImpactados,
                status: data.status,
                ultimaAtualizacao: nowISO,
              }
            : task
        ),
      }));
      showToast(`Tarefa "${data.titulo}" atualizada.`);
    } else {
      const newTask: Task = {
        id: `task-manual-${nowMs}`,
        titulo: data.titulo,
        descricao: 'Tarefa cadastrada manualmente pela gestão.',
        eixo: data.eixo,
        prioridade: data.prioridade,
        status: data.status,
        responsavelId: data.responsavelId,
        horasEstimadas: data.horasEstimadas,
        prazoISO,
        beneficiariosImpactados: data.beneficiariosImpactados,
        ultimaAtualizacao: nowISO,
      };
      setState((prev) => ({
        ...prev,
        tasks: [newTask, ...prev.tasks],
      }));
      setActiveTab('oficinas');
      showToast(`Tarefa "${data.titulo}" criada com prioridade ${data.prioridade}.`);
    }
  }

  function handleDeleteTask(taskId: string) {
    const target = state.tasks.find((t) => t.id === taskId);
    setState((prev) => ({
      ...prev,
      tasks: prev.tasks.filter((t) => t.id !== taskId),
    }));
    if (target) {
      showToast(`Tarefa "${target.titulo}" excluída.`);
    }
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

  function handleChangePriority(taskId: string, priority: TaskPriority) {
    const nowISO = new Date().toISOString();
    setState((prev) => ({
      ...prev,
      tasks: prev.tasks.map((task) =>
        task.id === taskId
          ? { ...task, prioridade: priority, ultimaAtualizacao: nowISO }
          : task
      ),
    }));
  }

  // Adição manual de voluntário
  function handleAddVolunteer(data: NewVolunteerData) {
    const nowMs = Date.now();
    const slug = data.nome
      .toLowerCase()
      .normalize('NFD')
      .replace(/[\u0300-\u036f]/g, '')
      .replace(/[^a-z0-9]+/g, '.')
      .replace(/^\.+|\.+$/g, '');
    const newVolunteer: Volunteer = {
      id: `vol-manual-${nowMs}`,
      nome: data.nome,
      email: data.email?.trim() || `${slug || 'voluntario'}@demo.cuidasimples.org`,
      papel: data.papel,
      especialidade: data.papel,
      eixos: [data.eixoPrincipal],
      limiteHoras: data.limiteHoras,
      limiteTarefas: BUSINESS_RULES.LIMITE_TAREFAS_ATIVAS,
      avatarIniciais: getInitials(data.nome),
      corAvatar: AVATAR_COLORS[state.volunteers.length % AVATAR_COLORS.length],
    };

    setState((prev) => ({
      ...prev,
      volunteers: [...prev.volunteers, newVolunteer],
    }));
    showToast(`${data.nome} adicionado(a) à equipe.`);
  }

  // Registro rápido com IA (no Kanban)
  async function handleSubmitQuickAI(rawText: string) {
    setIsProcessingAI(true);
    try {
      const result = await parseQuickLog(rawText, state.tasks, state.volunteers);
      const nowMs = Date.now();
      const nowISO = new Date(nowMs).toISOString();

      let nextTasks: Task[] = [...state.tasks];
      const acoesExecutadas: string[] = [];

      if (result.tarefaAtualizadaId && result.novoStatusTarefa) {
        nextTasks = nextTasks.map((task) =>
          task.id === result.tarefaAtualizadaId
            ? {
                ...task,
                status: result.novoStatusTarefa ?? task.status,
                ultimaAtualizacao: nowISO,
              }
            : task
        );
        acoesExecutadas.push(
          `Atualizou "${result.tarefaAtualizadaTitulo}" para ${
            result.novoStatusTarefa === 'concluido' ? 'Concluído' : 'Em Andamento'
          }`
        );
      }

      if (result.novasTarefasCriadas.length > 0) {
        const created: Task[] = result.novasTarefasCriadas.map((proposal, index) => ({
          id: `task-ia-${nowMs}-${index}`,
          titulo: proposal.titulo,
          descricao: proposal.descricao,
          eixo: proposal.eixo,
          prioridade: proposal.prioridade ?? 'Média',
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
          `Criou: ${created.map((c) => `${c.titulo} (${c.prioridade})`).join(', ')}`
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

      setLastAIResult(result);
      showToast(result.explicacaoIA);
    } finally {
      setIsProcessingAI(false);
    }
  }

  return (
    <div className="min-h-screen flex flex-col bg-[#F8FAFC] text-[#0F172A]">
      <TopNavHeader
        activeTab={activeTab}
        onSelectTab={setActiveTab}
        criticalAlertsCount={criticalAlerts.length}
        onResetDemo={handleResetDemo}
      />

      {/* Toast discreto */}
      {toastMessage && (
        <div
          role="status"
          aria-live="polite"
          className="fixed bottom-5 right-5 z-40 max-w-sm bg-[#0F172A] text-white px-4 py-3 rounded-xl shadow-lg flex items-center gap-2.5 text-sm"
        >
          <CheckCircle2 className="w-4 h-4 text-[#059669] shrink-0" aria-hidden="true" />
          <span>{toastMessage}</span>
        </div>
      )}

      <main className="flex-1 max-w-6xl w-full mx-auto px-4 sm:px-6 py-6 sm:py-8">
        {activeTab === 'painel' && (
          <DashboardHome
            tasks={state.tasks}
            alerts={criticalAlerts}
            totalBeneficiaries={totalBeneficiaries}
            atendimentosHoje={state.atendimentosRegistradosHoje}
            horasPoupadasIA={state.horasPoupadasIA}
            onResolveAlert={handleResolveAlert}
            onManualAdjustAlert={handleManualAdjustAlert}
            onOpenNewTaskModal={handleOpenNewTask}
            onOpenQuickAI={() => {
              setActiveTab('oficinas');
              setShowQuickAI(true);
            }}
            onGoToShare={() => setActiveTab('compartilhar')}
          />
        )}

        {activeTab === 'oficinas' && (
          <KanbanBoard
            tasks={state.tasks}
            volunteers={state.volunteers}
            selectedEixo={selectedEixo}
            selectedPriority={selectedPriority}
            showQuickAI={showQuickAI}
            isProcessingAI={isProcessingAI}
            lastAIResult={lastAIResult}
            onSelectEixo={setSelectedEixo}
            onSelectPriority={setSelectedPriority}
            onToggleQuickAI={() => setShowQuickAI((prev) => !prev)}
            onSubmitQuickAI={handleSubmitQuickAI}
            onOpenNewTask={handleOpenNewTask}
            onOpenEditTask={handleOpenEditTask}
            onDeleteTask={handleDeleteTask}
            onChangeStatus={handleChangeStatus}
            onChangeAssignee={handleChangeAssignee}
            onChangePriority={handleChangePriority}
          />
        )}

        {activeTab === 'equipe' && (
          <div className="space-y-6">
            <CriticalAlertsBanner
              alerts={criticalAlerts}
              onResolveAlert={handleResolveAlert}
            />
            <VolunteerLoadBar
              volunteers={volunteersWithLoad}
              allVolunteers={state.volunteers}
              tasks={state.tasks}
              overloadAlerts={overloadAlerts}
              lastRebalance={lastRebalance}
              onOpenAddVolunteer={() => setIsVolunteerModalOpen(true)}
              onReassignTask={handleChangeAssignee}
              onAutoRebalanceAll={handleAutoRebalanceAll}
              onUndoRebalance={handleUndoRebalance}
              onKeepRebalance={handleKeepRebalance}
            />
          </div>
        )}

        {activeTab === 'compartilhar' && (
          <ShareImpactView
            isLoading={isGeneratingShare}
            outputs={shareOutputs}
            volunteers={state.volunteers}
            metrics={{
              totalBeneficiaries,
              completedTasks: state.tasks.filter((t) => t.status === 'concluido').length,
              totalTasks: state.tasks.length,
              criticalAlertsCount: criticalAlerts.length,
              horasPoupadasIA: state.horasPoupadasIA,
            }}
            hasManualEdit={shareHasManualEdit}
            onManualEdit={() => setShareHasManualEdit(true)}
            onRegenerate={() => void refreshShareOutputs(true)}
          />
        )}
      </main>

      <footer className="border-t border-slate-200 bg-white">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 py-3.5 text-center text-xs text-slate-500">
          CuidaSimples • Programa Quem Ama Cuida (Recife/PE) • Equipe Agitatron (PMI-DF 2026) • Dados 100% Sintéticos
        </div>
      </footer>

      <TaskFormModal
        isOpen={isTaskModalOpen}
        editingTask={editingTask}
        volunteers={state.volunteers}
        onClose={() => setIsTaskModalOpen(false)}
        onSave={handleSaveTask}
      />

      <AddVolunteerModal
        isOpen={isVolunteerModalOpen}
        onClose={() => setIsVolunteerModalOpen(false)}
        onAdd={handleAddVolunteer}
      />
    </div>
  );
}
