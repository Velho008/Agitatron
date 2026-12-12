import type {
  AppState,
  Eixo,
  EixoMeta,
  ExternalOrganization,
  Goal,
  ReportHistoryEntry,
  Task,
  Volunteer,
} from '../types/cuidasimples';

export const BUSINESS_RULES = {
  LIMITE_HORAS_SEMANA: 12,
  LIMITE_TAREFAS_ATIVAS: 3,
  SLA_PRAZO_CRITICO_HORAS: 48,
  BENEFICIARIOS_BASE: 275,
  HORAS_POUPADAS_BASE_SEMANA: 6.0,
} as const;

export const EIXOS_META: Record<Eixo, EixoMeta> = {
  educacao_infantil: {
    id: 'educacao_infantil',
    label: 'Educação Infantil (CECRE 2–5 anos)',
    shortLabel: 'CECRE 2–5 anos',
    description: 'Acolhimento diário, desenvolvimento infantil e alimentação no CECRE.',
    badgeBg: 'bg-sky-100',
    badgeText: 'text-sky-900',
    borderColor: 'border-sky-300',
  },
  cultura_esporte: {
    id: 'cultura_esporte',
    label: 'Cultura e Esporte',
    shortLabel: 'Cultura e Esporte',
    description: 'Ballet, Jiu-Jitsu, Capoeira, Musicalização e Teatro.',
    badgeBg: 'bg-orange-100',
    badgeText: 'text-orange-900',
    borderColor: 'border-orange-300',
  },
  autonomia_renda: {
    id: 'autonomia_renda',
    label: 'Autonomia e Renda',
    shortLabel: 'Autonomia e Renda',
    description: 'Qualificação de Mulheres e Apoio Psicossocial.',
    badgeBg: 'bg-emerald-100',
    badgeText: 'text-emerald-900',
    borderColor: 'border-emerald-300',
  },
};

export const EIXO_LIST: EixoMeta[] = [
  EIXOS_META.educacao_infantil,
  EIXOS_META.cultura_esporte,
  EIXOS_META.autonomia_renda,
];

/**
 * 100% DADOS SINTÉTICOS (LGPD / ECA)
 * Nenhum dado pessoal real é utilizado. Nomes fictícios para demonstração.
 */
export const SYNTHETIC_VOLUNTEERS: Volunteer[] = [
  {
    id: 'vol-ana',
    nome: 'Educadora Ana Clara',
    email: 'ana.clara@demo.cuidasimples.org',
    papel: 'Coordenação & CECRE',
    especialidade: 'Educação Infantil e Gestão de Rotina',
    eixos: ['educacao_infantil', 'cultura_esporte', 'autonomia_renda'],
    limiteHoras: BUSINESS_RULES.LIMITE_HORAS_SEMANA,
    limiteTarefas: BUSINESS_RULES.LIMITE_TAREFAS_ATIVAS,
    avatarIniciais: 'AC',
    corAvatar: 'bg-[#1E3A8A]',
  },
  {
    id: 'vol-marcos',
    nome: 'Prof. Marcos Vinícius',
    email: 'marcos.vinicius@demo.cuidasimples.org',
    papel: 'Educador Esportivo',
    especialidade: 'Jiu-Jitsu e Esporte Educacional',
    eixos: ['cultura_esporte'],
    limiteHoras: BUSINESS_RULES.LIMITE_HORAS_SEMANA,
    limiteTarefas: BUSINESS_RULES.LIMITE_TAREFAS_ATIVAS,
    avatarIniciais: 'MV',
    corAvatar: 'bg-indigo-700',
  },
  {
    id: 'vol-beatriz',
    nome: 'Voluntária Beatriz Lima',
    email: 'beatriz.lima@demo.cuidasimples.org',
    papel: 'Arte-Educadora',
    especialidade: 'Ballet, Teatro e Musicalização',
    eixos: ['cultura_esporte', 'educacao_infantil'],
    limiteHoras: BUSINESS_RULES.LIMITE_HORAS_SEMANA,
    limiteTarefas: BUSINESS_RULES.LIMITE_TAREFAS_ATIVAS,
    avatarIniciais: 'BL',
    corAvatar: 'bg-[#EA580C]',
  },
  {
    id: 'vol-carlos',
    nome: 'Mestre Carlos Eduardo',
    email: 'carlos.eduardo@demo.cuidasimples.org',
    papel: 'Mestre Cultural',
    especialidade: 'Capoeira e Vivência Comunitária',
    eixos: ['cultura_esporte'],
    limiteHoras: BUSINESS_RULES.LIMITE_HORAS_SEMANA,
    limiteTarefas: BUSINESS_RULES.LIMITE_TAREFAS_ATIVAS,
    avatarIniciais: 'CE',
    corAvatar: 'bg-amber-700',
  },
  {
    id: 'vol-fernanda',
    nome: 'Assistente Social Fernanda Rocha',
    email: 'fernanda.rocha@demo.cuidasimples.org',
    papel: 'Apoio Psicossocial & Parceiros',
    especialidade: 'Autonomia de Mulheres e Relatórios de Impacto',
    eixos: ['autonomia_renda', 'educacao_infantil'],
    limiteHoras: BUSINESS_RULES.LIMITE_HORAS_SEMANA,
    limiteTarefas: BUSINESS_RULES.LIMITE_TAREFAS_ATIVAS,
    avatarIniciais: 'FR',
    corAvatar: 'bg-[#059669]',
  },
];

