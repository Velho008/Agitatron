import { sanitizeLGPD } from './lgpd';
import type {
  ActivityLogEntry,
  DeliveryRecord,
  Eixo,
  Goal,
  GoalInput,
  GoalMetricUnit,
  GoalProgress,
  GoalStatus,
  LGPDSanitizationResult,
  MonitoringFilters,
  MonitoringReportSummary,
  Task,
  UserRole,
} from '../types/cuidasimples';

const VALID_EIXOS = new Set<Eixo>([
  'educacao_infantil',
  'cultura_esporte',
  'autonomia_renda',
]);

const VALID_UNITS = new Set<GoalMetricUnit>(['entregas', 'atendimentos']);

export const EMPTY_PERIOD_MESSAGE = 'Nenhum registro encontrado para o período';

export type GoalMutationResult =
  | {
      ok: true;
      goals: Goal[];
      goal?: Goal;
      lgpd?: LGPDSanitizationResult;
    }
  | {
      ok: false;
      goals: Goal[];
      error: string;
    };

export interface ParsedYMD {
  year: number;
  month: number;
  day: number;
}

/**
 * Valida uma string de data no formato estrito YYYY-MM-DD (calendário real).
 */
export function parseValidYMD(dateStr: string): ParsedYMD | null {
  if (typeof dateStr !== 'string') return null;
  const trimmed = dateStr.trim();
  const match = /^(\d{4})-(\d{2})-(\d{2})$/.exec(trimmed);
  if (!match) return null;

  const year = Number(match[1]);
  const month = Number(match[2]);
  const day = Number(match[3]);

  if (month < 1 || month > 12 || day < 1 || day > 31) return null;

  const candidate = new Date(year, month - 1, day);
  if (
    candidate.getFullYear() !== year ||
    candidate.getMonth() !== month - 1 ||
    candidate.getDate() !== day
  ) {
    return null;
  }

  return { year, month, day };
}

/**
 * Converte YYYY-MM-DD para o início do dia local (00:00:00.000).
 */
export function getDayStartMs(dateStr: string): number | null {
  const parsed = parseValidYMD(dateStr);
  if (!parsed) return null;
  return new Date(parsed.year, parsed.month - 1, parsed.day, 0, 0, 0, 0).getTime();
}

/**
 * Converte YYYY-MM-DD para o fim do dia local (23:59:59.999).
 */
export function getDayEndMs(dateStr: string): number | null {
  const parsed = parseValidYMD(dateStr);
  if (!parsed) return null;
  return new Date(parsed.year, parsed.month - 1, parsed.day, 23, 59, 59, 999).getTime();
}

/**
 * Formata YYYY-MM-DD para DD/MM/AAAA sem deslocamento de fuso horário.
 */
export function formatYMDToBR(dateStr: string): string {
  const parsed = parseValidYMD(dateStr);
  if (!parsed) return dateStr;
  const d = String(parsed.day).padStart(2, '0');
  const m = String(parsed.month).padStart(2, '0');
  return `${d}/${m}/${parsed.year}`;
}

/**
 * Converte um timestamp ISO ou milissegundos para YYYY-MM-DD local.
 */
export function toLocalYMD(dateInput: number | Date = Date.now()): string {
  const d = typeof dateInput === 'number' ? new Date(dateInput) : dateInput;
  const year = d.getFullYear();
  const month = String(d.getMonth() + 1).padStart(2, '0');
  const day = String(d.getDate()).padStart(2, '0');
  return `${year}-${month}-${day}`;
}

/**
 * Verifica permissão de escrita em metas (exclusivo do perfil Gestor).
 */
export function canManageGoals(role: UserRole): boolean {
  return role === 'gestor';
}

/**
 * Valida todos os campos e invariantes obrigatórias de uma meta antes de qualquer alteração de estado:
 * - Perfil deve ser 'gestor'
 * - título não vazio (higienizado via sanitizeLGPD)
 * - eixo válido
 * - valor_alvo >= 1 (rejeita 0, negativos, NaN e valores não numéricos)
 * - data_fim >= data_inicio (ambas datas válidas YYYY-MM-DD)
 */
