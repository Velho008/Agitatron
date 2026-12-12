# Registro de Engenharia de Prompts — Renato (Equipe Agitatron)

> **Conformidade com o Edital Nº 01/2026 (Hackathon PMI-DF — Impacto Social: IA & Gestão de Projetos):**
> Histórico individual e auditável de todos os prompts e instruções enviados por **Renato** à IA durante o desenvolvimento do projeto **CuidaSimples — IA Trabalhe Para Nós**.

---

## Prompt #01 — Leitura e Reconhecimento Inicial do Repositório

- **Data / Hora:** 2026-12-12 10:28
- **Responsável (Equipe Agitatron):** Renato
- **Modelo / Agente Utilizado:** Antigravity
- **Objetivo:** Ler o repositório `Agitatron` e mapear o estado atual do projeto, arquitetura, documentação e arquivos existentes.

### Prompt Utilizado
```text
Vamos trabalhar no repositorio do agitatron, leia nele e fale oq esta
```

### Artefatos Criados ou Modificados
- Nenhum arquivo alterado (apenas leitura e diagnóstico do repositório).

### Validação Executada
- [x] Leitura de `README.md`, `GEMINI.md`, `package.json`, estrutura de diretórios e status Git.

---

## Prompt #02 — Diagnóstico de `git pull` e Sincronização com `origin/main`

- **Data / Hora:** 2026-12-12 10:49
- **Responsável (Equipe Agitatron):** Renato
- **Modelo / Agente Utilizado:** Antigravity
- **Objetivo:** Diagnosticar o motivo pelo qual o `git pull` não funcionava no terminal e sincronizar o repositório local com `origin/main`.

### Prompt Utilizado
```text
pq nao conseguidar git pull
```

### Artefatos Criados ou Modificados
- Repositório sincronizado via `git pull` (fast-forward `10929f5..b711db4`), trazendo `docs/prompts_gustavo.md`, `docs/prompts_juan.md`, `docs/prompts_renato.md` e `docs/prompts_velho.md`.

### Validação Executada
- [x] Verificação de diretório `.git`, `git remote -v`, `git status` e execução de `git pull` dentro de `hackaton/Agitatron`.

---

## Prompt #03 — Regra de Registro Automático em `docs/prompts_renato.md`

- **Data / Hora:** 2026-12-12 10:50
- **Responsável (Equipe Agitatron):** Renato
- **Modelo / Agente Utilizado:** Antigravity
- **Objetivo:** Estabelecer o registro automático e contínuo de todas as instruções/prompts digitados por Renato no arquivo `docs/prompts_renato.md`, seguindo o template oficial do projeto.

### Prompt Utilizado
```text
tudo que eu digitar, voce vai colocar no prompt_renato, todas as instrucoes que eu trazer para voce, ok
```

### Artefatos Criados ou Modificados
- `docs/prompts_renato.md` — Inicializado com o cabeçalho de auditoria PMI-DF e registro dos Prompts #01 a #03.

### Validação Executada
- [x] Template alinhado com `docs/prompts.md`.
- [x] Conformidade 100% dados sintéticos e trava LGPD/ECA verificada.

---

## Prompt #04 — Análise de Infraestrutura e Custos para Exportação PDF + Envio por E-mail

- **Data / Hora:** 2026-12-12 10:58
- **Responsável (Equipe Agitatron):** Renato
- **Modelo / Agente Utilizado:** Antigravity
- **Objetivo:** Levantar a infraestrutura necessária e estimativa de custos para adicionar exportação de relatórios em PDF e envio por e-mail para voluntários e/ou organizações externas, baseado na arquitetura atual do projeto (Next.js App Router).

### Prompt Utilizado
```text
baseado no que temos no projeto, para implementar uma funcao que exporta os relatorios sendo eles PDF e enviar para o email do voluntario e ou de organizacao externa, apenas me fale qual a infra/custo.
```

### Artefatos Criados ou Modificados
- `docs/prompts_renato.md` — Registro do Prompt #04 (nenhum código alterado; apenas análise técnica solicitada).