/**
 * Organizações parceiras / doadores 100% sintéticos para demonstração do envio de relatórios em PDF.
 */
export const SYNTHETIC_EXTERNAL_ORGANIZATIONS: ExternalOrganization[] = [
  {
    id: 'org-rede-solidaria',
    nome: 'Rede Solidária Recife (Fictícia)',
    tipo: 'Doador Institucional',
    email: 'parcerias@redesolidaria.demo.org',
  },
  {
    id: 'org-instituto-infancia',
    nome: 'Instituto Parceiro Primeira Infância (Fictício)',
    tipo: 'Fundo de Apoio CECRE',
    email: 'relatorios@institutoinfancia.demo.org',
  },
  {
    id: 'org-conselho-local',
    nome: 'Conselho Comunitário Territorial (Fictício)',
    tipo: 'Parceiro Comunitário',
    email: 'comunidade@conselhoterritorial.demo.org',
  },
];

function hoursFromNowISO(hours: number, baseTimeMs: number): string {
  return new Date(baseTimeMs + hours * 60 * 60 * 1000).toISOString();
}

function daysFromNowYMD(daysOffset: number, baseTimeMs: number): string {
  const target = new Date(baseTimeMs + daysOffset * 24 * 60 * 60 * 1000);
  const year = target.getFullYear();
  const month = String(target.getMonth() + 1).padStart(2, '0');
  const day = String(target.getDate()).padStart(2, '0');
  return `${year}-${month}-${day}`;
}

/**
 * Gera as 9 tarefas sintéticas com prioridades (Alta, Média, Baixa) e prazos relativos:
 * - Educadora Ana Clara inicia propositalmente SOBRECARREGADA: 4 tarefas ativas = 15h/semana.
 *   Suas tarefas de prioridade Alta (Turma CECRE e Envio de Relatório Mensal) ficam protegidas na redistribuição,
 *   enquanto Musicalização Infantil (Média, 4h) é sugerida para transferência.
 * - "Envio de Relatório Mensal aos Parceiros" (Alta) vence em 22h (<48h) -> alerta de prazo crítico.
 * - "Oficina de Teatro" inicia sem responsável -> alerta de tarefa órfã.
 * - Soma de beneficiários ativos distribuídos nos 3 eixos = 275.
 */