export function validateGoalInput(
  input: GoalInput,
  role: UserRole = 'gestor'
):
  | {
      ok: true;
      normalized: {
        titulo: string;
        eixo: Eixo;
        valor_alvo: number;
        data_inicio: string;
        data_fim: string;
        unidade: GoalMetricUnit;
      };
      lgpd: LGPDSanitizationResult;
    }
  | { ok: false; error: string } {
  if (!canManageGoals(role)) {
    return {
      ok: false,
      error: 'Apenas o perfil Gestor pode criar, editar ou excluir metas.',
    };
  }

  if (!input || typeof input !== 'object') {
    return {
      ok: false,
      error: 'Dados da meta inválidos.',
    };
  }

  const rawTitle = typeof input.titulo === 'string' ? input.titulo.trim() : '';
  if (!rawTitle) {
    return {
      ok: false,
      error: 'Informe um título válido para a meta.',
    };
  }

  if (!VALID_EIXOS.has(input.eixo)) {
    return {
      ok: false,
      error: 'Selecione um eixo de atuação válido.',
    };
  }

  if (
    typeof input.valor_alvo !== 'number' ||
    !Number.isFinite(input.valor_alvo) ||
    input.valor_alvo < 1
  ) {
    return {
      ok: false,
      error: 'O valor-alvo da meta deve ser um número maior ou igual a 1.',
    };
  }

  const startMs = getDayStartMs(input.data_inicio);
  const endMs = getDayEndMs(input.data_fim);

  if (startMs === null || endMs === null) {
    return {
      ok: false,
      error: 'Informe datas de início e fim válidas no formato AAAA-MM-DD.',
    };
  }

  if (endMs < startMs) {
    return {
      ok: false,
      error: 'A data de fim não pode ser anterior à data de início da meta.',
    };
  }

  const unidade: GoalMetricUnit =
    input.unidade && VALID_UNITS.has(input.unidade) ? input.unidade : 'entregas';

  const lgpd = sanitizeLGPD(rawTitle);

  return {
    ok: true,
    normalized: {
      titulo: lgpd.sanitizedText,
      eixo: input.eixo,
      valor_alvo: input.valor_alvo,
      data_inicio: input.data_inicio.trim(),
      data_fim: input.data_fim.trim(),
      unidade,
    },
    lgpd,
  };
}

/**
 * Cria uma nova meta preservando integralmente o estado anterior caso qualquer invariante falhe.
 */
export function createGoal(
  currentGoals: Goal[],
  input: GoalInput,
  role: UserRole = 'gestor',
  nowMs: number = Date.now()
): GoalMutationResult {
  const validation = validateGoalInput(input, role);
  if (!validation.ok) {
    return {
      ok: false,
      goals: currentGoals,
      error: validation.error,
    };
  }

  const nowISO = new Date(nowMs).toISOString();
  const newGoal: Goal = {
    id: `goal-${nowMs}-${currentGoals.length + 1}`,
    ...validation.normalized,
    criadoEmISO: nowISO,
    atualizadoEmISO: nowISO,
  };

  return {
    ok: true,
    goals: [newGoal, ...currentGoals],
    goal: newGoal,
    lgpd: validation.lgpd,
  };
}

/**
 * Atualiza uma meta existente preservando o estado anterior caso a entrada ou permissão seja inválida.
 */
export function updateGoal(
  currentGoals: Goal[],
  goalId: string,
  input: GoalInput,
  role: UserRole = 'gestor',
  nowMs: number = Date.now()
): GoalMutationResult {
  const validation = validateGoalInput(input, role);
  if (!validation.ok) {
    return {
      ok: false,
      goals: currentGoals,
      error: validation.error,
    };
  }

  const targetIndex = currentGoals.findIndex((g) => g.id === goalId);
  if (targetIndex === -1) {
    return {
      ok: false,
      goals: currentGoals,
      error: 'Meta não encontrada para edição.',
    };
  }

  const nowISO = new Date(nowMs).toISOString();
  const existing = currentGoals[targetIndex];
  const updatedGoal: Goal = {
    ...existing,
    ...validation.normalized,
    atualizadoEmISO: nowISO,
  };

  const nextGoals = currentGoals.map((g, idx) =>
    idx === targetIndex ? updatedGoal : g
  );

  return {
    ok: true,
    goals: nextGoals,
    goal: updatedGoal,
    lgpd: validation.lgpd,
  };
}

/**
 * Exclui uma meta existente (permitido apenas ao perfil Gestor).
 */
export function deleteGoal(
  currentGoals: Goal[],
  goalId: string,
  role: UserRole = 'gestor'
): GoalMutationResult {
  if (!canManageGoals(role)) {
    return {
      ok: false,
      goals: currentGoals,
      error: 'Apenas o perfil Gestor pode criar, editar ou excluir metas.',
    };
  }

  const exists = currentGoals.some((g) => g.id === goalId);
  if (!exists) {
    return {
      ok: false,
      goals: currentGoals,
      error: 'Meta não encontrada para exclusão.',
    };
  }

  return {
    ok: true,
    goals: currentGoals.filter((g) => g.id !== goalId),
  };
}

