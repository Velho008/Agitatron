import { BUSINESS_RULES, EIXOS_META } from '@/data/syntheticData';
import { sanitizeLGPD } from '@/lib/lgpd';
import {
  ActivityLogEntry,
  CriticalAlert,
  Eixo,
  LGPDRedactedItem,
  NewTaskProposal,
  QuickLogParseResult,
  ShareOutputs,
  Task,
  TaskPriority,
  TaskStatus,
  Volunteer,
  VolunteerWithLoad,
} from '@/types/cuidasimples';

export { sanitizeLGPD };

export const PRIORITY_ORDER: Record<TaskPriority, number> = {
  Alta: 0,
  Média: 1,
  Baixa: 2,
};

/**
 * Ordena tarefas colocando prioridade Alta no topo, seguida por Média e Baixa,
 * e desempatando pelo prazo mais próximo.
 */
export function sortTasksByPriority(tasks: Task[]): Task[] {
  return [...tasks].sort((a, b) => {
    const prioA = PRIORITY_ORDER[a.prioridade ?? 'Média'];
    const prioB = PRIORITY_ORDER[b.prioridade ?? 'Média'];
    if (prioA !== prioB) return prioA - prioB;
    return new Date(a.prazoISO).getTime() - new Date(b.prazoISO).getTime();
  });
}

/**
 * Calcula horas restantes até o prazo de uma tarefa.
 */
export function getRemainingHours(prazoISO: string, nowMs: number = Date.now()): number {
  const diffMs = new Date(prazoISO).getTime() - nowMs;
  return Math.round(diffMs / (1000 * 60 * 60));
}

/**
 * Formata o prazo restante em português humano simples.
 */
export function formatDeadlineLabel(prazoISO: string, nowMs: number = Date.now()): string {
  const hours = getRemainingHours(prazoISO, nowMs);
  if (hours < 0) {
    return `Atrasado há ${Math.abs(hours)}h`;
  }
  if (hours <= 12) {
    return 'Vence hoje';
  }
  if (hours < 24) {
    return `Vence em ${hours}h`;
  }
  const days = Math.ceil(hours / 24);
  if (days === 1) return 'Amanhã';
  if (hours < BUSINESS_RULES.SLA_PRAZO_CRITICO_HORAS) {
    return `Vence em ${hours}h`;
  }
  return `Em ${days} dias`;
}

/**
 * Calcula a carga real semanal de cada voluntário com base nas tarefas ativas.
 */
export function computeVolunteerMetrics(
  volunteers: Volunteer[],
  tasks: Task[]
): VolunteerWithLoad[] {
  return volunteers.map((volunteer) => {
    const activeTasks = tasks.filter(
      (task) => task.responsavelId === volunteer.id && task.status !== 'concluido'
    );
    const horasSemanais = activeTasks.reduce((sum, task) => sum + task.horasEstimadas, 0);
    const tarefasAtivas = activeTasks.length;

    let statusCarga: VolunteerWithLoad['statusCarga'] = 'saudavel';
    if (
      horasSemanais > volunteer.limiteHoras ||
      tarefasAtivas > volunteer.limiteTarefas
    ) {
      statusCarga = 'sobrecarregado';
    } else if (
      horasSemanais >= volunteer.limiteHoras - 2 ||
      tarefasAtivas === volunteer.limiteTarefas
    ) {
      statusCarga = 'atencao';
    }

    return {
      ...volunteer,
      horasSemanais,
      tarefasAtivas,
      statusCarga,
    };
  });
}

/**
 * Seleciona o melhor voluntário disponível para receber uma tarefa mantendo todos no limite saudável.
 */