export function createSyntheticTasks(baseTimeMs: number = Date.now()): Task[] {
  const updatedNow = new Date(baseTimeMs).toISOString();

  return [
    {
      id: 'task-cecre',
      titulo: 'Turma CECRE 2-5 anos',
      descricao:
        'Acolhimento diário, atividades lúdicas de coordenação motora e acompanhamento pedagógico da primeira infância.',
      eixo: 'educacao_infantil',
      prioridade: 'Alta',
      status: 'em_andamento',
      responsavelId: 'vol-ana',
      horasEstimadas: 5,
      prazoISO: hoursFromNowISO(96, baseTimeMs),
      beneficiariosImpactados: 68,
      ultimaAtualizacao: updatedNow,
    },
    {
      id: 'task-musicalizacao',
      titulo: 'Musicalização Infantil',
      descricao:
        'Oficina semanal de ritmo, canto coletivo e percussão educativa com instrumentos reciclados.',
      eixo: 'cultura_esporte',
      prioridade: 'Média',
      status: 'em_andamento',
      responsavelId: 'vol-ana',
      horasEstimadas: 4,
      prazoISO: hoursFromNowISO(72, baseTimeMs),
      beneficiariosImpactados: 32,
      ultimaAtualizacao: updatedNow,
    },
    {
      id: 'task-relatorio-parceiros',
      titulo: 'Envio de Relatório Mensal aos Parceiros',
      descricao:
        'Consolidação dos indicadores agregados do mês e envio aos apoiadores.',
      eixo: 'autonomia_renda',
      prioridade: 'Alta',
      status: 'em_andamento',
      responsavelId: 'vol-ana',
      horasEstimadas: 4,
      prazoISO: hoursFromNowISO(22, baseTimeMs),
      beneficiariosImpactados: 0,
      ultimaAtualizacao: updatedNow,
    },
    {
      id: 'task-lanches',
      titulo: 'Logística de Lanches Sexta',
      descricao:
        'Conferência de estoque de frutas, lista de compras e organização do lanche coletivo do CECRE.',
      eixo: 'educacao_infantil',
      prioridade: 'Baixa',
      status: 'a_fazer',
      responsavelId: 'vol-ana',
      horasEstimadas: 2,
      prazoISO: hoursFromNowISO(-6, baseTimeMs),
      beneficiariosImpactados: 0,
      ultimaAtualizacao: updatedNow,
    },
    {
      id: 'task-ballet',
      titulo: 'Oficina de Ballet',
      descricao:
        'Ensaio de expressão corporal e coreografia comunitária para apresentação cultural do território.',
      eixo: 'cultura_esporte',
      prioridade: 'Média',
      status: 'concluido',
      responsavelId: 'vol-beatriz',
      horasEstimadas: 3,
      prazoISO: hoursFromNowISO(120, baseTimeMs),
      beneficiariosImpactados: 34,
      ultimaAtualizacao: updatedNow,
      concluidoEmISO: updatedNow,
    },
    {
      id: 'task-jiujitsu',
      titulo: 'Treino de Jiu-Jitsu',
      descricao:
        'Treino educativo focado em disciplina, respeito mútuo e convivência saudável no tatame.',
      eixo: 'cultura_esporte',
      prioridade: 'Média',
      status: 'em_andamento',
      responsavelId: 'vol-marcos',
      horasEstimadas: 4,
      prazoISO: hoursFromNowISO(84, baseTimeMs),
      beneficiariosImpactados: 38,
      ultimaAtualizacao: updatedNow,
    },
    {
      id: 'task-capoeira',
      titulo: 'Roda de Capoeira',
      descricao:
        'Vivência de capoeira, cantigas tradicionais e integração comunitária com crianças e adolescentes.',
      eixo: 'cultura_esporte',
      prioridade: 'Média',
      status: 'em_andamento',
      responsavelId: 'vol-carlos',
      horasEstimadas: 4,
      prazoISO: hoursFromNowISO(68, baseTimeMs),
      beneficiariosImpactados: 35,
      ultimaAtualizacao: updatedNow,
    },
    {
      id: 'task-teatro',
      titulo: 'Oficina de Teatro',
      descricao:
        'Jogos teatrais e contação de histórias locais para fortalecer comunicação e autoestima juvenil.',
      eixo: 'cultura_esporte',
      prioridade: 'Baixa',
      status: 'a_fazer',
      responsavelId: null,
      horasEstimadas: 3,
      prazoISO: hoursFromNowISO(62, baseTimeMs),
      beneficiariosImpactados: 20,
      ultimaAtualizacao: updatedNow,
    },
    {
      id: 'task-mulheres',
      titulo: 'Qualificação Profissional de Mulheres',
      descricao:
        'Módulo prático de empreendedorismo comunitário e roda de apoio psicossocial.',
      eixo: 'autonomia_renda',
      prioridade: 'Alta',
      status: 'em_andamento',
      responsavelId: 'vol-fernanda',
      horasEstimadas: 5,
      prazoISO: hoursFromNowISO(108, baseTimeMs),
      beneficiariosImpactados: 48,
      ultimaAtualizacao: updatedNow,
    },
  ];
}

export const QUICK_LOG_EXAMPLES = [
  {
    id: 'ex-capoeira-lgpd',
    badge: 'Teste LGPD + Nova Tarefa',
    label: 'Capoeira + falta de criança + lanches urgentes',
    text: 'Finalizamos a roda de capoeira com 24 crianças hoje. O João Pedro, 4 anos, faltou por gripe e precisamos comprar lanches urgentes para amanhã.',
  },
  {
    id: 'ex-mulheres',
    badge: 'Autonomia e Renda',
    label: 'Qualificação de mulheres + certificados',
    text: 'Finalizamos a oficina de qualificação profissional de mulheres com 18 participantes hoje e falta agendar a entrega dos certificados para quinta-feira.',
  },
  {
    id: 'ex-cecre-lgpd',
    badge: 'CECRE + Proteção ECA',
    label: 'Turma CECRE + material + proteção de menor',
    text: 'A turma CECRE 2-5 anos realizou roda de leitura com 30 crianças hoje. A Maria Clara, 3 anos, estava com febre e precisamos repor giz de cera.',
  },
] as const;