/**
 * Constrói a lista unificada de entregas/atendimentos concluídos a partir das tarefas do Kanban
 * e dos registros concluídos via IA (evitando dupla contagem quando um log concluiu uma tarefa existente).
 */
export function buildDeliveryRecords(
  tasks: Task[],
  activityLogs: ActivityLogEntry[] = []
): DeliveryRecord[] {
  const records: DeliveryRecord[] = [];

  for (const task of tasks) {
    if (task.status !== 'concluido') continue;
    const completedISO = task.concluidoEmISO ?? task.ultimaAtualizacao;
    const completedMs = new Date(completedISO).getTime();
    const deadlineMs = new Date(task.prazoISO).getTime();
    const noPrazo =
      Number.isFinite(completedMs) && Number.isFinite(deadlineMs)
        ? completedMs <= deadlineMs
        : true;

    records.push({
      id: `rec-task-${task.id}`,
      titulo: task.titulo,
      eixo: task.eixo,
      dataISO: completedISO,
      prazoISO: task.prazoISO,
      noPrazo,
      entregas: 1,
      atendimentos: Math.max(0, task.beneficiariosImpactados || 0),
      origem: 'kanban',
    });
  }

  for (const log of activityLogs) {
    // Se este log já moveu uma tarefa do Kanban para 'concluido', ela já consta acima
    if (log.completedTaskId) continue;

    records.push({
      id: `rec-log-${log.id}`,
      titulo: log.resumoLimpo,
      eixo: log.eixo,
      dataISO: log.timestampISO,
      prazoISO: log.timestampISO,
      noPrazo: true,
      entregas: 1,
      atendimentos: Math.max(0, log.beneficiariosSomados || 0),
      origem: 'registro_ia',
    });
  }

  return records.sort(
    (a, b) => new Date(b.dataISO).getTime() - new Date(a.dataISO).getTime()
  );
}

/**
 * Cálculo puro das métricas e invariantes do termômetro de uma meta:
 * - meta >= 1
 * - atual >= 0
 * - faltante = max(0, meta - atual)
 * - progressoPercentual = (atual / meta) * 100
 * - progressoBarra = min(100, progressoPercentual)
 * - status = 'Meta Batida' se atual >= meta, senão 'Em Andamento'
 */
export function calculateGoalMetrics(
  meta: number,
  rawAtual: number
): {
  atual: number;
  meta: number;
  faltante: number;
  excedente: number;
  progressoPercentual: number;
  progressoBarra: number;
  status: GoalStatus;
} {
  if (!Number.isFinite(meta) || meta < 1) {
    throw new Error('Invariante violada: valor-alvo da meta deve ser >= 1.');
  }
  if (!Number.isFinite(rawAtual) || rawAtual < 0) {
    throw new Error('Invariante violada: valor atual não pode ser negativo.');
  }

  const atual = rawAtual;
  const faltante = Math.max(0, meta - atual);
  const excedente = Math.max(0, atual - meta);
  const progressoPercentual = Number(((atual / meta) * 100).toFixed(1));
  const progressoBarra = Math.min(100, Math.max(0, progressoPercentual));
  const status: GoalStatus = atual >= meta ? 'Meta Batida' : 'Em Andamento';

  return {
    atual,
    meta,
    faltante,
    excedente,
    progressoPercentual,
    progressoBarra,
    status,
  };
}

/**
 * Vincula automaticamente os registros concluídos no período [data_inicio, data_fim]
 * ao eixo da meta, calculando termômetro e alerta de desvio (>50% prazo decorrido e <40% atingido).
 */
export function computeGoalProgress(
  goal: Goal,
  records: DeliveryRecord[],
  nowMs: number = Date.now()
): GoalProgress {
  const startMs = getDayStartMs(goal.data_inicio) ?? 0;
  const endMs = getDayEndMs(goal.data_fim) ?? Number.MAX_SAFE_INTEGER;

  const matchingRecords = records.filter((rec) => {
    if (rec.eixo !== goal.eixo) return false;
    const recMs = new Date(rec.dataISO).getTime();
    return Number.isFinite(recMs) && recMs >= startMs && recMs <= endMs;
  });

  const rawAtual = matchingRecords.reduce((sum, rec) => {
    const increment =
      goal.unidade === 'atendimentos'
        ? Math.max(0, rec.atendimentos)
        : Math.max(0, rec.entregas);
    return sum + increment;
  }, 0);

  const metrics = calculateGoalMetrics(goal.valor_alvo, rawAtual);

  const totalDurationMs = Math.max(1, endMs - startMs);
  let prazoDecorridoPct = 0;
  if (nowMs >= endMs) {
    prazoDecorridoPct = 100;
  } else if (nowMs > startMs) {
    prazoDecorridoPct = Number(
      (((nowMs - startMs) / totalDurationMs) * 100).toFixed(1)
    );
  }

  const alertaDesvio =
    metrics.status !== 'Meta Batida' &&
    prazoDecorridoPct > 50 &&
    metrics.progressoPercentual < 40;

  return {
    goal,
    ...metrics,
    prazoDecorridoPct,
    alertaDesvio,
    registrosVinculados: matchingRecords.length,
  };
}