### Validação Executada
- [x] Leitura de `src/components/ShareImpactModal.tsx` e `src/types/cuidasimples.ts` para embasar a análise na arquitetura atual.
- [x] Conformidade 100% dados sintéticos e trava LGPD/ECA considerada na análise.

---

## Prompt #05 — Levantamento de Requisitos e Arquitetura para Exportação PDF e Envio por E-mail

- **Data / Hora:** 2026-12-12 11:08
- **Responsável (Equipe Agitatron):** Renato
- **Modelo / Agente Utilizado:** Antigravity
- **Objetivo:** Levantar requisitos funcionais (BDD), requisitos não-funcionais, arquitetura técnica, contratos de API, impactos no modelo de dados e plano de implementação para exportação de relatórios em PDF e envio por e-mail a voluntários e organizações externas.

### Prompt Utilizado
```text
vamos implementar a criacao do pdf e o envio do  email, levante os requisitos, arquitetura e afins
```

### Artefatos Criados ou Modificados
- `docs/prompts_renato.md` — Registro do Prompt #05 (levantamento de requisitos e arquitetura antes da implementação).

### Validação Executada
- [x] Alinhamento com `docs/spec.md` (RF01–RF05), `GEMINI.md` e `src/components/ShareImpactModal.tsx`.
- [x] Conformidade 100% dados sintéticos e trava LGPD/ECA verificada no desenho arquitetural.

---

## Prompt #06 — Criação de Branch e Implementação de Exportação PDF + Envio por E-mail

- **Data / Hora:** 2026-12-12 11:20
- **Responsável (Equipe Agitatron):** Renato
- **Modelo / Agente Utilizado:** Antigravity
- **Objetivo:** Criar a branch `feat/pdf-email-reports` e implementar ponta a ponta os requisitos RF06 (Exportação de Relatórios em PDF com trava LGPD/ECA) e RF07 (Envio do PDF por e-mail para voluntários e/ou organizações externas via Resend API ou fallback simulado offline).

### Prompt Utilizado
```text
crie uma banch e implemente a solucao  em uma nova branch
```

### Artefatos Criados ou Modificados
- `package.json` / `package-lock.json` — Adicionada dependência `pdf-lib` para geração leve de PDF em TypeScript.
- `.env.example` — Documentadas variáveis opcionais `RESEND_API_KEY` e `REPORT_FROM_EMAIL`.
- `src/types/cuidasimples.ts` — Adicionados `email` em `Volunteer`, `ExternalOrganization`, `ReportKind`, `ReportMetricsSummary`, `ReportPdfRequest`, `EmailRecipient`, `SendReportEmailRequest` e `SendReportEmailResult`.
- `src/data/syntheticData.ts` — Incluídos e-mails 100% sintéticos nos 5 voluntários e lista `SYNTHETIC_EXTERNAL_ORGANIZATIONS`.
- `src/lib/pdfGenerator.ts` — Motor de geração de PDF (`pdf-lib`) com cabeçalho institucional, KPIs, sanitização WinAnsi + trava obrigatória `sanitizeLGPD()` e rodapé de conformidade.
- `src/app/api/reports/pdf/route.ts` — Endpoint `POST /api/reports/pdf` para download de PDF sanitizado (100% offline).
- `src/app/api/reports/send/route.ts` — Endpoint `POST /api/reports/send` para validação de destinatários, geração de PDF em memória e disparo via Resend API ou modo demo offline.
- `src/components/SendReportEmailPanel.tsx` — Painel interativo de seleção de voluntários, organizações externas, e-mail avulso e disparo do PDF.
- `src/components/ShareImpactModal.tsx` — Botões `Baixar PDF` nos cards e integração do painel de envio por e-mail.
- `src/components/CuidaSimplesApp.tsx` — Compatibilidade com `localStorage` anterior (backfill de e-mails sintéticos) e passagem de `volunteers` e `metrics` para o modal.
- `docs/spec.md`, `README.md`, `docs/prompts.md`, `docs/prompts_renato.md` — Documentação de RF06–RF07 e registro auditável.

### Validação Executada
- [x] Branch `feat/pdf-email-reports` criada.
- [x] `npm run typecheck` aprovado sem erros.
- [x] `npm run build` aprovado sem erros.
- [x] Conformidade 100% dados sintéticos e trava LGPD/ECA verificada.

