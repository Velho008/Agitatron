'use client';

import { useEffect, useState } from 'react';
import {
  Building2,
  CheckCircle2,
  Download,
  ExternalLink,
  Loader2,
  Mail,
  Plus,
  Send,
  Settings,
  ShieldCheck,
  Users,
  X,
} from 'lucide-react';
import { SYNTHETIC_EXTERNAL_ORGANIZATIONS } from '@/data/syntheticData';
import { sanitizeLGPD } from '@/lib/lgpd';
import {
  EmailRecipient,
  EmailSenderConfig,
  ReportKind,
  ReportMetricsSummary,
  SendReportEmailResult,
  ShareOutputs,
  Volunteer,
} from '@/types/cuidasimples';

interface SendReportEmailPanelProps {
  volunteers: Volunteer[];
  outputs: ShareOutputs;
  metrics: ReportMetricsSummary;
  onDownloadPdf: (kind: ReportKind) => Promise<void>;
  downloadingKind: ReportKind | null;
  onRecordEmailSent?: () => void;
}

const REPORT_OPTIONS: { id: ReportKind; label: string; desc: string }[] = [
  {
    id: 'boletim',
    label: 'Boletim para Parceiros',
    desc: 'Visual azul: impacto por eixo, metas pactuadas e resumo externo',
  },
  {
    id: 'comunitario',
    label: 'Comunicado Comunitário',
    desc: 'Visual laranja acolhedor: celebração das oficinas para famílias/equipe',
  },
  {
    id: 'completo',
    label: 'Relatório Interno de Gestão',
    desc: 'Visual executivo: carga por voluntário, alertas críticos, Kanban e metas',
  },
];

const EMAIL_CONFIG_STORAGE_KEY = 'cuidasimples_email_config_v1';
const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

const DEFAULT_EMAIL_CONFIG: EmailSenderConfig = {
  senderName: 'Coordenação Programa Quem Ama Cuida',
  replyToEmail: 'coordenacao@demo.cuidasimples.org',
  customSubject: '[CuidaSimples] Relatório de Impacto — Programa Quem Ama Cuida',
  fromEmail: '',
  resendApiKey: '',
};