export function findBestAvailableVolunteer(
  eixo: Eixo,
  horasTarefa: number,
  volunteersWithLoad: VolunteerWithLoad[],
  excludeVolunteerId?: string
): VolunteerWithLoad | null {
  const candidates = volunteersWithLoad.filter((v) => {
    if (excludeVolunteerId && v.id === excludeVolunteerId) return false;
    const fitsHours = v.horasSemanais + horasTarefa <= v.limiteHoras;
    const fitsTasks = v.tarefasAtivas + 1 <= v.limiteTarefas;
    return fitsHours && fitsTasks;
  });

  if (candidates.length === 0) {
    const fallback = volunteersWithLoad
      .filter((v) => !excludeVolunteerId || v.id !== excludeVolunteerId)
      .sort((a, b) => a.horasSemanais - b.horasSemanais);
    return fallback[0] ?? null;
  }

  return [...candidates].sort((a, b) => {
    const aAffinity = a.eixos.includes(eixo) ? 0 : 1;
    const bAffinity = b.eixos.includes(eixo) ? 0 : 1;
    if (aAffinity !== bAffinity) return aAffinity - bAffinity;
    if (a.horasSemanais !== b.horasSemanais) return a.horasSemanais - b.horasSemanais;
    return a.tarefasAtivas - b.tarefasAtivas;
  })[0];
}

export interface VolunteerAssignmentRisk {
  volunteer: VolunteerWithLoad;
  horasDepois: number;
  tarefasDepois: number;
  nivel: 'sobrecarregado' | 'quase_sobrecarregado';
  motivo: string;
  suggestedVolunteer: VolunteerWithLoad | null;
}

/**
 * Verifica se atribuir uma tarefa a um voluntário gera risco de sobrecarga
 * (já sobrecarregado, quase sobrecarregado, ou ultrapassa o limite com a nova tarefa).
 */
export function checkVolunteerAssignmentRisk(
  volunteerId: string | null,
  taskHours: number,
  eixo: Eixo,
  volunteers: Volunteer[],
  tasks: Task[],
  ignoreTaskId?: string
): VolunteerAssignmentRisk | null {
  if (!volunteerId) return null;

  const filteredTasks = ignoreTaskId
    ? tasks.filter((t) => t.id !== ignoreTaskId)
    : tasks;
  const volunteersWithLoad = computeVolunteerMetrics(volunteers, filteredTasks);
  const target = volunteersWithLoad.find((v) => v.id === volunteerId);
  if (!target) return null;

  const horasDepois = target.horasSemanais + taskHours;
  const tarefasDepois = target.tarefasAtivas + 1;

  const isAlreadyOver = target.statusCarga === 'sobrecarregado';
  const isAlreadyAlmost = target.statusCarga === 'atencao';
  const willBeOver =
    horasDepois > target.limiteHoras || tarefasDepois > target.limiteTarefas;
  const willBeAlmost =
    horasDepois >= target.limiteHoras - 2 || tarefasDepois === target.limiteTarefas;

  if (!isAlreadyOver && !isAlreadyAlmost && !willBeOver && !willBeAlmost) {
    return null;
  }

  const nivel: VolunteerAssignmentRisk['nivel'] =
    isAlreadyOver || willBeOver ? 'sobrecarregado' : 'quase_sobrecarregado';

  const parts: string[] = [];
  if (isAlreadyOver) {
    parts.push(
      `${target.nome} já está sobrecarregado(a) com ${target.horasSemanais}h/${target.limiteHoras}h e ${target.tarefasAtivas} tarefa(s) ativa(s)`
    );
  } else if (isAlreadyAlmost) {
    parts.push(
      `${target.nome} já está quase no limite (${target.horasSemanais}h/${target.limiteHoras}h e ${target.tarefasAtivas}/${target.limiteTarefas} tarefas)`
    );
  } else {
    parts.push(
      `${target.nome} está atualmente com ${target.horasSemanais}h/${target.limiteHoras}h`
    );
  }

  parts.push(
    `Com esta tarefa (+${taskHours}h), ficará com ${horasDepois}h na semana e ${tarefasDepois} tarefa(s) ativa(s).`
  );

  const candidate = findBestAvailableVolunteer(
    eixo,
    taskHours,
    volunteersWithLoad,
    target.id
  );
  const suggestedVolunteer =
    candidate &&
    candidate.horasSemanais + taskHours <= candidate.limiteHoras &&
    candidate.tarefasAtivas + 1 <= candidate.limiteTarefas
      ? candidate
      : null;

  return {
    volunteer: target,
    horasDepois,
    tarefasDepois,
    nivel,
    motivo: parts.join(' '),
    suggestedVolunteer,
  };
}

