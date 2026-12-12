export type Eixo = 'educacao_infantil' | 'cultura_esporte' | 'autonomia_renda';

export type TaskStatus = 'a_fazer' | 'em_andamento' | 'concluido';

export type TaskPriority = 'Alta' | 'Média' | 'Baixa';

export type AlertType = 'sobrecarga' | 'prazo_critico' | 'sem_responsavel';

export type AlertSeverity = 'alta' | 'critica';

export type AISource = 'gemini' | 'openai' | 'motor_deterministico';

export type UserRole = 'gestor' | 'voluntario';

export type GoalStatus = 'Em Andamento' | 'Meta Batida';

export type GoalMetricUnit = 'entregas' | 'atendimentos';

export interface EixoMeta {
  id: Eixo;
  label: string;
  shortLabel: string;
  description: string;
  badgeBg: string;
  badgeText: string;
  borderColor: string;
}

export interface Volunteer {
  id: string;
  nome: string;
  email: string;
  papel: string;
  especialidade: string;
  eixos: Eixo[];
  limiteHoras: number;
  limiteTarefas: number;
  avatarIniciais: string;
  corAvatar: string;
}

export interface ExternalOrganization {
  id: string;
  nome: string;
  tipo: string;
  email: string;
}

export type ReportKind = 'boletim' | 'comunitario' | 'completo';

export interface ReportEixoSummary {
  eixo: Eixo;
  eixoLabel: string;
  concluido: number;
  total: number;
  beneficiarios: number;
}

export interface ReportGoalSummaryItem {
  titulo: string;
  eixoLabel: string;
  atual: number;
  meta: number;
  unidade: GoalMetricUnit;
  progressoPercentual: number;
  status: GoalStatus;
  alertaDesvio: boolean;
}

export interface ReportGoalsSummary {
  totalMetas: number;
  metasBatidas: number;
  metasEmDesvio: number;
  taxaConclusaoNoPrazo: number;
  items: ReportGoalSummaryItem[];
}

export interface ReportVolunteerLoadItem {
  nome: string;
  papel: string;
  horasSemanais: number;
  limiteHoras: number;
  tarefasAtivas: number;
  statusCarga: 'saudavel' | 'atencao' | 'sobrecarregado';
}

export interface ReportTaskSnapshotItem {
  titulo: string;
  eixoLabel: string;
  status: TaskStatus;
  prioridade: TaskPriority;
  responsavelNome: string;
  horasEstimadas: number;
}

export interface ReportAlertSnapshotItem {
  titulo: string;
  severidade: AlertSeverity;
  mensagem: string;
}

export interface ReportTeamSummary {
  totalVoluntarios: number;
  sobrecarregados: number;
  tarefasAtrasadas: number;
  tarefasSemResponsavel: number;
  tarefasPrioridadeAltaPendentes: number;
  voluntarios?: ReportVolunteerLoadItem[];
  alertasAtivos?: ReportAlertSnapshotItem[];
  tarefasResumo?: ReportTaskSnapshotItem[];
}

export interface ReportMetricsSummary {
  totalBeneficiaries: number;
  completedTasks: number;
  totalTasks: number;
  criticalAlertsCount: number;
  horasPoupadasIA: number;
  eixosBreakdown?: ReportEixoSummary[];
  goalsSummary?: ReportGoalsSummary;
  teamSummary?: ReportTeamSummary;
}

export interface ReportPdfRequest {
  reportKind: ReportKind;
  outputs: ShareOutputs;
  metrics: ReportMetricsSummary;
}

export interface EmailRecipient {
  email: string;
  nome?: string;
  tipo: 'voluntario' | 'organizacao_externa';
}

export interface EmailSenderConfig {
  senderName: string;
  replyToEmail: string;
  customSubject: string;
  fromEmail: string;
  resendApiKey: string;
}

export interface SendReportEmailRequest {
  reportKind: ReportKind;
  outputs: ShareOutputs;
  metrics: ReportMetricsSummary;
  recipients: EmailRecipient[];
  customNote?: string;
  emailConfig?: Partial<EmailSenderConfig>;
}

export interface SendReportEmailResult {
  success: boolean;
  mode: 'resend' | 'simulado_offline';
  message: string;
  fileName: string;
  recipients: EmailRecipient[];
  sentAtISO: string;
  providerMessageId?: string;
  lgpdRedactionsApplied: number;
}

export interface VolunteerWithLoad extends Volunteer {
  horasSemanais: number;
  tarefasAtivas: number;
  statusCarga: 'saudavel' | 'atencao' | 'sobrecarregado';
}

export interface Task {
  id: string;
  titulo: string;
  descricao: string;
  eixo: Eixo;
  prioridade: TaskPriority;
  status: TaskStatus;
  responsavelId: string | null;
  horasEstimadas: number;
  prazoISO: string;
  beneficiariosImpactados: number;
  criadoPorIA?: boolean;
  priorizada?: boolean;
  ultimaAtualizacao: string;
  concluidoEmISO?: string;
}

export interface AlertSuggestion {
  acaoLabel: string;
  descricaoAcao: string;
  taskId: string;
  taskTitulo: string;
  targetVolunteerId?: string;
  targetVolunteerNome?: string;
  marcarEmAndamento?: boolean;
  marcarPriorizada?: boolean;
}