---

## Prompt #07 — Commit na Branch `feat/pdf-email-reports` e Execução do Servidor Local

- **Data / Hora:** 2026-12-12 11:26
- **Responsável (Equipe Agitatron):** Renato
- **Modelo / Agente Utilizado:** Antigravity
- **Objetivo:** Realizar o commit das alterações de exportação PDF e envio por e-mail na branch `feat/pdf-email-reports` e subir o servidor local (`npm run dev`) para teste em tela.

### Prompt Utilizado
```text
pode sim
```

### Artefatos Criados ou Modificados
- `docs/prompts_renato.md` — Registro do Prompt #07 antes do commit.
- Commit criado na branch `feat/pdf-email-reports`.

### Validação Executada
- [x] Commit realizado na branch `feat/pdf-email-reports`.
- [x] Servidor local Next.js iniciado em `http://localhost:3000`.

---

## Prompt #08 — Merge da `main` (Dashboard Nível 2), Adaptação dos Relatórios PDF/E-mail e Configuração de `.env.local`

- **Data / Hora:** 2026-12-12 11:32
- **Responsável (Equipe Agitatron):** Renato
- **Modelo / Agente Utilizado:** Antigravity
- **Objetivo:** Atualizar a branch local com o commit mais recente da `origin/main` (`a57ae95` — Dashboard Nível 2), resolver conflitos de merge integrando o download de PDF e envio por e-mail na nova aba editável `ShareImpactView`, adicionar campo opcional de e-mail em `AddVolunteerModal.tsx` e preparar `.env.local` (ignorado pelo Git) para disparo real de e-mails.

### Prompt Utilizado
```text
da pull da main ai, e puxa as alteracoes e faz as altertacoes que forem necessarias para enviar, e configure meu ambiente para permitir enviar para o email
```

### Artefatos Criados ou Modificados
- `src/components/CuidaSimplesApp.tsx` — Merge resolvido mantendo `TaskFormModal`, `AddVolunteerModal`, normalização de `prioridade` + `email` no `localStorage`, suporte a `email` em `handleAddVolunteer` e passagem de `volunteers` e `metrics` para `ShareImpactView`.
- `src/components/ShareImpactModal.tsx` — Merge resolvido preservando a nova tela editável `ShareImpactView` (WhatsApp/Instagram + Boletim) e integrando `Baixar PDF` e `SendReportEmailPanel` usando os rascunhos editados em tempo real.
- `src/components/AddVolunteerModal.tsx` — Campo opcional de e-mail sintético para novos voluntários.
- `.env.local` *(local, não versionado no Git)* — Criado com estrutura pronta para `RESEND_API_KEY` e `REPORT_FROM_EMAIL`.
- `docs/prompts_renato.md` — Registro do Prompt #08.

### Validação Executada
- [x] `git fetch origin` e `git merge origin/main` concluídos com conflitos resolvidos.
- [x] `npm run typecheck` aprovado sem erros.
- [x] `npm run build` aprovado sem erros.
- [x] `.env.local` verificado como ignorado em `.gitignore`.

---

## Prompt #09 — Reinicialização do Servidor Local para Teste de PDF e E-mail Real

- **Data / Hora:** 2026-12-12 11:40
- **Responsável (Equipe Agitatron):** Renato
- **Modelo / Agente Utilizado:** Antigravity
- **Objetivo:** Reiniciar o servidor de desenvolvimento Next.js (`npm run dev`) para carregar as variáveis atualizadas em `.env.local` e testar a geração de PDF e o envio real por e-mail.

### Prompt Utilizado
```text
reinicie o servidor, para realizar o teste do pdf e email
```

### Artefatos Criados ou Modificados
- `docs/prompts_renato.md` — Registro do Prompt #09.

### Validação Executada
- [x] Servidor `npm run dev` reiniciado carregando `.env.local`.

---

## Prompt #10 — Remoção de Termos de "Prestação de Contas" (Adequação a OSC Sem Fins Lucrativos)