/**
 * Motor de Alertas Críticos (Tempo Real)
 * 1. Sobrecarga (>12h/semana ou >3 tarefas ativas) — prioriza transferir tarefas Baixa/Média, protegendo tarefas Alta.
 * 2. Prazo crítico (<48h/atrasado) ou tarefa de prioridade Alta parada em "A Fazer".
 * 3. Tarefa sem responsável.
 */
export function evaluateCriticalAlerts(
  tasks: Task[],
  volunteers: Volunteer[],
  nowMs: number = Date.now()
): CriticalAlert[] {
  const alerts: CriticalAlert[] = [];
  const volunteersWithLoad = computeVolunteerMetrics(volunteers, tasks);
  const volunteerMap = new Map(volunteersWithLoad.map((v) => [v.id, v]));

  // 1. Sobrecarga de voluntário
  for (const vol of volunteersWithLoad) {
    if (vol.statusCarga === 'sobrecarregado') {
      const volTasks = tasks.filter(
        (t) => t.responsavelId === vol.id && t.status !== 'concluido'
      );

      // Prioriza transferir tarefas Baixa/Média, mantendo tarefas Alta protegidas
      const nonHighTasks = volTasks.filter((t) => (t.prioridade ?? 'Média') !== 'Alta');
      const pool = nonHighTasks.length > 0 ? nonHighTasks : volTasks;

      // Escolhe a tarefa do pool que efetivamente traz o voluntário para <= limiteHoras (ou a maior do pool)
      const hoursExcess = Math.max(0, vol.horasSemanais - vol.limiteHoras);
      const preferredTask =
        [...pool].sort((a, b) => {
          const aSolvesHours = a.horasEstimadas >= hoursExcess ? 0 : 1;
          const bSolvesHours = b.horasEstimadas >= hoursExcess ? 0 : 1;
          if (aSolvesHours !== bSolvesHours) return aSolvesHours - bSolvesHours;
          // Entre as que resolvem, prefere prioridade mais baixa (Baixa > Média > Alta)
          const prioDiff =
            PRIORITY_ORDER[b.prioridade ?? 'Média'] -
            PRIORITY_ORDER[a.prioridade ?? 'Média'];
          if (prioDiff !== 0) return prioDiff;
          return b.horasEstimadas - a.horasEstimadas;
        })[0] ?? volTasks[0];

      if (preferredTask) {
        const recipient = findBestAvailableVolunteer(
          preferredTask.eixo,
          preferredTask.horasEstimadas,
          volunteersWithLoad,
          vol.id
        );

        const motivos: string[] = [];
        if (vol.horasSemanais > vol.limiteHoras) {
          motivos.push(`${vol.horasSemanais}h na semana (limite: ${vol.limiteHoras}h)`);
        }
        if (vol.tarefasAtivas > vol.limiteTarefas) {
          motivos.push(`${vol.tarefasAtivas} tarefas ativas (limite: ${vol.limiteTarefas})`);
        }

        alerts.push({
          id: `alert-overload-${vol.id}`,
          tipo: 'sobrecarga',
          severidade: 'critica',
          titulo: `Sobrecarga: ${vol.nome}`,
          mensagem: `${vol.nome} está com ${motivos.join(' e ')}.`,
          volunteerId: vol.id,
          taskId: preferredTask.id,
          sugestao: {
            acaoLabel: 'Redistribuir com IA',
            descricaoAcao: recipient
              ? `Transferir "${preferredTask.titulo}" (prioridade ${preferredTask.prioridade ?? 'Média'}, ${preferredTask.horasEstimadas}h) para ${recipient.nome}, mantendo as tarefas de prioridade Alta protegidas.`
              : `Liberar "${preferredTask.titulo}" para redistribuição manual.`,
            taskId: preferredTask.id,
            taskTitulo: preferredTask.titulo,
            targetVolunteerId: recipient?.id,
            targetVolunteerNome: recipient?.nome,
          },
        });
      }
    }
  }

  // 2. Prazo crítico (< 48h/atrasado) ou prioridade Alta parada em "A Fazer"
  for (const task of tasks) {
    if (task.status === 'concluido') continue;
    const remHours = getRemainingHours(task.prazoISO, nowMs);
    const isUrgentDeadline = remHours < BUSINESS_RULES.SLA_PRAZO_CRITICO_HORAS;
    const isHighStuck = task.prioridade === 'Alta' && task.status === 'a_fazer';

    if ((isUrgentDeadline || isHighStuck) && !task.priorizada) {
      const currentOwner = task.responsavelId
        ? volunteerMap.get(task.responsavelId)
        : undefined;
      const needsReassign =
        !currentOwner || currentOwner.statusCarga === 'sobrecarregado';

      const recipient = needsReassign
        ? findBestAvailableVolunteer(
            task.eixo,
            task.horasEstimadas,
            volunteersWithLoad,
            currentOwner?.id
          )
        : currentOwner;

      const reasonText =
        remHours < 0
          ? `está atrasada há ${Math.abs(remHours)}h`
          : isUrgentDeadline
            ? `vence em ${remHours}h`
            : 'tem prioridade Alta e ainda não foi iniciada';

      alerts.push({
        id: `alert-deadline-${task.id}`,
        tipo: 'prazo_critico',
        severidade: 'critica',
        titulo: `Atenção: ${task.titulo}`,
        mensagem: `"${task.titulo}" ${reasonText}.`,
        taskId: task.id,
        volunteerId: currentOwner?.id,
        sugestao: {
          acaoLabel: 'Redistribuir com IA',
          descricaoAcao:
            needsReassign && recipient
              ? `Atribuir "${task.titulo}" para ${recipient.nome} (${recipient.horasSemanais}h atuais) e colocar em andamento.`
              : `Colocar "${task.titulo}" em andamento com atenção imediata.`,
          taskId: task.id,
          taskTitulo: task.titulo,
          targetVolunteerId: needsReassign ? recipient?.id : currentOwner?.id,
          targetVolunteerNome: needsReassign ? recipient?.nome : currentOwner?.nome,
          marcarEmAndamento: true,
          marcarPriorizada: true,
        },
      });
    }
  }

  // 3. Tarefa sem responsável
  for (const task of tasks) {
    if (task.status === 'concluido' || task.responsavelId !== null) continue;
    const recipient = findBestAvailableVolunteer(
      task.eixo,
      task.horasEstimadas,
      volunteersWithLoad
    );

    alerts.push({
      id: `alert-unassigned-${task.id}`,
      tipo: 'sem_responsavel',
      severidade: 'alta',
      titulo: `Sem responsável: ${task.titulo}`,
      mensagem: `"${task.titulo}" (${EIXOS_META[task.eixo].shortLabel}) ainda não tem ninguém responsável.`,
      taskId: task.id,
      sugestao: {
        acaoLabel: 'Redistribuir com IA',
        descricaoAcao: recipient
          ? `Atribuir "${task.titulo}" para ${recipient.nome} (${recipient.horasSemanais}h na semana).`
          : 'Definir um responsável manualmente no quadro.',
        taskId: task.id,
        taskTitulo: task.titulo,
        targetVolunteerId: recipient?.id,
        targetVolunteerNome: recipient?.nome,
      },
    });
  }

  return alerts.sort((a, b) => {
    if (a.severidade !== b.severidade) {
      return a.severidade === 'critica' ? -1 : 1;
    }
    return 0;
  });
}

