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
  TaskStatus,
  Volunteer,
  VolunteerWithLoad,
} from '@/types/cuidasimples';

export { sanitizeLGPD };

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
  if (hours < 24) {
    return `Vence em ${hours}h`;
  }
  const days = Math.floor(hours / 24);
  const remHours = hours % 24;
  if (hours < BUSINESS_RULES.SLA_PRAZO_CRITICO_HORAS) {
    return `Vence em ${hours}h (${days}d ${remHours}h)`;
  }
  return `Prazo em ${days} dia${days > 1 ? 's' : ''}`;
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
 * Seleciona o melhor voluntário disponível para receber uma tarefa mantendo todos no teto saudável.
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
    // Fallback: quem tiver menor carga mesmo que apertado
    const fallback = volunteersWithLoad
      .filter((v) => !excludeVolunteerId || v.id !== excludeVolunteerId)
      .sort((a, b) => a.horasSemanais - b.horasSemanais);
    return fallback[0] ?? null;
  }

  // Ordena por: afinidade com o eixo primeiro, depois menor carga horária, depois menos tarefas ativas
  return [...candidates].sort((a, b) => {
    const aAffinity = a.eixos.includes(eixo) ? 0 : 1;
    const bAffinity = b.eixos.includes(eixo) ? 0 : 1;
    if (aAffinity !== bAffinity) return aAffinity - bAffinity;
    if (a.horasSemanais !== b.horasSemanais) return a.horasSemanais - b.horasSemanais;
    return a.tarefasAtivas - b.tarefasAtivas;
  })[0];
}

/**
 * RF03 — Motor de Alertas Críticos (Tempo Real)
 * Detecta:
 * 1. Sobrecarga (>12h/semana ou >3 tarefas ativas)
 * 2. Prazo crítico (<48h ou atrasado)
 * 3. Tarefa sem responsável
 */