- **Data / Hora:** 2026-12-12 11:45
- **Responsável (Equipe Agitatron):** Renato
- **Modelo / Agente Utilizado:** Antigravity
- **Objetivo:** Substituir todas as referências a "prestação de contas" / "prestar contas" no código-fonte, dados sintéticos, PDF, motor de IA e documentação ativa por termos alinhados a uma OSC sem fins lucrativos ("envio de relatórios", "relatórios de impacto", "boletim executivo de impacto social").

### Prompt Utilizado
```text
muito, bom retirar tudo qeue me mencione/se releacione com prestacao de contas ja que estamos trabalhando com uma organizacao sem fins lucrativos, troque esses termos relacionados a isso com para enviar relatorios e tal
```

### Artefatos Criados ou Modificados
- `src/components/DashboardHome.tsx`, `src/components/QuickLogCard.tsx`, `src/components/SendReportEmailPanel.tsx` — Atualização de rótulos, botões e placeholders da interface.
- `src/data/syntheticData.ts` — Tarefa renomeada para `Envio de Relatório Mensal aos Parceiros` (`task-relatorio-parceiros`), e-mail sintético atualizado para `relatorios@institutoinfancia.demo.org` e especialidade atualizada.
- `src/lib/pdfGenerator.ts`, `src/lib/aiEngine.ts`, `src/lib/lgpd.ts`, `src/app/api/ai/route.ts` — Atualização de títulos do PDF, cabeçalho do boletim, prompts e regras de correspondência.
- `README.md`, `docs/charter.md`, `docs/spec.md`, `docs/prompts_renato.md` — Documentação ativa alinhada à nova terminologia.

### Validação Executada
- [x] Varredura completa (`grep`) em `src/`, `README.md`, `docs/charter.md` e `docs/spec.md` confirmando zero ocorrências restantes.
- [x] `npm run typecheck` aprovado sem erros.
- [x] `npm run build` aprovado sem erros.

---

## Prompt #11 — Commit da Adequação de Terminologia e Disponibilização do Servidor para Teste Manual

- **Data / Hora:** 2026-12-12 11:47
- **Responsável (Equipe Agitatron):** Renato
- **Modelo / Agente Utilizado:** Antigravity
- **Objetivo:** Commitar na branch `feat/pdf-email-reports` a remoção de termos de "prestação de contas" e garantir o servidor local rodando em `http://localhost:3000` para validação e teste manual.

### Prompt Utilizado
```text
pode fazer o commit e abte o servidor para validacao e teste manual
```

### Artefatos Criados ou Modificados
- `docs/prompts_renato.md` — Registro do Prompt #11 antes do commit.
- Commit criado na branch `feat/pdf-email-reports`.

### Validação Executada
- [x] Commit realizado na branch `feat/pdf-email-reports`.
- [x] Servidor local confirmado ativo em `http://localhost:3000`.

---

## Prompt #12 — Correção de CSS no Servidor Local (Limpeza de `.next` e Reinício do `next dev`)

- **Data / Hora:** 2026-12-12 11:49
- **Responsável (Equipe Agitatron):** Renato
- **Modelo / Agente Utilizado:** Antigravity
- **Objetivo:** Corrigir a renderização sem CSS (HTML puro) causada pelo conflito de cache `.next` após rodar `npm run build` com o `next dev` ativo, limpando `.next` e reiniciando o servidor de desenvolvimento.

### Prompt Utilizado
```text
da uma olhadinha que o site ta puro HTML
```

### Artefatos Criados ou Modificados
- `docs/prompts_renato.md` — Registro do Prompt #12.
- Cache local `.next` limpo e servidor `npm run dev` reiniciado.

### Validação Executada
- [x] Remoção de `.next` e reinício limpo de `npm run dev` em `http://localhost:3000`.

---

## Prompt #13 — Merge da Branch `feat/pdf-email-reports` na `main` e Push para `origin/main`

- **Data / Hora:** 2026-12-12 11:55
- **Responsável (Equipe Agitatron):** Renato
- **Modelo / Agente Utilizado:** Antigravity
- **Objetivo:** Finalizar o registro de prompts, atualizar `main` com `origin/main`, realizar o merge da branch `feat/pdf-email-reports` na `main` e enviar as alterações para o repositório remoto.