/**
 * Metas sintéticas realistas distribuídas nos 3 eixos da OSC:
 * - Cultura e Esporte (atendimentos): inicia como Meta Batida com excedente (34 / 30 -> 113,3%, faltante 0, +4 acima).
 * - Educação Infantil (entregas): inicia Em Andamento dentro do prazo saudável (0 / 2).
 * - Cultura e Esporte (entregas): inicia Em Andamento com 1 entrega concluída (1 / 4 -> 25%).
 * - Autonomia e Renda (entregas): inicia Em Andamento com >50% do prazo decorrido e <40% atingido -> Alerta de Desvio ativo.
 */
export function createSyntheticGoals(baseTimeMs: number = Date.now()): Goal[] {
  const nowISO = new Date(baseTimeMs).toISOString();

  return [
    {
      id: 'goal-cultura-atendimentos',
      titulo: 'Atendimentos Culturais e Esportivos da Semana',
      eixo: 'cultura_esporte',
      valor_alvo: 30,
      data_inicio: daysFromNowYMD(-4, baseTimeMs),
      data_fim: daysFromNowYMD(6, baseTimeMs),
      unidade: 'atendimentos',
      criadoEmISO: nowISO,
      atualizadoEmISO: nowISO,
    },
    {
      id: 'goal-cecre-entregas',
      titulo: 'Entregas Pedagógicas e Nutricionais CECRE (2–5 anos)',
      eixo: 'educacao_infantil',
      valor_alvo: 2,
      data_inicio: daysFromNowYMD(-2, baseTimeMs),
      data_fim: daysFromNowYMD(10, baseTimeMs),
      unidade: 'entregas',
      criadoEmISO: nowISO,
      atualizadoEmISO: nowISO,
    },
    {
      id: 'goal-cultura-oficinas',
      titulo: 'Oficinas de Cultura e Esporte Concluídas no Ciclo',
      eixo: 'cultura_esporte',
      valor_alvo: 4,
      data_inicio: daysFromNowYMD(-3, baseTimeMs),
      data_fim: daysFromNowYMD(11, baseTimeMs),
      unidade: 'entregas',
      criadoEmISO: nowISO,
      atualizadoEmISO: nowISO,
    },
    {
      id: 'goal-autonomia-desvio',
      titulo: 'Qualificação de Mulheres e Prestação de Contas do Ciclo',
      eixo: 'autonomia_renda',
      valor_alvo: 3,
      data_inicio: daysFromNowYMD(-16, baseTimeMs),
      data_fim: daysFromNowYMD(4, baseTimeMs),
      unidade: 'entregas',
      criadoEmISO: nowISO,
      atualizadoEmISO: nowISO,
    },
  ];
}

/**
 * Histórico sintético inicial de relatórios e boletins gerados pela gestão (100% sem dados pessoais).
 */
export function createSyntheticReportHistory(
  baseTimeMs: number = Date.now()
): ReportHistoryEntry[] {
  return [
    {
      id: 'rep-hist-semanal',
      geradoEmISO: hoursFromNowISO(-48, baseTimeMs),
      titulo: 'Boletim Executivo Semanal — Parceiros Institucionais',
      canal: 'boletim_executivo',
      periodoLabel: `${daysFromNowYMD(-9, baseTimeMs)} a ${daysFromNowYMD(-2, baseTimeMs)}`,
      eixoFiltro: 'todos',
      resumoNumerico: {
        totalEntregas: 6,
        totalAtendimentos: 184,
        taxaNoPrazoPct: 100,
        metasBatidas: 2,
        totalMetas: 3,
      },
    },
    {
      id: 'rep-hist-comunitario',
      geradoEmISO: hoursFromNowISO(-168, baseTimeMs),
      titulo: 'Resumo Comunitário — Famílias e Território (WhatsApp)',
      canal: 'comunitario_whatsapp',
      periodoLabel: `${daysFromNowYMD(-16, baseTimeMs)} a ${daysFromNowYMD(-9, baseTimeMs)}`,
      eixoFiltro: 'cultura_esporte',
      resumoNumerico: {
        totalEntregas: 4,
        totalAtendimentos: 139,
        taxaNoPrazoPct: 100,
        metasBatidas: 1,
        totalMetas: 1,
      },
    },
  ];
}

export function createInitialAppState(baseTimeMs: number = Date.now()): AppState {
  return {
    userRole: 'gestor',
    volunteers: SYNTHETIC_VOLUNTEERS,
    tasks: createSyntheticTasks(baseTimeMs),
    goals: createSyntheticGoals(baseTimeMs),
    reportHistory: createSyntheticReportHistory(baseTimeMs),
    activityLogs: [],
    lgpdHistory: [],
    atendimentosRegistradosHoje: 0,
    horasPoupadasIA: BUSINESS_RULES.HORAS_POUPADAS_BASE_SEMANA,
  };
}