export function evaluateCriticalAlerts(
  tasks: Task[],
  volunteers: Volunteer[],
  nowMs: number = Date.now()
): CriticalAlert[] {
  const alerts: CriticalAlert[] = [];
  const volunteersWithLoad = computeVolunteerMetrics(volunteers, tasks);
  const volunteerMap = new Map(volunteersWithLoad.map((v) => [v.id, v]));

  // 1. Alertas de sobrecarga de voluntário
  for (const vol of volunteersWithLoad) {
    if (vol.statusCarga === 'sobrecarregado') {
      const volTasks = tasks.filter(
        (t) => t.responsavelId === vol.id && t.status !== 'concluido'
      );

      // Escolhe a tarefa que melhor alivia a sobrecarga (evitando a principal do CECRE se houver alternativa)
      const preferredTask =
        [...volTasks].sort((a, b) => {
          const aIsCoreCecre = a.id === 'task-cecre' ? 1 : 0;
          const bIsCoreCecre = b.id === 'task-cecre' ? 1 : 0;
          if (aIsCoreCecre !== bIsCoreCecre) return aIsCoreCecre - bIsCoreCecre;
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
          motivos.push(`${vol.horasSemanais}h/sem (teto: ${vol.limiteHoras}h)`);
        }
        if (vol.tarefasAtivas > vol.limiteTarefas) {
          motivos.push(`${vol.tarefasAtivas} tarefas ativas (teto: ${vol.limiteTarefas})`);
        }

        alerts.push({
          id: `alert-overload-${vol.id}`,
          tipo: 'sobrecarga',
          severidade: 'critica',
          titulo: `Sobrecarga em ${vol.nome}`,
          mensagem: `${vol.nome} está com ${motivos.join(' e ')}. Risco de desgaste e atraso nas entregas.`,
          volunteerId: vol.id,
          taskId: preferredTask.id,
          sugestao: {
            acaoLabel: recipient
              ? `Redistribuir para ${recipient.nome.split(' ').slice(0, 2).join(' ')}`
              : 'Redistribuir com IA',
            descricaoAcao: recipient
              ? `Mover "${preferredTask.titulo}" (${preferredTask.horasEstimadas}h) para ${recipient.nome} (${recipient.horasSemanais}h atuais), trazendo ${vol.nome} para ${vol.horasSemanais - preferredTask.horasEstimadas}h/sem.`
              : `Liberar "${preferredTask.titulo}" para redistribuição pela coordenação.`,
            taskId: preferredTask.id,
            taskTitulo: preferredTask.titulo,
            targetVolunteerId: recipient?.id,
            targetVolunteerNome: recipient?.nome,
          },
        });
      }
    }
  }

  // 2. Alertas de prazo crítico (< 48h ou atrasado)
  for (const task of tasks) {
    if (task.status === 'concluido') continue;
    const remHours = getRemainingHours(task.prazoISO, nowMs);
    if (remHours < BUSINESS_RULES.SLA_PRAZO_CRITICO_HORAS && !task.priorizada) {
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

      const urgencyText =
        remHours < 0
          ? `está atrasada há ${Math.abs(remHours)}h`
          : `vence em ${remHours}h (SLA < 48h)`;

      alerts.push({
        id: `alert-deadline-${task.id}`,
        tipo: 'prazo_critico',
        severidade: 'critica',
        titulo: `Prazo crítico: ${task.titulo}`,
        mensagem: `A entrega "${task.titulo}" ${urgencyText}${
          currentOwner ? ` sob responsabilidade de ${currentOwner.nome}` : ' e está sem responsável'
        }.`,
        taskId: task.id,
        volunteerId: currentOwner?.id,
        sugestao: {
          acaoLabel:
            needsReassign && recipient
              ? `Priorizar com ${recipient.nome.split(' ').slice(0, 2).join(' ')}`
              : 'Priorizar agora',
          descricaoAcao:
            needsReassign && recipient
              ? `Transferir "${task.titulo}" para ${recipient.nome} (${recipient.horasSemanais}h atuais) e marcar como prioridade máxima em andamento.`
              : `Destacar "${task.titulo}" como prioridade máxima em andamento para conclusão antes do prazo.`,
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

  // 3. Alertas de tarefa sem responsável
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
      mensagem: `"${task.titulo}" (${EIXOS_META[task.eixo].shortLabel}, ${task.horasEstimadas}h) ainda não tem educador ou voluntário definido.`,
      taskId: task.id,
      sugestao: {
        acaoLabel: recipient
          ? `Atribuir para ${recipient.nome.split(' ').slice(0, 2).join(' ')}`
          : 'Atribuir com IA',
        descricaoAcao: recipient
          ? `Vincular "${task.titulo}" a ${recipient.nome} (afinidade com o eixo e ${recipient.horasSemanais}h semanais atuais).`
          : `Definir responsável pela coordenação.`,
        taskId: task.id,
        taskTitulo: task.titulo,
        targetVolunteerId: recipient?.id,
        targetVolunteerNome: recipient?.nome,
      },
    });
  }

  // Ordena alertas críticos primeiro
  return alerts.sort((a, b) => {
    if (a.severidade !== b.severidade) {
      return a.severidade === 'critica' ? -1 : 1;
    }
    return 0;
  });
}

/**
 * Executa o rebalanceamento / resolução de um alerta em 1 clique.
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
    ? `IA resolveu o alerta: "${sugestao.taskTitulo}" foi atribuída a ${sugestao.targetVolunteerNome}${
        sugestao.marcarPriorizada ? ' com prioridade máxima' : ''
      }.`
    : `IA priorizou "${sugestao.taskTitulo}" no quadro visual.`;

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
    /(mulheres|qualificação|renda|empreendedorismo|psicossocial|certificado|prestação de contas|parceiro|doador|família)/i.test(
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
    { pattern: /presta[çc][ãa]o|contas|parceiros/i, matchTitle: /presta[çc][ãa]o/i },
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

  // Primeiro tenta capturar frases introduzidas por verbos de pendência
  let match: RegExpExecArray | null;
  const triggerRegex = actionPatterns[0];
  while ((match = triggerRegex.exec(sanitizedText)) !== null) {
    const rawClause = match[1]?.trim();
    if (rawClause && rawClause.length >= 5) {
      extractedPhrases.add(capitalizeFirst(rawClause));
    }
  }

  // Se não encontrou via "precisamos/falta", busca verbos diretos de ação pendente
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
    if (/(frutas|lanche|giz|caderno|cecre|leite|material escolar)/i.test(lower)) {
      taskEixo = 'educacao_infantil';
    } else if (/(certificado|parceiro|relat[óo]rio|doador|mulheres)/i.test(lower)) {
      taskEixo = 'autonomia_renda';
    } else if (/(tatame|sapatilha|berimbau|instrumento|figurino|teatro)/i.test(lower)) {
      taskEixo = 'cultura_esporte';
    }

    const isUrgent = /(hoje|amanh[ãa]|urgente|sexta|quinta)/i.test(lower);
    const prazoHoras = isUrgent ? 36 : 72;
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
      descricao: `Pendência identificada automaticamente pela IA a partir do relato: "${sanitizedText}"`,
      eixo: taskEixo,
      horasEstimadas,
      prazoHoras,
      responsavelId: recipient?.id ?? null,
    });
  }

  return proposals.slice(0, 3);
}

/**
 * RF02 + RF05 — Motor Determinístico Local para Quick Log (funciona 100% offline).
 */
export function parseQuickLogDeterministic(
  text: string,
  tasks: Task[],
  volunteers: Volunteer[]
): QuickLogParseResult {
  // 1. Trava LGPD/ECA obrigatória antes de qualquer processamento
  const lgpd = sanitizeLGPD(text);
  const cleanText = lgpd.sanitizedText;
  const lowerClean = cleanText.toLowerCase();

  // 2. Identifica tarefa existente e eixo
  const matchedTask = findMatchingTask(lowerClean, tasks);
  const eixoDetectado: Eixo = matchedTask
    ? matchedTask.eixo
    : detectEixoFromText(lowerClean);

  // 3. Detecta quantidade de beneficiários atendidos no relato
  const countMatch = cleanText.match(
    /(\d{1,3})\s*(?:crian[çc]as?|alunos?|alunas?|participantes?|mulheres?|fam[íi]lias?|jovens?|adolescentes?|benefici[áa]rios?)/i
  );
  const beneficiariosSomados = countMatch ? parseInt(countMatch[1], 10) : 0;

  // 4. Detecta intenção de status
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

  // 5. Detecta novas pendências para criar tarefas automaticamente
  const volunteersWithLoad = computeVolunteerMetrics(volunteers, tasks);
  const novasTarefasCriadas = extractPendingTasks(
    cleanText,
    eixoDetectado,
    volunteersWithLoad
  );

  // 6. Monta explicação clara em linguagem humana
  const partes: string[] = [];
  if (matchedTask) {
    if (novoStatusTarefa === 'concluido') {
      partes.push(`moveu "${matchedTask.titulo}" para Concluído`);
    } else {
      partes.push(`atualizou "${matchedTask.titulo}" no quadro`);
    }
  } else {
    partes.push(`classificou o registro no eixo ${EIXOS_META[eixoDetectado].shortLabel}`);
  }

  if (beneficiariosSomados > 0) {
    partes.push(`registrou ${beneficiariosSomados} atendimentos no acompanhamento`);
  }

  if (novasTarefasCriadas.length > 0) {
    partes.push(
      `criou ${novasTarefasCriadas.length} nova${novasTarefasCriadas.length > 1 ? 's' : ''} pendência${
        novasTarefasCriadas.length > 1 ? 's' : ''
      } ("${novasTarefasCriadas.map((t) => t.titulo).join('", "')}")`
    );
  }

  if (lgpd.hadSensitiveData) {
    partes.push(
      `protegeu ${lgpd.redactedItems.length} dado(s) sensível(is) pela trava LGPD/ECA`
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
 * RF04 + RF05 — Motor Determinístico Local para Compartilhamento em 1 Clique.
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
      : '• Oficinas da semana em execução contínua';

  const dateStr = new Intl.DateTimeFormat('pt-BR', {
    day: '2-digit',
    month: '2-digit',
    year: 'numeric',
  }).format(new Date());

  const rawWhatsApp = [
    `💛 *Programa Quem Ama Cuida — Resumo da Semana (${dateStr})*`,
    ``,
    `Seguimos cuidando com amor de *${totalBeneficiaries} crianças, adolescentes e famílias* nos territórios de Recife/PE!`,
    ``,
    `✨ *O que já entregamos:*`,
    completedList,
    ``,
    `🌱 *Nossos 3 eixos em movimento:*`,
    `• Educação Infantil (CECRE 2–5 anos): ${cecreStats.done}/${cecreStats.total} ações concluídas`,
    `• Cultura e Esporte (Ballet, Jiu-Jitsu, Capoeira, Música e Teatro): ${culturaStats.done}/${culturaStats.total} ações concluídas`,
    `• Autonomia e Renda (Mulheres e Famílias): ${autonomiaStats.done}/${autonomiaStats.total} ações concluídas`,
    recentHighlights ? `\n📝 *Registros recentes das oficinas:*\n${recentHighlights}` : '',
    ``,
    `Obrigado a cada educador(a), voluntário(a), família e parceiro(a) que faz essa rede acontecer! 🙌`,
    `📲 Acompanhe: @programaquemamacuida`,
    `🛡️ _Comunicação verificada pela trava de privacidade LGPD/ECA (sem exposição de dados pessoais de menores)._`,
  ]
    .filter((line) => line !== '')
    .join('\n');

  const rawBoletim = [
    `BOLETIM EXECUTIVO DE PRESTAÇÃO DE CONTAS — PROGRAMA QUEM AMA CUIDA`,
    `Data de emissão: ${dateStr} | Território: Recife/PE | Gerado via CuidaSimples IA`,
    `------------------------------------------------------------------`,
    `1. INDICADORES CONSOLIDADOS DE IMPACTO`,
    `• Beneficiários ativos acompanhados: ${totalBeneficiaries} pessoas (crianças, adolescentes e famílias)`,
    `• Entregas concluídas no ciclo: ${completedTasks.length} de ${tasks.length} frentes (${Math.round(
      (completedTasks.length / Math.max(tasks.length, 1)) * 100
    )}%)`,
    `• Frentes em execução/planejamento: ${activeTasks.length}`,
    `• Saúde da equipe voluntária (${volunteers.length} educadores): ${
      overloadedCount === 0
        ? '100% dentro do teto saudável (≤12h/sem e ≤3 tarefas ativas)'
        : `${overloadedCount} voluntário(s) em alerta de sobrecarga (rebalanceamento recomendado)`
    }`,
    ``,
    `2. AVANÇO POR EIXO ESTRATÉGICO`,
    `• Educação Infantil (CECRE 2–5 anos): ${cecreStats.done}/${cecreStats.total} entregas concluídas`,
    `• Cultura e Esporte: ${culturaStats.done}/${culturaStats.total} entregas concluídas`,
    `• Autonomia e Renda: ${autonomiaStats.done}/${autonomiaStats.total} entregas concluídas`,
    ``,
    `3. DESTAQUES OPERACIONAIS DO PERÍODO (ANONIMIZADOS)`,
    recentHighlights ||
      '• Rotinas semanais das oficinas e acompanhamento pedagógico executados conforme calendário territorial.',
    ``,
    `4. GOVERNANÇA E CONFORMIDADE LGPD / ECA`,
    `• Todos os indicadores são exclusivamente agregados, sem identificação nominal de menores ou dados sensíveis de saúde (Lei 13.709/2018 e Lei 8.069/1990).`,
    `• Economia administrativa estimada: ~70% (~5h/semana redirecionadas ao atendimento direto).`,
  ].join('\n');

  // Revalidação obrigatória pós-geração com trava LGPD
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

/**
 * Chamada híbrida do cliente: tenta POST /api/ai (Gemini / OpenAI / servidor)
 * e cai automaticamente no motor determinístico local caso offline.
 */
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
