'use client';

import { useCallback, useEffect, useMemo, useState } from 'react';
import { CheckCircle2 } from 'lucide-react';
import AddVolunteerModal, { NewVolunteerData } from '@/components/AddVolunteerModal';
import { ConfirmedAIProposal } from '@/components/AITaskReviewPanel';
import CriticalAlertsBanner from '@/components/CriticalAlertsBanner';
import DashboardHome from '@/components/DashboardHome';
import GoalFormModal from '@/components/GoalFormModal';
import GoalsMonitoringView from '@/components/GoalsMonitoringView';
import TopNavHeader, { ActiveTab } from '@/components/HeaderKpis';
import KanbanBoard from '@/components/KanbanBoard';
import OverloadWarningModal from '@/components/OverloadWarningModal';
import ShareImpactView from '@/components/ShareImpactModal';
import TaskFormModal, { TaskFormData } from '@/components/TaskFormModal';
import VolunteerLoadBar from '@/components/VolunteerLoadBar';
import {
  BUSINESS_RULES,
  EIXO_LIST,
  EIXOS_META,
  SYNTHETIC_VOLUNTEERS,
  createInitialAppState,
  createSyntheticGoals,
  createSyntheticReportHistory,
} from '@/data/syntheticData';
import {
  VolunteerAssignmentRisk,
  applyAlertResolution,
  checkVolunteerAssignmentRisk,
  computeVolunteerMetrics,
  evaluateCriticalAlerts,
  generateShareOutputs,
  parseQuickLog,
} from '@/lib/aiEngine';
import {
  buildDeliveryRecords,
  canManageGoals,
  computeAllGoalsProgress,
  computeMonitoringSummary,
  createGoal,
  deleteGoal,
  toLocalYMD,
  updateGoal,
} from '@/lib/goalsEngine';
import {
  ActivityLogEntry,
  AppState,
  CriticalAlert,
  Eixo,
  Goal,
  GoalInput,
  MonitoringReportSummary,
  QuickLogParseResult,
  RebalanceSummary,
  RebalanceTaskChange,
  RebalanceVolunteerImpact,
  ReportChannel,
  ReportHistoryEntry,
  ShareOutputs,
  Task,
  TaskPriority,
  TaskStatus,
  UserRole,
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

  // Modais manuais (Tarefas, Voluntários e Metas)
  const [isTaskModalOpen, setIsTaskModalOpen] = useState(false);
  const [editingTask, setEditingTask] = useState<Task | null>(null);
  const [isVolunteerModalOpen, setIsVolunteerModalOpen] = useState(false);
  const [isGoalModalOpen, setIsGoalModalOpen] = useState(false);
  const [editingGoal, setEditingGoal] = useState<Goal | null>(null);

  // Entrada rápida com IA no Kanban (com revisão humana antes de aplicar)
  const [showQuickAI, setShowQuickAI] = useState(false);
  const [isProcessingAI, setIsProcessingAI] = useState(false);
  const [pendingAIProposal, setPendingAIProposal] =
    useState<QuickLogParseResult | null>(null);
  const [lastAIResult, setLastAIResult] = useState<QuickLogParseResult | null>(null);

  // Compartilhar & Relatórios
  const [isGeneratingShare, setIsGeneratingShare] = useState(false);
  const [shareOutputs, setShareOutputs] = useState<ShareOutputs | null>(null);
  const [shareHasManualEdit, setShareHasManualEdit] = useState(false);

  // Histórico do último rebalanceamento automático (para revisar, manter ou desfazer)
  const [lastRebalance, setLastRebalance] = useState<RebalanceSummary | null>(null);

  // Pop-up de aviso de sobrecarga ao atribuir responsável
  const [pendingOverloadWarning, setPendingOverloadWarning] = useState<{
    taskTitle: string;
    risk: VolunteerAssignmentRisk;
    onConfirmSame: () => void;
    onUseSuggested: (suggestedVolunteerId: string) => void;
  } | null>(null);

  const [toastMessage, setToastMessage] = useState<string | null>(null);

  useEffect(() => {
    try {
      const saved = window.localStorage.getItem(STORAGE_KEY);
      if (saved) {
        const parsed = JSON.parse(saved) as AppState;
        if (parsed && Array.isArray(parsed.tasks) && Array.isArray(parsed.volunteers)) {
          // Garante compatibilidade com estados anteriores salvos no navegador (prioridade, e-mail sintético e metas)
          const normalizedTasks = parsed.tasks.map((t) => ({
            ...t,
            prioridade: t.prioridade ?? 'Média',
            concluidoEmISO:
              t.status === 'concluido'
                ? (t.concluidoEmISO ?? t.ultimaAtualizacao)
                : undefined,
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
            userRole: parsed.userRole === 'voluntario' ? 'voluntario' : 'gestor',
            tasks: normalizedTasks,
            volunteers: volunteersWithEmail,
            goals: Array.isArray(parsed.goals)
              ? parsed.goals
              : createSyntheticGoals(),
            reportHistory: Array.isArray(parsed.reportHistory)
              ? parsed.reportHistory
              : createSyntheticReportHistory(),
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

  const deliveryRecords = useMemo(
    () => buildDeliveryRecords(state.tasks, state.activityLogs),
    [state.tasks, state.activityLogs]
  );

  const goalsProgress = useMemo(
    () => computeAllGoalsProgress(state.goals, deliveryRecords),
    [state.goals, deliveryRecords]
  );

  const goalDeviationCount = useMemo(
    () => goalsProgress.filter((gp) => gp.alertaDesvio).length,
    [goalsProgress]
  );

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
    setIsGoalModalOpen(false);
    setEditingGoal(null);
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

  function commitSaveTask(data: TaskFormData, editingTaskId?: string) {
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
                concluidoEmISO:
                  data.status === 'concluido'
                    ? (task.concluidoEmISO ?? nowISO)
                    : undefined,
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
        concluidoEmISO: data.status === 'concluido' ? nowISO : undefined,
      };
      setState((prev) => ({
        ...prev,
        tasks: [newTask, ...prev.tasks],
      }));
      setActiveTab('oficinas');
      showToast(`Tarefa "${data.titulo}" criada com prioridade ${data.prioridade}.`);
    }
  }

  function handleSaveTask(data: TaskFormData, editingTaskId?: string) {
    if (data.status !== 'concluido' && data.responsavelId) {
      const risk = checkVolunteerAssignmentRisk(
        data.responsavelId,
        data.horasEstimadas,
        data.eixo,
        state.volunteers,
        state.tasks,
        editingTaskId
      );
      if (risk) {
        setPendingOverloadWarning({
          taskTitle: data.titulo,
          risk,
          onConfirmSame: () => {
            commitSaveTask(data, editingTaskId);
            setPendingOverloadWarning(null);
          },
          onUseSuggested: (suggestedVolunteerId) => {
            commitSaveTask({ ...data, responsavelId: suggestedVolunteerId }, editingTaskId);
            setPendingOverloadWarning(null);
          },
        });
        return;
      }
    }

    commitSaveTask(data, editingTaskId);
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
          ? {
              ...task,
              status: newStatus,
              ultimaAtualizacao: nowISO,
              concluidoEmISO:
                newStatus === 'concluido'
                  ? (task.concluidoEmISO ?? nowISO)
                  : undefined,
            }
          : task
      ),
    }));
  }

  function commitChangeAssignee(taskId: string, volunteerId: string | null) {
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

  function handleChangeAssignee(taskId: string, volunteerId: string | null) {
    const targetTask = state.tasks.find((t) => t.id === taskId);
    if (
      targetTask &&
      targetTask.status !== 'concluido' &&
      volunteerId &&
      volunteerId !== targetTask.responsavelId
    ) {
      const risk = checkVolunteerAssignmentRisk(
        volunteerId,
        targetTask.horasEstimadas,
        targetTask.eixo,
        state.volunteers,
        state.tasks,
        taskId
      );
      if (risk) {
        setPendingOverloadWarning({
          taskTitle: targetTask.titulo,
          risk,
          onConfirmSame: () => {
            commitChangeAssignee(taskId, volunteerId);
            setPendingOverloadWarning(null);
          },
          onUseSuggested: (suggestedVolunteerId) => {
            commitChangeAssignee(taskId, suggestedVolunteerId);
            setPendingOverloadWarning(null);
          },
        });
        return;
      }
    }

    commitChangeAssignee(taskId, volunteerId);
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

  // Controle de perfil e CRUD de Metas (exclusivo Gestor)
  function handleChangeRole(newRole: UserRole) {
    setState((prev) => ({ ...prev, userRole: newRole }));
    showToast(
      newRole === 'gestor'
        ? 'Perfil Gestor ativo: criação, edição e exclusão de metas habilitadas.'
        : 'Perfil Voluntário ativo: visualização de metas em modo leitura.'
    );
  }

  function handleOpenNewGoal() {
    if (!canManageGoals(state.userRole)) {
      showToast('Apenas o perfil Gestor pode criar metas.');
      return;
    }
    setEditingGoal(null);
    setIsGoalModalOpen(true);
  }

  function handleOpenEditGoal(goal: Goal) {
    if (!canManageGoals(state.userRole)) {
      showToast('Apenas o perfil Gestor pode editar metas.');
      return;
    }
    setEditingGoal(goal);
    setIsGoalModalOpen(true);
  }

  function handleSaveGoal(
    input: GoalInput,
    editingGoalId?: string
  ): { ok: boolean; error?: string } {
    const nowMs = Date.now();
    const res = editingGoalId
      ? updateGoal(state.goals, editingGoalId, input, state.userRole, nowMs)
      : createGoal(state.goals, input, state.userRole, nowMs);

    if (!res.ok) {
      return { ok: false, error: res.error };
    }

    setState((prev) => ({
      ...prev,
      goals: res.goals,
      lgpdHistory:
        res.lgpd && res.lgpd.redactedItems.length > 0
          ? [...res.lgpd.redactedItems, ...prev.lgpdHistory]
          : prev.lgpdHistory,
    }));

    showToast(
      editingGoalId
        ? `Meta "${res.goal?.titulo ?? input.titulo}" atualizada.`
        : `Meta "${res.goal?.titulo ?? input.titulo}" criada com sucesso.`
    );
    return { ok: true };
  }

  function handleDeleteGoal(goalId: string) {
    const target = state.goals.find((g) => g.id === goalId);
    const res = deleteGoal(state.goals, goalId, state.userRole);
    if (!res.ok) {
      showToast(res.error);
      return;
    }
    setState((prev) => ({
      ...prev,
      goals: res.goals,
    }));
    if (target) {
      showToast(`Meta "${target.titulo}" excluída.`);
    }
  }

  function handleSaveMonitoringSnapshot(
    summary: MonitoringReportSummary,
    eixo: Eixo | 'todos',
    periodoLabel: string
  ) {
    const nowMs = Date.now();
    const entry: ReportHistoryEntry = {
      id: `rep-snap-${nowMs}`,
      geradoEmISO: new Date(nowMs).toISOString(),
      titulo: 'Consolidado do Painel de Monitoramento de Metas',
      canal: 'monitoramento_gestao',
      periodoLabel,
      eixoFiltro: eixo,
      resumoNumerico: {
        totalEntregas: summary.totalEntregas,
        totalAtendimentos: summary.totalAtendimentos,
        taxaNoPrazoPct: summary.taxaConclusaoNoPrazo,
        metasBatidas: summary.metasBatidas,
        totalMetas: summary.totalMetasFiltradas,
      },
    };

    setState((prev) => ({
      ...prev,
      reportHistory: [entry, ...prev.reportHistory],
    }));
    showToast('Resumo consolidado salvo no Histórico de Relatórios.');
  }

  function handleRecordReportCopy(
    channel: Extract<
      ReportChannel,
      | 'boletim_executivo'
      | 'comunitario_whatsapp'
      | 'comunitario_instagram'
      | 'pdf_download'
      | 'email_pdf'
    >
  ) {
    const nowMs = Date.now();
    const startStr = toLocalYMD(nowMs - 7 * 24 * 60 * 60 * 1000);
    const endStr = toLocalYMD(nowMs + 7 * 24 * 60 * 60 * 1000);
    const summary = computeMonitoringSummary(deliveryRecords, goalsProgress, {
      eixo: 'todos',
      dataInicio: startStr,
      dataFim: endStr,
    });

    const titleByChannel: Record<typeof channel, string> = {
      boletim_executivo: 'Boletim Executivo Copiado — Apoiadores e Parceiros',
      comunitario_whatsapp: 'Divulgação Comunitária Copiada (WhatsApp)',
      comunitario_instagram: 'Divulgação Comunitária Copiada (Instagram)',
      pdf_download: 'Relatório de Impacto e Metas Exportado em PDF',
      email_pdf: 'Relatório PDF Enviado por E-mail (Equipe / Parceiros)',
    };

    const entry: ReportHistoryEntry = {
      id: `rep-copy-${nowMs}`,
      geradoEmISO: new Date(nowMs).toISOString(),
      titulo: titleByChannel[channel],
      canal: channel,
      periodoLabel: 'Ciclo Semanal Vigente',
      eixoFiltro: 'todos',
      resumoNumerico: {
        totalEntregas: summary.totalEntregas,
        totalAtendimentos: summary.totalAtendimentos,
        taxaNoPrazoPct: summary.taxaConclusaoNoPrazo,
        metasBatidas: summary.metasBatidas,
        totalMetas: summary.totalMetasFiltradas,
      },
    };

    setState((prev) => ({
      ...prev,
      reportHistory: [entry, ...prev.reportHistory],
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

  // Passo 1: IA analisa o texto e gera proposta editável para revisão humana (não altera o Kanban ainda)
  async function handleSubmitQuickAI(rawText: string) {
    setIsProcessingAI(true);
    try {
      const result = await parseQuickLog(rawText, state.tasks, state.volunteers);
      setPendingAIProposal(result);
      setLastAIResult(null);
      showToast('Sugestão da IA pronta! Revise ou edite os campos abaixo antes de enviar ao Kanban.');
    } finally {
      setIsProcessingAI(false);
    }
  }

  // Passo 2A: Humano aceita (com ou sem edições manuais) e envia para o Kanban
  function handleConfirmAIProposal(confirmed: ConfirmedAIProposal) {
    const result = confirmed.originalResult;
    const nowMs = Date.now();
    const nowISO = new Date(nowMs).toISOString();

    let nextTasks: Task[] = [...state.tasks];
    const acoesExecutadas: string[] = [];

    if (
      confirmed.applyTaskUpdate &&
      result.tarefaAtualizadaId &&
      confirmed.updatedTaskStatus
    ) {
      const nextStatus = confirmed.updatedTaskStatus;
      nextTasks = nextTasks.map((task) =>
        task.id === result.tarefaAtualizadaId
          ? {
              ...task,
              status: nextStatus,
              ultimaAtualizacao: nowISO,
              concluidoEmISO:
                nextStatus === 'concluido'
                  ? (task.concluidoEmISO ?? nowISO)
                  : task.concluidoEmISO,
            }
          : task
      );
      acoesExecutadas.push(
        `Atualizou "${result.tarefaAtualizadaTitulo}" para ${
          nextStatus === 'concluido'
            ? 'Concluído'
            : nextStatus === 'em_andamento'
              ? 'Em Andamento'
              : 'A Fazer'
        }`
      );
    }

    if (confirmed.tasksToCreate.length > 0) {
      const created: Task[] = confirmed.tasksToCreate.map((draft, index) => ({
        id: `task-ia-${nowMs}-${index}`,
        titulo: draft.titulo,
        descricao: draft.descricao,
        eixo: draft.eixo,
        prioridade: draft.prioridade,
        status: draft.status,
        responsavelId: draft.responsavelId,
        horasEstimadas: draft.horasEstimadas,
        prazoISO: new Date(
          nowMs + draft.prazoHoras * 60 * 60 * 1000
        ).toISOString(),
        beneficiariosImpactados: draft.beneficiariosImpactados,
        criadoPorIA: true,
        ultimaAtualizacao: nowISO,
        concluidoEmISO: draft.status === 'concluido' ? nowISO : undefined,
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
      completedTaskId:
        confirmed.applyTaskUpdate && confirmed.updatedTaskStatus === 'concluido'
          ? result.tarefaAtualizadaId
          : null,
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

    setPendingAIProposal(null);
    setLastAIResult({
      ...result,
      explicacaoIA:
        acoesExecutadas.length > 0
          ? `Confirmado e enviado ao Kanban: ${acoesExecutadas.join(' • ')}.`
          : result.explicacaoIA,
    });
    showToast(
      acoesExecutadas.length > 0
        ? `Enviado ao Kanban: ${acoesExecutadas.join(' • ')}`
        : 'Registro confirmado no Kanban!'
    );
  }

  // Passo 2B: Humano cancela o rascunho da IA sem alterar o Kanban
  function handleCancelAIProposal() {
    setPendingAIProposal(null);
    showToast('Sugestão da IA cancelada — nenhuma alteração foi feita no Kanban.');
  }

  return (
    <div className="min-h-screen flex flex-col bg-[#F8FAFC] text-[#0F172A]">
      <TopNavHeader
        activeTab={activeTab}
        userRole={state.userRole}
        onSelectTab={setActiveTab}
        onChangeRole={handleChangeRole}
        criticalAlertsCount={criticalAlerts.length}
        goalDeviationCount={goalDeviationCount}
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
            onGoToGoals={() => setActiveTab('metas')}
            onGoToShare={() => setActiveTab('compartilhar')}
          />
        )}

        {activeTab === 'oficinas' && (
          <div className="space-y-6">
            <CriticalAlertsBanner
              alerts={criticalAlerts}
              onResolveAlert={handleResolveAlert}
            />
            <KanbanBoard
              tasks={state.tasks}
              volunteers={state.volunteers}
              volunteersWithLoad={volunteersWithLoad}
              selectedEixo={selectedEixo}
              selectedPriority={selectedPriority}
              showQuickAI={showQuickAI}
              isProcessingAI={isProcessingAI}
              pendingAIProposal={pendingAIProposal}
              lastAIResult={lastAIResult}
              onSelectEixo={setSelectedEixo}
              onSelectPriority={setSelectedPriority}
              onToggleQuickAI={() => setShowQuickAI((prev) => !prev)}
              onSubmitQuickAI={handleSubmitQuickAI}
              onConfirmAIProposal={handleConfirmAIProposal}
              onCancelAIProposal={handleCancelAIProposal}
              onOpenNewTask={handleOpenNewTask}
              onOpenEditTask={handleOpenEditTask}
              onDeleteTask={handleDeleteTask}
              onChangeStatus={handleChangeStatus}
              onChangeAssignee={handleChangeAssignee}
              onChangePriority={handleChangePriority}
            />
          </div>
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

        {activeTab === 'metas' && (
          <GoalsMonitoringView
            userRole={state.userRole}
            goalsProgress={goalsProgress}
            deliveryRecords={deliveryRecords}
            reportHistory={state.reportHistory}
            onSwitchRole={handleChangeRole}
            onOpenNewGoal={handleOpenNewGoal}
            onOpenEditGoal={handleOpenEditGoal}
            onDeleteGoal={handleDeleteGoal}
            onSaveMonitoringSnapshot={handleSaveMonitoringSnapshot}
          />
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
              eixosBreakdown: EIXO_LIST.map((eixoMeta) => {
                const eixoTasks = state.tasks.filter((t) => t.eixo === eixoMeta.id);
                return {
                  eixo: eixoMeta.id,
                  eixoLabel: eixoMeta.shortLabel,
                  concluido: eixoTasks.filter((t) => t.status === 'concluido').length,
                  total: eixoTasks.length,
                  beneficiarios: eixoTasks.reduce(
                    (acc, t) => acc + t.beneficiariosImpactados,
                    0
                  ),
                };
              }),
              goalsSummary: (() => {
                const totalMetas = goalsProgress.length;
                const metasBatidas = goalsProgress.filter(
                  (g) => g.status === 'Meta Batida'
                ).length;
                const metasEmDesvio = goalsProgress.filter((g) => g.alertaDesvio).length;
                const onTimeCount = deliveryRecords.filter((r) => r.noPrazo).length;
                const taxaConclusaoNoPrazo =
                  deliveryRecords.length > 0
                    ? Math.round((onTimeCount / deliveryRecords.length) * 100)
                    : 100;
                return {
                  totalMetas,
                  metasBatidas,
                  metasEmDesvio,
                  taxaConclusaoNoPrazo,
                  items: goalsProgress.map((gp) => ({
                    titulo: gp.goal.titulo,
                    eixoLabel: EIXOS_META[gp.goal.eixo].shortLabel,
                    atual: gp.atual,
                    meta: gp.meta,
                    unidade: gp.goal.unidade,
                    progressoPercentual: gp.progressoPercentual,
                    status: gp.status,
                    alertaDesvio: gp.alertaDesvio,
                  })),
                };
              })(),
              teamSummary: {
                totalVoluntarios: state.volunteers.length,
                sobrecarregados: volunteersWithLoad.filter(
                  (v) => v.statusCarga === 'sobrecarregado'
                ).length,
                tarefasAtrasadas: criticalAlerts.filter(
                  (a) => a.tipo === 'prazo_critico'
                ).length,
                tarefasSemResponsavel: state.tasks.filter(
                  (t) => t.status !== 'concluido' && t.responsavelId === null
                ).length,
                tarefasPrioridadeAltaPendentes: state.tasks.filter(
                  (t) => t.status !== 'concluido' && t.prioridade === 'Alta'
                ).length,
                voluntarios: volunteersWithLoad.map((v) => ({
                  nome: v.nome,
                  papel: v.papel,
                  horasSemanais: v.horasSemanais,
                  limiteHoras: v.limiteHoras,
                  tarefasAtivas: v.tarefasAtivas,
                  statusCarga: v.statusCarga,
                })),
                alertasAtivos: criticalAlerts.map((a) => ({
                  titulo: a.titulo,
                  severidade: a.severidade,
                  mensagem: a.mensagem,
                })),
                tarefasResumo: state.tasks.map((t) => ({
                  titulo: t.titulo,
                  eixoLabel: EIXOS_META[t.eixo].shortLabel,
                  status: t.status,
                  prioridade: t.prioridade,
                  responsavelNome:
                    state.volunteers.find((v) => v.id === t.responsavelId)?.nome ??
                    'Sem responsável',
                  horasEstimadas: t.horasEstimadas,
                })),
              },
            }}
            hasManualEdit={shareHasManualEdit}
            onManualEdit={() => setShareHasManualEdit(true)}
            onRegenerate={() => void refreshShareOutputs(true)}
            onRecordReportCopy={handleRecordReportCopy}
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
        volunteers={volunteersWithLoad}
        onClose={() => setIsTaskModalOpen(false)}
        onSave={handleSaveTask}
      />

      <AddVolunteerModal
        isOpen={isVolunteerModalOpen}
        onClose={() => setIsVolunteerModalOpen(false)}
        onAdd={handleAddVolunteer}
      />

      <GoalFormModal
        isOpen={isGoalModalOpen}
        editingGoal={editingGoal}
        onClose={() => setIsGoalModalOpen(false)}
        onSave={handleSaveGoal}
      />

      <OverloadWarningModal
        isOpen={pendingOverloadWarning !== null}
        taskTitle={pendingOverloadWarning?.taskTitle ?? ''}
        risk={pendingOverloadWarning?.risk ?? null}
        onConfirmSame={() => pendingOverloadWarning?.onConfirmSame()}
        onUseSuggested={(suggestedId) =>
          pendingOverloadWarning?.onUseSuggested(suggestedId)
        }
        onCancel={() => setPendingOverloadWarning(null)}
      />
    </div>
  );
}