export default function SendReportEmailPanel({
  volunteers,
  outputs,
  metrics,
  onDownloadPdf,
  downloadingKind,
  onRecordEmailSent,
}: SendReportEmailPanelProps) {
  const [reportKind, setReportKind] = useState<ReportKind>('boletim');
  const [selectedRecipients, setSelectedRecipients] = useState<EmailRecipient[]>(() => {
    const firstOrg = SYNTHETIC_EXTERNAL_ORGANIZATIONS[0];
    return firstOrg
      ? [
          {
            email: firstOrg.email,
            nome: firstOrg.nome,
            tipo: 'organizacao_externa',
          },
        ]
      : [];
  });
  const [customEmailInput, setCustomEmailInput] = useState('');
  const [customNote, setCustomNote] = useState('');
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [isSending, setIsSending] = useState(false);
  const [sendResult, setSendResult] = useState<SendReportEmailResult | null>(null);

  // Configuração do e-mail na UI
  const [showEmailConfig, setShowEmailConfig] = useState(false);
  const [emailConfig, setEmailConfig] = useState<EmailSenderConfig>(DEFAULT_EMAIL_CONFIG);
  const [serverResendConfigured, setServerResendConfigured] = useState(false);
  const [serverDefaultFrom, setServerDefaultFrom] = useState('CuidaSimples <onboarding@resend.dev>');
  const [configSavedFeedback, setConfigSavedFeedback] = useState(false);

  useEffect(() => {
    try {
      const saved = window.localStorage.getItem(EMAIL_CONFIG_STORAGE_KEY);
      if (saved) {
        const parsed = JSON.parse(saved) as Partial<EmailSenderConfig>;
        setEmailConfig((prev) => ({ ...prev, ...parsed }));
      }
    } catch {
      // Ignora erro de localStorage
    }

    fetch('/api/reports/send')
      .then((res) => (res.ok ? res.json() : null))
      .then((data: { resendConfigured?: boolean; defaultFrom?: string } | null) => {
        if (!data) return;
        setServerResendConfigured(Boolean(data.resendConfigured));
        if (data.defaultFrom) setServerDefaultFrom(data.defaultFrom);
      })
      .catch(() => {
        // Offline / fallback
      });
  }, []);

  function updateEmailConfig(patch: Partial<EmailSenderConfig>) {
    setEmailConfig((prev) => {
      const next = { ...prev, ...patch };
      try {
        window.localStorage.setItem(EMAIL_CONFIG_STORAGE_KEY, JSON.stringify(next));
      } catch {
        // Ignora
      }
      return next;
    });
    setConfigSavedFeedback(true);
    setTimeout(() => setConfigSavedFeedback(false), 2000);
  }

  function isSelected(email: string): boolean {
    return selectedRecipients.some(
      (r) => r.email.toLowerCase() === email.toLowerCase()
    );
  }

  function toggleRecipient(recipient: EmailRecipient) {
    setErrorMessage(null);
    setSendResult(null);
    setSelectedRecipients((prev) => {
      const exists = prev.some(
        (r) => r.email.toLowerCase() === recipient.email.toLowerCase()
      );
      if (exists) {
        return prev.filter(
          (r) => r.email.toLowerCase() !== recipient.email.toLowerCase()
        );
      }
      if (prev.length >= 10) {
        setErrorMessage('Limite máximo de 10 destinatários por envio.');
        return prev;
      }
      return [...prev, recipient];
    });
  }

  function handleAddCustomEmail() {
    setErrorMessage(null);
    const normalized = customEmailInput.trim().toLowerCase();
    if (!normalized) return;

    if (!EMAIL_REGEX.test(normalized)) {
      setErrorMessage('Digite um endereço de e-mail válido (ex.: parceiro@organizacao.org).');
      return;
    }

    if (isSelected(normalized)) {
      setCustomEmailInput('');
      return;
    }

    if (selectedRecipients.length >= 10) {
      setErrorMessage('Limite máximo de 10 destinatários por envio.');
      return;
    }

    setSelectedRecipients((prev) => [
      ...prev,
      {
        email: normalized,
        nome: 'Organização / Contato Externo',
        tipo: 'organizacao_externa',
      },
    ]);
    setCustomEmailInput('');
    setSendResult(null);
  }

  function handleOpenMailClient() {
    setErrorMessage(null);
    if (selectedRecipients.length === 0) {
      setErrorMessage(
        'Selecione pelo menos um destinatário antes de abrir seu cliente de e-mail.'
      );
      return;
    }

    const to = selectedRecipients.map((r) => r.email).join(',');
    const subject = sanitizeLGPD(
      emailConfig.customSubject.trim() ||
        '[CuidaSimples] Relatório de Impacto — Programa Quem Ama Cuida'
    ).sanitizedText;

    const notePart = customNote.trim()
      ? `${sanitizeLGPD(customNote.trim()).sanitizedText}\n\n---\n\n`
      : '';

    const reportBody =
      reportKind === 'comunitario'
        ? outputs.whatsappInstagram
        : reportKind === 'boletim'
          ? outputs.boletimExecutivo
          : `${outputs.boletimExecutivo}\n\n==================================\n\n${outputs.whatsappInstagram}`;

    const goalsSummaryLine = metrics.goalsSummary
      ? `Indicadores consolidados: ${metrics.totalBeneficiaries} beneficiários | ${metrics.completedTasks}/${metrics.totalTasks} oficinas concluídas | ${metrics.goalsSummary.metasBatidas}/${metrics.goalsSummary.totalMetas} metas batidas (${metrics.goalsSummary.taxaConclusaoNoPrazo}% no prazo).\n\n`
      : '';

    const fullBody = `${notePart}${goalsSummaryLine}${sanitizeLGPD(reportBody).sanitizedText}\n\n--\n${emailConfig.senderName || 'CuidaSimples'}`;
    const mailtoUrl = `mailto:${encodeURIComponent(to)}?subject=${encodeURIComponent(
      subject
    )}&body=${encodeURIComponent(fullBody)}`;

    window.location.href = mailtoUrl;
  }

  async function handleSendEmail() {
    setErrorMessage(null);
    setSendResult(null);

    if (selectedRecipients.length === 0) {
      setErrorMessage(
        'Selecione pelo menos um voluntário, organização parceira ou informe um e-mail externo.'
      );
      return;
    }

    setIsSending(true);
    try {
      const response = await fetch('/api/reports/send', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          reportKind,
          outputs,
          metrics,
          recipients: selectedRecipients,
          customNote: customNote.trim() || undefined,
          emailConfig,
        }),
      });

      const data = (await response.json()) as SendReportEmailResult & {
        error?: string;
      };

      if (!response.ok) {
        setErrorMessage(data.error || 'Não foi possível enviar o relatório.');
        return;
      }

      setSendResult(data);
      onRecordEmailSent?.();
    } catch {
      setErrorMessage('Erro de comunicação ao tentar enviar o relatório em PDF.');
    } finally {
      setIsSending(false);
    }
  }

  const isRealProviderReady =
    serverResendConfigured || Boolean(emailConfig.resendApiKey.trim());

  return (
    <section
      aria-label="Enviar relatório em PDF por e-mail"
      className="rounded-2xl border-2 border-indigo-200 bg-indigo-50/40 p-4 sm:p-5 space-y-4"
    >
      <div className="flex flex-wrap items-center justify-between gap-2.5">
        <div className="flex items-center gap-2.5">
          <div className="w-9 h-9 rounded-xl bg-indigo-100 text-indigo-700 flex items-center justify-center shrink-0">
            <Mail className="w-5 h-5" aria-hidden="true" />
          </div>
          <div>
            <h3 className="text-base font-bold text-slate-900">
              Enviar Relatório por E-mail (com PDF anexado)
            </h3>
            <p className="text-xs text-slate-600">
              Escolha os destinatários, personalize o remetente/assunto e envie pelo sistema ou pelo seu e-mail.
            </p>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <span
            className={`inline-flex items-center gap-1 text-xs font-semibold px-2.5 py-1 rounded-full border ${
              isRealProviderReady
                ? 'bg-emerald-50 border-emerald-200 text-emerald-800'
                : 'bg-white border-indigo-200 text-indigo-800'
            }`}
          >
            <ShieldCheck className="w-3.5 h-3.5 text-emerald-600" aria-hidden="true" />
            {isRealProviderReady ? 'Envio direto configurado' : 'Modo Demo + Seu E-mail'}
          </span>

          <button
            type="button"
            onClick={() => setShowEmailConfig((prev) => !prev)}
            className={`min-h-[40px] px-3 py-1.5 rounded-xl text-xs font-bold inline-flex items-center gap-1.5 border transition-colors ${
              showEmailConfig
                ? 'bg-[#1E3A8A] text-white border-[#1E3A8A]'
                : 'bg-white text-[#1E3A8A] border-indigo-200 hover:bg-indigo-50'
            }`}
          >
            <Settings className="w-3.5 h-3.5" aria-hidden="true" />
            {showEmailConfig ? 'Fechar Configuração' : 'Configurar E-mail'}
          </button>
        </div>
      </div>

      {/* Painel de Configuração de E-mail */}
      {showEmailConfig && (
        <div className="bg-white rounded-xl border-2 border-indigo-200 p-4 space-y-3">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div>
              <h4 className="text-sm font-bold text-[#0F172A]">
                Configurações de E-mail e Remetente
              </h4>
              <p className="text-xs text-slate-600">
                Personalize como os parceiros verão seu e-mail. O envio via Gmail/Outlook funciona sem chaves; para disparo automático com PDF em anexo, use uma chave Resend.
              </p>
            </div>
            {configSavedFeedback && (
              <span className="text-xs font-semibold text-[#059669] bg-emerald-50 px-2.5 py-1 rounded-full">
                Salvo automaticamente
              </span>
            )}
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div>
              <label
                htmlFor="email-cfg-sender"
                className="block text-xs font-bold text-slate-700 mb-1"
              >
                Nome do Remetente
              </label>
              <input
                id="email-cfg-sender"
                type="text"
                value={emailConfig.senderName}
                onChange={(e) => updateEmailConfig({ senderName: e.target.value })}
                placeholder="Ex.: Coordenação Programa Quem Ama Cuida"
                className="w-full min-h-[40px] rounded-xl border border-slate-300 px-3 text-xs sm:text-sm text-slate-900 focus:outline-none focus:ring-2 focus:ring-[#1E3A8A]"
              />
            </div>

            <div>
              <label
                htmlFor="email-cfg-replyto"
                className="block text-xs font-bold text-slate-700 mb-1"
              >
                E-mail de Resposta (Reply-To)
              </label>
              <input
                id="email-cfg-replyto"
                type="email"
                value={emailConfig.replyToEmail}
                onChange={(e) => updateEmailConfig({ replyToEmail: e.target.value })}
                placeholder="coordenacao@demo.cuidasimples.org"
                className="w-full min-h-[40px] rounded-xl border border-slate-300 px-3 text-xs sm:text-sm text-slate-900 focus:outline-none focus:ring-2 focus:ring-[#1E3A8A]"
              />
            </div>

            <div className="sm:col-span-2">
              <label
                htmlFor="email-cfg-subject"
                className="block text-xs font-bold text-slate-700 mb-1"
              >
                Assunto do E-mail
              </label>
              <input
                id="email-cfg-subject"
                type="text"
                value={emailConfig.customSubject}
                onChange={(e) => updateEmailConfig({ customSubject: e.target.value })}
                placeholder="[CuidaSimples] Relatório de Impacto — Programa Quem Ama Cuida"
                className="w-full min-h-[40px] rounded-xl border border-slate-300 px-3 text-xs sm:text-sm text-slate-900 focus:outline-none focus:ring-2 focus:ring-[#1E3A8A]"
              />
            </div>

            <div>
              <label
                htmlFor="email-cfg-from"
                className="block text-xs font-bold text-slate-700 mb-1"
              >
                Remetente Resend (From — opcional)
              </label>
              <input
                id="email-cfg-from"
                type="text"
                value={emailConfig.fromEmail}
                onChange={(e) => updateEmailConfig({ fromEmail: e.target.value })}
                placeholder={serverDefaultFrom}
                className="w-full min-h-[40px] rounded-xl border border-slate-300 px-3 text-xs sm:text-sm text-slate-900 focus:outline-none focus:ring-2 focus:ring-[#1E3A8A]"
              />
            </div>

            <div>
              <label
                htmlFor="email-cfg-key"
                className="block text-xs font-bold text-slate-700 mb-1"
              >
                Chave API Resend (opcional — disparo real)
              </label>
              <input
                id="email-cfg-key"
                type="password"
                value={emailConfig.resendApiKey}
                onChange={(e) => updateEmailConfig({ resendApiKey: e.target.value })}
                placeholder={
                  serverResendConfigured
                    ? 'Já configurada no servidor (.env.local)'
                    : 're_xxxxxxxxx (vazio = modo demo seguro)'
                }
                className="w-full min-h-[40px] rounded-xl border border-slate-300 px-3 text-xs sm:text-sm text-slate-900 focus:outline-none focus:ring-2 focus:ring-[#1E3A8A]"
              />
            </div>
          </div>
        </div>
      )}

      {/* 1. Escolha do formato do PDF */}
      <div className="space-y-1.5">
        <p className="text-xs font-bold uppercase tracking-wide text-slate-700">
          1. Qual relatório anexar / enviar?
        </p>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
          {REPORT_OPTIONS.map((opt) => {
            const active = reportKind === opt.id;
            return (
              <button
                key={opt.id}
                type="button"
                onClick={() => {
                  setReportKind(opt.id);
                  setSendResult(null);
                }}
                className={`text-left rounded-xl p-3 border transition-colors min-h-[44px] ${
                  active
                    ? 'bg-[#1E3A8A] text-white border-[#1E3A8A] shadow-sm'
                    : 'bg-white text-slate-800 border-slate-200 hover:border-indigo-300'
                }`}
              >
                <p className="text-sm font-bold">{opt.label}</p>
                <p
                  className={`text-xs mt-0.5 ${
                    active ? 'text-sky-100' : 'text-slate-600'
                  }`}
                >
                  {opt.desc}
                </p>
              </button>
            );
          })}
        </div>
      </div>

      {/* 2. Seleção rápida de Voluntários e Organizações Externas */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        {/* Voluntários */}
        <div className="bg-white rounded-xl border border-slate-200 p-3.5 space-y-2.5">
          <div className="flex items-center gap-1.5 text-xs font-bold uppercase tracking-wide text-slate-700">
            <Users className="w-4 h-4 text-[#1E3A8A]" aria-hidden="true" />
            Voluntários da Equipe (1 clique)
          </div>
          <div className="flex flex-wrap gap-2">
            {volunteers.map((vol) => {
              const selected = isSelected(vol.email);
              return (
                <button
                  key={vol.id}
                  type="button"
                  onClick={() =>
                    toggleRecipient({
                      email: vol.email,
                      nome: vol.nome,
                      tipo: 'voluntario',
                    })
                  }
                  className={`min-h-[40px] inline-flex items-center gap-1.5 px-3 py-2 rounded-xl text-xs font-semibold border transition-colors ${
                    selected
                      ? 'bg-sky-100 border-sky-400 text-sky-950'
                      : 'bg-slate-50 border-slate-200 text-slate-700 hover:bg-slate-100'
                  }`}
                  title={vol.email}
                >
                  <span>{vol.nome}</span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Organizações Externas */}
        <div className="bg-white rounded-xl border border-slate-200 p-3.5 space-y-2.5">
          <div className="flex items-center gap-1.5 text-xs font-bold uppercase tracking-wide text-slate-700">
            <Building2 className="w-4 h-4 text-[#EA580C]" aria-hidden="true" />
            Organizações Parceiras / Externas
          </div>
          <div className="flex flex-wrap gap-2">
            {SYNTHETIC_EXTERNAL_ORGANIZATIONS.map((org) => {
              const selected = isSelected(org.email);
              return (
                <button
                  key={org.id}
                  type="button"
                  onClick={() =>
                    toggleRecipient({
                      email: org.email,
                      nome: org.nome,
                      tipo: 'organizacao_externa',
                    })
                  }
                  className={`min-h-[40px] inline-flex items-center gap-1.5 px-3 py-2 rounded-xl text-xs font-semibold border transition-colors ${
                    selected
                      ? 'bg-orange-100 border-orange-400 text-orange-950'
                      : 'bg-slate-50 border-slate-200 text-slate-700 hover:bg-slate-100'
                  }`}
                  title={`${org.tipo} — ${org.email}`}
                >
                  <span>{org.nome}</span>
                </button>
              );
            })}
          </div>

          {/* Campo para outro e-mail externo */}
          <div className="flex gap-2 pt-1">
            <input
              type="email"
              value={customEmailInput}
              onChange={(e) => setCustomEmailInput(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === 'Enter') {
                  e.preventDefault();
                  handleAddCustomEmail();
                }
              }}
              placeholder="Adicionar outro e-mail externo (ex.: doador@ong.org)"
              className="flex-1 min-w-0 min-h-[44px] rounded-xl border border-slate-300 px-3 py-2 text-xs sm:text-sm text-slate-900 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-[#1E3A8A]"
              aria-label="Adicionar e-mail de organização externa"
            />
            <button
              type="button"
              onClick={handleAddCustomEmail}
              className="min-h-[44px] inline-flex items-center gap-1 px-3.5 py-2 rounded-xl bg-slate-800 hover:bg-slate-900 text-white text-xs font-bold shrink-0 transition-colors"
            >
              <Plus className="w-4 h-4" aria-hidden="true" />
              Adicionar
            </button>
          </div>
        </div>
      </div>

      {/* Lista de destinatários selecionados */}
      <div className="space-y-1.5">
        <p className="text-xs font-bold text-slate-700">
          Destinatários selecionados ({selectedRecipients.length}):
        </p>
        {selectedRecipients.length === 0 ? (
          <p className="text-xs text-slate-500 italic">
            Nenhum destinatário selecionado ainda.
          </p>
        ) : (
          <div className="flex flex-wrap gap-1.5">
            {selectedRecipients.map((r) => (
              <span
                key={r.email}
                className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-medium bg-white border border-slate-300 text-slate-800"
              >
                <span className="font-semibold">
                  {r.tipo === 'voluntario' ? 'Voluntário:' : 'Externo:'}
                </span>
                <span>{r.email}</span>
                <button
                  type="button"
                  onClick={() => toggleRecipient(r)}
                  className="text-slate-400 hover:text-red-600"
                  aria-label={`Remover ${r.email}`}
                >
                  <X className="w-3.5 h-3.5" />
                </button>
              </span>
            ))}
          </div>
        )}
      </div>

      {/* Observação opcional */}
      <div>
        <label
          htmlFor="report-custom-note"
          className="block text-xs font-bold text-slate-700 mb-1"
        >
          Mensagem curta opcional da coordenação (também protegida pela trava LGPD/ECA):
        </label>
        <input
          id="report-custom-note"
          type="text"
          value={customNote}
          onChange={(e) => setCustomNote(e.target.value)}
          placeholder="Ex.: Segue o relatório de impacto consolidado desta semana."
          className="w-full min-h-[44px] rounded-xl border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-[#1E3A8A]"
        />
      </div>

      {errorMessage && (
        <div
          role="alert"
          className="rounded-xl border border-red-200 bg-red-50 px-3.5 py-2.5 text-xs sm:text-sm font-medium text-red-800"
        >
          {errorMessage}
        </div>
      )}

      {sendResult && (
        <div
          role="status"
          className="rounded-xl border border-emerald-300 bg-emerald-50 p-3.5 space-y-2 text-emerald-950"
        >
          <div className="flex items-start gap-2">
            <CheckCircle2 className="w-5 h-5 text-emerald-700 shrink-0 mt-0.5" aria-hidden="true" />
            <div className="space-y-1 text-xs sm:text-sm">
              <p className="font-bold">
                {sendResult.mode === 'resend'
                  ? 'E-mail com PDF enviado!'
                  : 'Envio Simulado Concluído (Modo Demo Offline)'}
              </p>
              <p>{sendResult.message}</p>
              <p className="text-xs text-emerald-800">
                Anexo: <strong>{sendResult.fileName}</strong> • Destinatários:{' '}
                {sendResult.recipients.map((r) => r.email).join(', ')}
              </p>
            </div>
          </div>
        </div>
      )}

      {/* Ações finais */}
      <div className="flex flex-col sm:flex-row flex-wrap gap-2.5 pt-1">
        <button
          type="button"
          onClick={handleSendEmail}
          disabled={isSending || selectedRecipients.length === 0}
          className="flex-1 min-h-[48px] inline-flex items-center justify-center gap-2 px-5 py-3 rounded-xl bg-[#1E3A8A] hover:bg-blue-900 disabled:opacity-50 text-white font-bold text-sm shadow-sm transition-colors"
        >
          {isSending ? (
            <>
              <Loader2 className="w-4 h-4 animate-spin" aria-hidden="true" />
              Gerando PDF e enviando...
            </>
          ) : (
            <>
              <Send className="w-4 h-4" aria-hidden="true" />
              Enviar Relatório PDF por E-mail
            </>
          )}
        </button>

        <button
          type="button"
          onClick={handleOpenMailClient}
          disabled={selectedRecipients.length === 0}
          className="min-h-[48px] inline-flex items-center justify-center gap-2 px-4 py-3 rounded-xl bg-[#EA580C] hover:bg-orange-700 disabled:opacity-50 text-white font-bold text-sm shadow-sm transition-colors"
        >
          <ExternalLink className="w-4 h-4" aria-hidden="true" />
          Abrir no Meu E-mail
        </button>

        <button
          type="button"
          onClick={() => onDownloadPdf(reportKind)}
          disabled={downloadingKind !== null}
          className="min-h-[48px] inline-flex items-center justify-center gap-2 px-4 py-3 rounded-xl bg-white hover:bg-slate-50 border border-slate-300 text-slate-800 font-bold text-sm transition-colors disabled:opacity-50"
        >
          {downloadingKind === reportKind ? (
            <>
              <Loader2 className="w-4 h-4 animate-spin" aria-hidden="true" />
              Gerando PDF...
            </>
          ) : (
            <>
              <Download className="w-4 h-4" aria-hidden="true" />
              Baixar este PDF
            </>
          )}
        </button>
      </div>
    </section>
  );
}