### Prompt Utilizado
```text
vamos prosseguir com o merge na main
```

### Artefatos Criados ou Modificados
- `docs/prompts_renato.md` — Registro do Prompt #13.
- Merge de `feat/pdf-email-reports` na branch `main`.

### Validação Executada
- [x] Verificação de `origin/main` antes do merge.
- [x] Merge na `main` e push para `origin/main` sem expor `.env.local`.

---

## Prompt #14 — Diagnóstico de Envio de E-mail na Máquina de Outro Integrante

- **Data / Hora:** 2026-12-12 12:11
- **Responsável (Equipe Agitatron):** Renato
- **Modelo / Agente Utilizado:** Antigravity
- **Objetivo:** Diagnosticar por que o teste de envio de e-mail realizado na máquina de outro membro da equipe não entregou no e-mail do Renato e orientar as soluções possíveis.

### Prompt Utilizado
```text
meu amigo foi testar na maquina dele, ele fez tudo certo mas nao enviou o email no meu email oq pode ser?
```

### Artefatos Criados ou Modificados
- `docs/prompts_renato.md` — Registro do Prompt #14 (diagnóstico técnico; sem alteração de código).

### Validação Executada
- [x] Revisão das regras de envio da rota `src/app/api/reports/send/route.ts` e restrições do sandbox do Resend (`onboarding@resend.dev`).

---

## Prompt #15 — Pull da `main` (Módulo de Metas & Config de E-mail) e Reestruturação dos Relatórios PDF e E-mail

- **Data / Hora:** 2026-12-12 12:37
- **Responsável (Equipe Agitatron):** Renato
- **Modelo / Agente Utilizado:** Antigravity
- **Objetivo:** Puxar as últimas alterações da `origin/main` (módulo de Metas & Monitoramento + configuração de e-mail na UI) e reestruturar a geração de PDF, o corpo HTML do e-mail e o histórico de relatórios para refletir integralmente todos os dados reais do software (desempenho por eixo, metas batidas/em desvio, taxa de conclusão no prazo, situação da equipe e alertas).

### Prompt Utilizado
```text
faça o pull da main, e reestruture a parte de relatorios e envios ao email para adequar as informações contidas no software
```

### Artefatos Criados ou Modificados
- `src/types/cuidasimples.ts` — Enriquecido `ReportMetricsSummary` com `eixosBreakdown`, `goalsSummary` e `teamSummary`; adicionados canais `pdf_download` e `email_pdf` em `ReportChannel`.
- `src/lib/pdfGenerator.ts` — PDF reestruturado com KPIs atualizados (incluindo Metas Batidas), seções de *Desempenho por Eixo de Atuação*, *Acompanhamento de Metas e Indicadores*, *Situação da Equipe e Alertas Operacionais* e selo LGPD/ECA em todos os campos.
- `src/app/api/reports/send/route.ts` — Corpo HTML do e-mail enriquecido com tabela de KPIs, resumo por eixo e metas do ciclo; mensagem de erro clara para restrição de sandbox do Resend (`onboarding@resend.dev`).
- `src/components/CuidaSimplesApp.tsx` — Cálculo e envio das métricas completas (`eixosBreakdown`, `goalsSummary`, `teamSummary`) para `ShareImpactView` e registro automático de downloads PDF e envios por e-mail no `reportHistory`.
- `src/components/ShareImpactModal.tsx`, `src/components/SendReportEmailPanel.tsx`, `src/components/GoalsMonitoringView.tsx` — Faixa de indicadores sincronizados na tela de relatórios, descrições atualizadas dos tipos de PDF, resumo consolidado no `mailto:` e badges de `Relatório PDF` / `Envio por E-mail (PDF)` no histórico de monitoramento.
- `docs/prompts_renato.md` — Registro do Prompt #15.

### Validação Executada
- [x] `git pull --ff-only origin main` concluído (`3370e93..b68b8ce`).
- [x] `npm run typecheck` aprovado sem erros.
- [x] `npm run build` aprovado sem erros.
- [x] Conformidade 100% dados sintéticos e trava LGPD/ECA verificada.

---

## Prompt #16 — Análise da Diferença Entre os Boletins e Motivo da Semelhança