/**
 * Executa a resolução de um alerta em 1 clique.
 */
export function applyAlertResolution(
  alert: CriticalAlert,
  tasks: Task[]
): { updatedTasks: Task[]; feedbackMessage: string } {
  const nowISO = new Date().toISOString();
  const { sugestao } = alert;

  const updatedTasks = tasks.map((task) => {
    if (task.id !== sugestao.taskId) return task;
    return {
      ...task,
      responsavelId:
        sugestao.targetVolunteerId !== undefined
          ? sugestao.targetVolunteerId
          : task.responsavelId,
      status: sugestao.marcarEmAndamento ? 'em_andamento' : task.status,
      priorizada: sugestao.marcarPriorizada ? true : task.priorizada,
      ultimaAtualizacao: nowISO,
    };
  });

  const feedbackMessage = sugestao.targetVolunteerNome
    ? `"${sugestao.taskTitulo}" foi atribuída a ${sugestao.targetVolunteerNome}.`
    : `"${sugestao.taskTitulo}" foi colocada em andamento.`;

  return { updatedTasks, feedbackMessage };
}

function detectEixoFromText(textLower: string): Eixo {
  if (
    /(cecre|creche|educação infantil|berçário|leitura|lanche|frutas|giz|primeira infância)/i.test(
      textLower
    )
  ) {
    return 'educacao_infantil';
  }
  if (
    /(mulheres|qualificação|renda|empreendedorismo|psicossocial|certificado|relat[óo]rio|boletim|parceiro|doador|família)/i.test(
      textLower
    )
  ) {
    return 'autonomia_renda';
  }
  if (
    /(capoeira|ballet|jiu-jitsu|jiu jitsu|musicalização|música|teatro|esporte|cultura|oficina)/i.test(
      textLower
    )
  ) {
    return 'cultura_esporte';
  }
  return 'cultura_esporte';
}