export interface CriticalAlert {
  id: string;
  tipo: AlertType;
  severidade: AlertSeverity;
  titulo: string;
  mensagem: string;
  volunteerId?: string;
  taskId?: string;
  sugestao: AlertSuggestion;
}

export interface LGPDRedactedItem {
  original: string;
  categoria: string;
  substituicao: string;
}

export interface LGPDSanitizationResult {
  originalText: string;
  sanitizedText: string;
  hadSensitiveData: boolean;
  redactedItems: LGPDRedactedItem[];
}

export interface NewTaskProposal {
  titulo: string;
  descricao: string;
  eixo: Eixo;
  prioridade: TaskPriority;
  horasEstimadas: number;
  prazoHoras: number;
  responsavelId: string | null;
}

export interface QuickLogParseResult {
  resumoLimpo: string;
  eixoDetectado: Eixo;
  atividadeDetectada: string;
  beneficiariosSomados: number;
  tarefaAtualizadaId: string | null;
  tarefaAtualizadaTitulo: string | null;
  novoStatusTarefa: TaskStatus | null;
  novasTarefasCriadas: NewTaskProposal[];
  lgpd: LGPDSanitizationResult;
  fonteIA: AISource;
  explicacaoIA: string;
}

export interface ActivityLogEntry {
  id: string;
  timestampISO: string;
  resumoLimpo: string;
  eixo: Eixo;
  beneficiariosSomados: number;
  acoesExecutadas: string[];
  lgpdBloqueios: LGPDRedactedItem[];
  fonteIA: AISource;
  completedTaskId?: string | null;
}

export interface ShareOutputs {
  whatsappInstagram: string;
  boletimExecutivo: string;
  lgpdReport: {
    protegido: boolean;
    itensBloqueados: LGPDRedactedItem[];
    totalBloqueios: number;
  };
  geradoEm: string;
  fonteIA: AISource;
}

export interface RebalanceTaskChange {
  taskId: string;
  taskTitulo: string;
  horasEstimadas: number;
  prioridade: TaskPriority;
  fromVolunteerId: string | null;
  fromVolunteerNome: string;
  toVolunteerId: string | null;
  toVolunteerNome: string;
}

export interface RebalanceVolunteerImpact {
  volunteerId: string;
  volunteerNome: string;
  horasAntes: number;
  horasDepois: number;
  tarefasAntes: number;
  tarefasDepois: number;
  statusAntes: VolunteerWithLoad['statusCarga'];
  statusDepois: VolunteerWithLoad['statusCarga'];
}

export interface RebalanceSummary {
  appliedAtISO: string;
  previousTasks: Task[];
  previousHorasPoupadasIA: number;
  changes: RebalanceTaskChange[];
  volunteerImpacts: RebalanceVolunteerImpact[];
}

export interface Goal {
  id: string;
  titulo: string;
  eixo: Eixo;
  valor_alvo: number;
  data_inicio: string;
  data_fim: string;
  unidade: GoalMetricUnit;
  criadoEmISO: string;
  atualizadoEmISO: string;
}

export interface GoalInput {
  titulo: string;
  eixo: Eixo;
  valor_alvo: number;
  data_inicio: string;
  data_fim: string;
  unidade?: GoalMetricUnit;
}

export interface DeliveryRecord {
  id: string;
  titulo: string;
  eixo: Eixo;
  dataISO: string;
  prazoISO: string;
  noPrazo: boolean;
  entregas: number;
  atendimentos: number;
  origem: 'kanban' | 'registro_ia';
}

export interface GoalProgress {
  goal: Goal;
  atual: number;
  meta: number;
  faltante: number;
  excedente: number;
  progressoPercentual: number;
  progressoBarra: number;
  status: GoalStatus;
  prazoDecorridoPct: number;
  alertaDesvio: boolean;
  registrosVinculados: number;
}

export interface MonitoringFilters {
  eixo: Eixo | 'todos';
  dataInicio: string;
  dataFim: string;
}

export interface MonitoringReportSummary {
  totalEntregas: number;
  totalAtendimentos: number;
  entregasNoPrazo: number;
  taxaConclusaoNoPrazo: number;
  metasBatidas: number;
  metasEmAndamento: number;
  metasEmDesvio: number;
  totalMetasFiltradas: number;
  periodoVazio: boolean;
  mensagemPeriodoVazio: string | null;
  registrosFiltrados: DeliveryRecord[];
}

export type ReportChannel =
  | 'boletim_executivo'
  | 'comunitario_whatsapp'
  | 'comunitario_instagram'
  | 'monitoramento_gestao'
  | 'pdf_download'
  | 'email_pdf';

export interface ReportHistoryEntry {
  id: string;
  geradoEmISO: string;
  titulo: string;
  canal: ReportChannel;
  periodoLabel: string;
  eixoFiltro: Eixo | 'todos';
  resumoNumerico: {
    totalEntregas: number;
    totalAtendimentos: number;
    taxaNoPrazoPct: number;
    metasBatidas: number;
    totalMetas: number;
  };
}

export interface AppState {
  userRole: UserRole;
  volunteers: Volunteer[];
  tasks: Task[];
  goals: Goal[];
  reportHistory: ReportHistoryEntry[];
  activityLogs: ActivityLogEntry[];
  lgpdHistory: LGPDRedactedItem[];
  atendimentosRegistradosHoje: number;
  horasPoupadasIA: number;
}