/**
 * Calcula o progresso em tempo real para todas as metas cadastradas.
 */
export function computeAllGoalsProgress(
  goals: Goal[],
  records: DeliveryRecord[],
  nowMs: number = Date.now()
): GoalProgress[] {
  return goals.map((goal) => computeGoalProgress(goal, records, nowMs));
}

/**
 * Consolida os indicadores do Painel Geral de Monitoramento de Relatórios com filtros por eixo e período.
 * Garante proteção total contra divisão por zero quando não há entregas no período filtrado.
 */
export function computeMonitoringSummary(
  records: DeliveryRecord[],
  goalsProgress: GoalProgress[],
  filters: MonitoringFilters
): MonitoringReportSummary {
  const filterStartMs = filters.dataInicio ? getDayStartMs(filters.dataInicio) : null;
  const filterEndMs = filters.dataFim ? getDayEndMs(filters.dataFim) : null;

  // Se o filtro de período tiver fim anterior ao início, nenhum registro se enquadra
  const isInvertedRange =
    filterStartMs !== null && filterEndMs !== null && filterEndMs < filterStartMs;

  const registrosFiltrados = isInvertedRange
    ? []
    : records.filter((rec) => {
        if (filters.eixo !== 'todos' && rec.eixo !== filters.eixo) return false;
        const recMs = new Date(rec.dataISO).getTime();
        if (!Number.isFinite(recMs)) return false;
        if (filterStartMs !== null && recMs < filterStartMs) return false;
        if (filterEndMs !== null && recMs > filterEndMs) return false;
        return true;
      });

  const metasFiltradas = isInvertedRange
    ? []
    : goalsProgress.filter((gp) => {
        if (filters.eixo !== 'todos' && gp.goal.eixo !== filters.eixo) return false;
        const gStart = getDayStartMs(gp.goal.data_inicio);
        const gEnd = getDayEndMs(gp.goal.data_fim);
        if (gStart === null || gEnd === null) return true;
        if (filterStartMs !== null && gEnd < filterStartMs) return false;
        if (filterEndMs !== null && gStart > filterEndMs) return false;
        return true;
      });

  const totalEntregas = registrosFiltrados.reduce(
    (sum, rec) => sum + Math.max(0, rec.entregas),
    0
  );
  const totalAtendimentos = registrosFiltrados.reduce(
    (sum, rec) => sum + Math.max(0, rec.atendimentos),
    0
  );
  const entregasNoPrazo = registrosFiltrados.reduce(
    (sum, rec) => sum + (rec.noPrazo ? Math.max(0, rec.entregas) : 0),
    0
  );

  const metasBatidas = metasFiltradas.filter(
    (gp) => gp.status === 'Meta Batida'
  ).length;
  const metasEmAndamento = metasFiltradas.filter(
    (gp) => gp.status === 'Em Andamento'
  ).length;
  const metasEmDesvio = metasFiltradas.filter((gp) => gp.alertaDesvio).length;

  if (totalEntregas === 0) {
    return {
      totalEntregas: 0,
      totalAtendimentos: 0,
      entregasNoPrazo: 0,
      taxaConclusaoNoPrazo: 0,
      metasBatidas,
      metasEmAndamento,
      metasEmDesvio,
      totalMetasFiltradas: metasFiltradas.length,
      periodoVazio: true,
      mensagemPeriodoVazio: EMPTY_PERIOD_MESSAGE,
      registrosFiltrados: [],
    };
  }

  const taxaConclusaoNoPrazo = Number(
    ((entregasNoPrazo / totalEntregas) * 100).toFixed(1)
  );

  return {
    totalEntregas,
    totalAtendimentos,
    entregasNoPrazo,
    taxaConclusaoNoPrazo,
    metasBatidas,
    metasEmAndamento,
    metasEmDesvio,
    totalMetasFiltradas: metasFiltradas.length,
    periodoVazio: false,
    mensagemPeriodoVazio: null,
    registrosFiltrados,
  };
}