function findMatchingTask(textLower: string, tasks: Task[]): Task | null {
  const keywordMap: Array<{ pattern: RegExp; matchTitle: RegExp }> = [
    { pattern: /capoeira/i, matchTitle: /capoeira/i },
    { pattern: /ballet/i, matchTitle: /ballet/i },
    { pattern: /jiu[-\s]?jitsu/i, matchTitle: /jiu[-\s]?jitsu/i },
    { pattern: /musicaliza[çc][ãa]o|m[úu]sica/i, matchTitle: /musicaliza/i },
    { pattern: /teatro/i, matchTitle: /teatro/i },
    { pattern: /cecre|2-5|leitura/i, matchTitle: /cecre/i },
    { pattern: /lanche/i, matchTitle: /lanche/i },
    {
      pattern: /mulheres|qualifica[çc][ãa]o|renda|psicossocial/i,
      matchTitle: /qualifica[çc][ãa]o|mulheres/i,
    },
    { pattern: /relat[óo]rio|boletim|parceiros/i, matchTitle: /relat[óo]rio/i },
  ];

  for (const entry of keywordMap) {
    if (entry.pattern.test(textLower)) {
      const found = tasks.find((t) => entry.matchTitle.test(t.titulo));
      if (found) return found;
    }
  }
  return null;
}

function capitalizeFirst(str: string): string {
  const trimmed = str.trim().replace(/[.!?,;:\s]+$/, '');
  if (!trimmed) return '';
  return trimmed.charAt(0).toUpperCase() + trimmed.slice(1);
}

function inferPriorityFromPhrase(phraseLower: string): TaskPriority {
  if (/(urgente|amanh[ãa]|hoje|imediato|cr[íi]tic|emerg[êe]ncia|alta)/i.test(phraseLower)) {
    return 'Alta';
  }
  if (/(quando der|sem pressa|depois|baixa|opcional)/i.test(phraseLower)) {
    return 'Baixa';
  }
  return 'Média';
}