- **Data / Hora:** 2026-12-12 12:44
- **Responsável (Equipe Agitatron):** Renato
- **Modelo / Agente Utilizado:** Antigravity
- **Objetivo:** Explicar a diferença conceitual entre os 3 tipos de relatórios/boletins disponíveis no sistema e diagnosticar por que eles estão visualmente muito parecidos no PDF e no e-mail.

### Prompt Utilizado
```text
qual a diferença entre os boletins? e pq todos eles são iguais?
```

### Artefatos Criados ou Modificados
- `docs/prompts_renato.md` — Registro do Prompt #16 (análise diagnóstica; sem alteração de código).

### Validação Executada
- [x] Inspeção de `src/lib/aiEngine.ts`, `src/lib/pdfGenerator.ts`, `src/app/api/reports/send/route.ts` e `src/data/syntheticData.ts`.

---

## Prompt #17 — Diferenciação Real dos 3 Formatos de Relatório (PDF + Corpo do E-mail)

- **Data / Hora:** 2026-12-12 12:45
- **Responsável (Equipe Agitatron):** Renato
- **Modelo / Agente Utilizado:** Antigravity
- **Objetivo:** Diferenciar visualmente e no conteúdo os 3 tipos de relatórios no PDF e no corpo HTML do e-mail: (1) Boletim para Parceiros (azul, foco externo em eixos e metas), (2) Comunicado Comunitário (laranja acolhedor, celebração das oficinas concluídas) e (3) Relatório Interno de Gestão (slate/executivo, carga por voluntário, alertas críticos, mapa do Kanban e metas em desvio).

### Prompt Utilizado
```text
sim
```

### Artefatos Criados ou Modificados
- `src/types/cuidasimples.ts` — Adicionados `ReportVolunteerLoadItem`, `ReportTaskSnapshotItem` e `ReportAlertSnapshotItem` em `ReportTeamSummary`.
- `src/components/CuidaSimplesApp.tsx` — Envio do detalhamento real de carga dos voluntários, alertas críticos ativos e mapa de tarefas para `ShareImpactView`.
- `src/lib/pdfGenerator.ts` — 3 layouts, paletas e conteúdos distintos por `ReportKind` (`boletim-parceiros`, `comunicado-comunitario`, `relatorio-interno-gestao`), todos protegidos por `sanitizeLGPD()`.
- `src/app/api/reports/send/route.ts` — 3 templates HTML de e-mail distintos (cores, KPIs e blocos específicos por público).
- `src/components/SendReportEmailPanel.tsx` — Rótulos e descrições claras para os 3 formatos.
- `docs/prompts_renato.md` — Registro do Prompt #17.

### Validação Executada
- [x] `npm run typecheck` aprovado sem erros.
- [x] `npm run build` aprovado sem erros.
- [x] `npm test` (5/5) aprovado.
- [x] Conformidade 100% dados sintéticos e trava LGPD/ECA verificada.

---

## Prompt #18 — Pull da `origin/main`

- **Data / Hora:** 2026-12-12 13:27
- **Responsável (Equipe Agitatron):** Renato
- **Modelo / Agente Utilizado:** Antigravity
- **Objetivo:** Puxar as últimas atualizações de `origin/main` preservando as alterações locais da reestruturação dos 3 formatos de relatórios PDF e e-mail.

### Prompt Utilizado
```text
da um pull na main ai
```

### Artefatos Criados ou Modificados
- `docs/prompts_renato.md` — Registro do Prompt #18.

### Validação Executada
- [x] `git fetch origin` e sincronização com `origin/main`.

---

## Prompt #19 — Commit e Push da Reestruturação dos Relatórios PDF e E-mail na `main`

- **Data / Hora:** 2026-12-12 13:29
- **Responsável (Equipe Agitatron):** Renato
- **Modelo / Agente Utilizado:** Antigravity
- **Objetivo:** Commitar na branch `main` e enviar para `origin/main` a reestruturação e diferenciação dos 3 formatos de relatórios PDF e templates de e-mail integrados com o módulo de Metas & Monitoramento.

### Prompt Utilizado
```text
pode commitar as minhas alteracoes na main
```