function extractPendingTasks(
  sanitizedText: string,
  defaultEixo: Eixo,
  volunteersWithLoad: VolunteerWithLoad[]
): NewTaskProposal[] {
  const proposals: NewTaskProposal[] = [];

  const actionPatterns = [
    /(?:precisamos|precisa(?:\s+de)?|falta|vamos\s+precisar|temos\s+que|necess[áa]rio)\s+([^.;!\n]+)/gi,
    /(?:agendar|comprar|repor|providenciar|organizar|solicitar|preparar|enviar|consertar)\s+([^.;!\n]+)/gi,
  ];

  const extractedPhrases = new Set<string>();

  let match: RegExpExecArray | null;
  const triggerRegex = actionPatterns[0];
  while ((match = triggerRegex.exec(sanitizedText)) !== null) {
    const rawClause = match[1]?.trim();
    if (rawClause && rawClause.length >= 5) {
      extractedPhrases.add(capitalizeFirst(rawClause));
    }
  }

  if (extractedPhrases.size === 0) {
    const directRegex = actionPatterns[1];
    while ((match = directRegex.exec(sanitizedText)) !== null) {
      const fullAction = match[0]?.trim();
      if (fullAction && fullAction.length >= 6) {
        extractedPhrases.add(capitalizeFirst(fullAction));
      }
    }
  }

  for (const phrase of extractedPhrases) {
    const lower = phrase.toLowerCase();
    let taskEixo: Eixo = defaultEixo;
    if (/(frutas|lanche|giz|caderno|cecre|leite|material)/i.test(lower)) {
      taskEixo = 'educacao_infantil';
    } else if (/(certificado|parceiro|relat[óo]rio|doador|mulheres)/i.test(lower)) {
      taskEixo = 'autonomia_renda';
    } else if (/(tatame|sapatilha|berimbau|instrumento|figurino|teatro)/i.test(lower)) {
      taskEixo = 'cultura_esporte';
    }

    const prioridade = inferPriorityFromPhrase(lower);
    const isUrgent = prioridade === 'Alta' || /(sexta|quinta)/i.test(lower);
    const prazoHoras = isUrgent ? 24 : 72;
    const horasEstimadas = 2;

    const recipient = findBestAvailableVolunteer(
      taskEixo,
      horasEstimadas,
      volunteersWithLoad
    );

    const shortTitle =
      phrase.length > 62 ? `${phrase.slice(0, 59).trim()}...` : phrase;

    proposals.push({
      titulo: shortTitle,
      descricao: `Criada a partir do relato: "${sanitizedText}"`,
      eixo: taskEixo,
      prioridade,
      horasEstimadas,
      prazoHoras,
      responsavelId: recipient?.id ?? null,
    });
  }

  return proposals.slice(0, 3);
}

/**
 * Motor Determinístico Local para Quick Log (funciona 100% offline).
 */
export function parseQuickLogDeterministic(
  text: string,
  tasks: Task[],
  volunteers: Volunteer[]
): QuickLogParseResult {
  const lgpd = sanitizeLGPD(text);
  const cleanText = lgpd.sanitizedText;
  const lowerClean = cleanText.toLowerCase();

  const matchedTask = findMatchingTask(lowerClean, tasks);
  const eixoDetectado: Eixo = matchedTask
    ? matchedTask.eixo
    : detectEixoFromText(lowerClean);

  const countMatch = cleanText.match(
    /(\d{1,3})\s*(?:crian[çc]as?|alunos?|alunas?|participantes?|mulheres?|fam[íi]lias?|jovens?|adolescentes?|benefici[áa]rios?)/i
  );
  const beneficiariosSomados = countMatch ? parseInt(countMatch[1], 10) : 0;

  let novoStatusTarefa: TaskStatus | null = null;
  if (matchedTask) {
    if (
      /(conclu[íi]mos|finalizamos|terminamos|entregamos|encerramos|fechamos)/i.test(
        lowerClean
      )
    ) {
      novoStatusTarefa = 'concluido';
    } else if (
      /(realizamos|recebeu|teve|aconteceu|iniciamos|come[çc]amos|fizemos)/i.test(
        lowerClean
      )
    ) {
      novoStatusTarefa =
        matchedTask.status === 'a_fazer' ? 'em_andamento' : matchedTask.status;
    }
  }

  const volunteersWithLoad = computeVolunteerMetrics(volunteers, tasks);
  const novasTarefasCriadas = extractPendingTasks(
    cleanText,
    eixoDetectado,
    volunteersWithLoad
  );

  const partes: string[] = [];
  if (matchedTask) {
    if (novoStatusTarefa === 'concluido') {
      partes.push(`concluiu "${matchedTask.titulo}"`);
    } else {
      partes.push(`atualizou "${matchedTask.titulo}"`);
    }
  } else {
    partes.push(`registrou no eixo ${EIXOS_META[eixoDetectado].shortLabel}`);
  }

  if (beneficiariosSomados > 0) {
    partes.push(`somou ${beneficiariosSomados} atendimentos`);
  }

  if (novasTarefasCriadas.length > 0) {
    partes.push(
      `criou "${novasTarefasCriadas.map((t) => `${t.titulo} (${t.prioridade})`).join('", "')}"`
    );
  }

  if (lgpd.hadSensitiveData) {
    partes.push(
      `protegeu ${lgpd.redactedItems.length} dado(s) pessoal(is) (LGPD/ECA)`
    );
  }

  return {
    resumoLimpo: cleanText,
    eixoDetectado,
    atividadeDetectada: matchedTask
      ? matchedTask.titulo
      : EIXOS_META[eixoDetectado].shortLabel,
    beneficiariosSomados,
    tarefaAtualizadaId: matchedTask?.id ?? null,
    tarefaAtualizadaTitulo: matchedTask?.titulo ?? null,
    novoStatusTarefa,
    novasTarefasCriadas,
    lgpd,
    fonteIA: 'motor_deterministico',
    explicacaoIA: `A IA ${partes.join(', ')}.`,
  };
}

/**
 * Motor Determinístico Local para Compartilhamento e Envio de Relatórios.
 */
export function generateShareOutputsDeterministic(
  tasks: Task[],
  volunteers: Volunteer[],
  totalBeneficiaries: number,
  activityLogs: ActivityLogEntry[],
  lgpdHistory: LGPDRedactedItem[]
): ShareOutputs {
  const completedTasks = tasks.filter((t) => t.status === 'concluido');
  const activeTasks = tasks.filter((t) => t.status !== 'concluido');
  const volunteersWithLoad = computeVolunteerMetrics(volunteers, tasks);
  const overloadedCount = volunteersWithLoad.filter(
    (v) => v.statusCarga === 'sobrecarregado'
  ).length;

  const byEixo = (eixo: Eixo) => {
    const eixoTasks = tasks.filter((t) => t.eixo === eixo);
    const done = eixoTasks.filter((t) => t.status === 'concluido').length;
    return { total: eixoTasks.length, done };
  };

  const cecreStats = byEixo('educacao_infantil');
  const culturaStats = byEixo('cultura_esporte');
  const autonomiaStats = byEixo('autonomia_renda');

  const recentHighlights = activityLogs
    .slice(0, 3)
    .map((log) => `• ${log.resumoLimpo}`)
    .join('\n');

  const completedList =
    completedTasks.length > 0
      ? completedTasks.map((t) => `✅ ${t.titulo}`).join('\n')
      : '• Oficinas da semana em andamento';

  const dateStr = new Intl.DateTimeFormat('pt-BR', {
    day: '2-digit',
    month: '2-digit',
    year: 'numeric',
  }).format(new Date());

  const rawWhatsApp = [
    `💛 *Programa Quem Ama Cuida — Resumo da Semana (${dateStr})*`,
    ``,
    `Seguimos cuidando com amor de *${totalBeneficiaries} crianças, adolescentes e famílias* em Recife/PE!`,
    ``,
    `✨ *Entregas concluídas:*`,
    completedList,
    ``,
    `🌱 *Nossos 3 eixos em movimento:*`,
    `• Educação Infantil (CECRE 2–5 anos): ${cecreStats.done}/${cecreStats.total} concluídas`,
    `• Cultura e Esporte: ${culturaStats.done}/${culturaStats.total} concluídas`,
    `• Autonomia e Renda: ${autonomiaStats.done}/${autonomiaStats.total} concluídas`,
    recentHighlights ? `\n📝 *Registros recentes:*\n${recentHighlights}` : '',
    ``,
    `Obrigado a cada educador(a), voluntário(a), família e parceiro(a)! 🙌`,
    `📲 @programaquemamacuida`,
  ]
    .filter((line) => line !== '')
    .join('\n');

  const rawBoletim = [
    `BOLETIM EXECUTIVO DE IMPACTO SOCIAL — PROGRAMA QUEM AMA CUIDA`,
    `Data: ${dateStr} | Recife/PE`,
    `------------------------------------------------------------------`,
    `1. INDICADORES CONSOLIDADOS DE IMPACTO`,
    `• Beneficiários ativos acompanhados: ${totalBeneficiaries} pessoas`,
    `• Oficinas e entregas concluídas: ${completedTasks.length} de ${tasks.length} (${Math.round(
      (completedTasks.length / Math.max(tasks.length, 1)) * 100
    )}%)`,
    `• Atividades em andamento ou planejadas: ${activeTasks.length}`,
    `• Equipe voluntária (${volunteers.length} pessoas): ${
      overloadedCount === 0
        ? '100% com carga equilibrada (até 12h/semana)'
        : `${overloadedCount} pessoa(s) com carga acima de 12h/semana`
    }`,
    ``,
    `2. PROGRESSO POR EIXO DE ATUAÇÃO`,
    `• Educação Infantil (CECRE 2–5 anos): ${cecreStats.done}/${cecreStats.total} concluídas`,
    `• Cultura e Esporte (Ballet, Jiu-Jitsu, Capoeira, Música, Teatro): ${culturaStats.done}/${culturaStats.total} concluídas`,
    `• Autonomia e Renda (Mulheres e Apoio Psicossocial): ${autonomiaStats.done}/${autonomiaStats.total} concluídas`,
    ``,
    `3. DESTAQUES DO PERÍODO (ANONIMIZADOS)`,
    recentHighlights ||
      '• Rotinas semanais das oficinas e acompanhamento pedagógico executados conforme planejado.',
    ``,
    `4. PROTEÇÃO DE DADOS (LGPD / ECA)`,
    `• Indicadores estritamente agregados, sem identificação nominal de crianças ou dados de saúde.`,
  ].join('\n');

  const checkWhatsApp = sanitizeLGPD(rawWhatsApp);
  const checkBoletim = sanitizeLGPD(rawBoletim);

  const allBlocked = [
    ...lgpdHistory,
    ...checkWhatsApp.redactedItems,
    ...checkBoletim.redactedItems,
  ];
  const seen = new Set<string>();
  const uniqueBlocked = allBlocked.filter((item) => {
    const key = `${item.original.toLowerCase()}::${item.categoria}`;
    if (seen.has(key)) return false;
    seen.add(key);
    return true;
  });

  return {
    whatsappInstagram: checkWhatsApp.sanitizedText,
    boletimExecutivo: checkBoletim.sanitizedText,
    lgpdReport: {
      protegido: true,
      itensBloqueados: uniqueBlocked,
      totalBloqueios: uniqueBlocked.length,
    },
    geradoEm: new Date().toISOString(),
    fonteIA: 'motor_deterministico',
  };
}