### Artefatos Criados ou Modificados
- `docs/prompts_renato.md` — Registro do Prompt #19.
- `docs/prompts.md` — Consolidação do prompt no registro geral da equipe.
- Commit e push realizados na branch `main`.

### Validação Executada
- [x] `npm run typecheck` aprovado sem erros.
- [x] `npm test` (5/5) aprovado.
- [x] Commit e push para `origin/main` sem expor `.env.local`.

---

## Prompt #20 — Painel de Revisão, Edição Manual e Aceitar/Cancelar Tarefas Geradas pela IA no Kanban

- **Data / Hora:** 2026-12-12 14:26
- **Responsável (Equipe Agitatron):** Renato
- **Modelo / Agente Utilizado:** Antigravity
- **Objetivo:** Alterar o fluxo de registro de tarefas em linguagem natural com IA no Kanban para que a IA não envie diretamente ao quadro: exibir abaixo da caixa de entrada um painel com a(s) tarefa(s) sugerida(s), controles completos de edição manual (título, descrição, eixo, prioridade, responsável com alerta de carga, coluna, horas, prazo e beneficiários) e botões claros de **Aceitar e Enviar para o Kanban** e **Cancelar**, seguindo o design system do CuidaSimples.

### Prompt Utilizado
```text
A gente tem o registro de inteligência artificial para ele poder delegar tarefas no Kanban. Dá uma olhada no nosso projeto, vê como está estruturado, e agora eu preciso que você crie a seguinte parte para mim. Quando um usuário escreve uma tarefa em linguagem natural para a inteligência artificial delegar para alguma pessoa, ele mostra as informações e já confirma direto. O que eu preciso que você faça é que, quando o usuário digite uma tarefa, você crie embaixo da tabela uma informação da tarefa que vai ser criada e formas de como modificar essa tarefa que foi gerada pela inteligência artificial no dedo, humano mesmo, e também coloque um botão para aceitar ou cancelar o envio da tarefa para o quadro Kanban, seguindo o estilo do site.
```

### Artefatos Criados ou Modificados
- `src/components/AITaskReviewPanel.tsx` *(novo)* — Painel de revisão humana com pré-visualização do relato sanitizado (LGPD/ECA), edição manual de todos os campos da tarefa (título, descrição, eixo, responsável com carga semanal e aviso de sobrecarga, coluna, prioridade, horas, prazo e beneficiários), controle de atualização de tarefa existente, remoção/adição manual e botões **Aceitar e Enviar para o Kanban** e **Cancelar**.
- `src/components/KanbanBoard.tsx` — Integração do `AITaskReviewPanel` logo abaixo do formulário de entrada com IA (botão atualizado para `Analisar com IA`).
- `src/components/CuidaSimplesApp.tsx` — Separação em dois passos (`pendingAIProposal` → `handleConfirmAIProposal` / `handleCancelAIProposal`) garantindo que a IA nunca altere o Kanban sem aprovação humana.
- `docs/prompts_renato.md` — Registro do Prompt #20.

### Validação Executada
- [x] `npm run typecheck` aprovado sem erros.
- [x] `npm test` (5/5) aprovado.
- [x] `npm run build` aprovado sem erros.
- [x] Conformidade 100% dados sintéticos e trava LGPD/ECA verificada inclusive sobre edições manuais.

---

## Prompt #21 — Commit e Push do Painel de Revisão Humana de Tarefas da IA na `main`

- **Data / Hora:** 2026-12-12 14:31
- **Responsável (Equipe Agitatron):** Renato
- **Modelo / Agente Utilizado:** Antigravity
- **Objetivo:** Commitar na branch `main` e enviar para `origin/main` o novo painel `AITaskReviewPanel.tsx` e o fluxo de revisão, edição manual e aceitar/cancelar tarefas geradas pela IA no Kanban.

### Prompt Utilizado
```text
faz push pra main logo ai
```

### Artefatos Criados ou Modificados
- `docs/prompts_renato.md` — Registro do Prompt #21.
- Commit e push para `origin/main`.

### Validação Executada
- [x] `git fetch origin`, commit e `git push origin main` sem expor `.env.local`.