export async function parseQuickLog(
  text: string,
  tasks: Task[],
  volunteers: Volunteer[]
): Promise<QuickLogParseResult> {
  try {
    const response = await fetch('/api/ai', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        mode: 'parse_log',
        payload: { text, tasks, volunteers },
      }),
    });

    if (!response.ok) {
      throw new Error(`HTTP ${response.status}`);
    }

    const data = (await response.json()) as QuickLogParseResult;
    return data;
  } catch {
    return parseQuickLogDeterministic(text, tasks, volunteers);
  }
}

export async function generateShareOutputs(
  tasks: Task[],
  volunteers: Volunteer[],
  totalBeneficiaries: number,
  activityLogs: ActivityLogEntry[],
  lgpdHistory: LGPDRedactedItem[]
): Promise<ShareOutputs> {
  try {
    const response = await fetch('/api/ai', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        mode: 'generate_share',
        payload: {
          tasks,
          volunteers,
          totalBeneficiaries,
          activityLogs,
          lgpdHistory,
        },
      }),
    });

    if (!response.ok) {
      throw new Error(`HTTP ${response.status}`);
    }

    const data = (await response.json()) as ShareOutputs;
    return data;
  } catch {
    return generateShareOutputsDeterministic(
      tasks,
      volunteers,
      totalBeneficiaries,
      activityLogs,
      lgpdHistory
    );
  }
}
