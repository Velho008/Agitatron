# Registro Individual de Engenharia de Prompts — Velho (Equipe Agitatron | CuidaSimples)

> **Conformidade com o Edital Nº 01/2026 (Hackathon PMI-DF — Impacto Social: IA & Gestão de Projetos):**
> Todo código-fonte, documentação, dados sintéticos e configurações deste repositório foram gerados **100% por Inteligência Artificial**. Este arquivo mantém o histórico cronológico, transparente e auditável de **todos os prompts utilizados e suas respectivas respostas da IA** pelo integrante **Velho** da equipe **Agitatron**.

---

## Prompt #01 — Registro Instantâneo de Prompts + Desfazer Rebalanceamento com Resumo Simplificado na Aba Equipe & Carga

- **Data / Hora:** 2026-12-12 11:35
- **Responsável (Equipe Agitatron):** Velho
- **Modelo / Agente Utilizado:** Antigravity
- **Objetivo:** Registrar automaticamente todos os prompts enviados em `docs/prompts_velho.md` e implementar na aba **Equipe & Carga** um botão para **desfazer o rebalanceamento automático** junto com um **resumo simplificado do que foi alterado**, permitindo ao gestor visualizar as mudanças e decidir manter ou desfazer.

### Prompt Utilizado
```text
tudo que eu enviar de prompt deve ser colocado instantaneamente em prompts_velho.md, pois os prompts devem ser salvos.
implemente a seguinte funcionalidade:  na aba equipe&carga existe a possibilidade de rebalancear carga automaticamente, quero um botão que desfaça o rebalanceamento, alem de mostrar de maneira simplificada o que foi alterado, para que o gesto possa ver o que mudou e decidir manter ou não
```

### Resposta da IA (Resumo)
- Registrou imediatamente o prompt em `docs/prompts_velho.md` e estabeleceu a rotina de gravação instantânea de todos os prompts futuros neste arquivo.
- Criou os tipos `RebalanceTaskChange`, `RebalanceVolunteerImpact` e `RebalanceSummary` em `src/types/cuidasimples.ts`.
- Atualizou `handleAutoRebalanceAll` em `src/components/CuidaSimplesApp.tsx` para salvar o estado anterior das tarefas e horas poupadas, calcular as tarefas transferidas (quem saiu → quem recebeu) e o impacto antes/depois na carga de cada voluntário afetado, além de criar `handleUndoRebalance` e `handleKeepRebalance`.
- Adicionou na aba **Equipe & Carga** (`src/components/VolunteerLoadBar.tsx`):
  - Um botão **Desfazer Rebalanceamento** no topo da aba e dentro do painel de revisão.
  - Um cartão de **Resumo Simplificado do Rebalanceamento** mostrando claramente quais tarefas mudaram de responsável, o antes → depois de horas/tarefas/status dos voluntários afetados e os botões **Manter Alterações** e **Desfazer Rebalanceamento**.
  - Destaque visual (`Transferida no rebalanceamento`) nas tarefas movidas enquanto a revisão estiver aberta.

### Artefatos Criados ou Modificados
- `docs/prompts_velho.md` — Criação e registro instantâneo do Prompt #01.
- `docs/prompts.md` — Registro do Prompt #08 (auditoria consolidada PMI-DF).
- `src/types/cuidasimples.ts` — Novos tipos `RebalanceTaskChange`, `RebalanceVolunteerImpact` e `RebalanceSummary`.
- `src/components/CuidaSimplesApp.tsx` — Snapshot pré-rebalanceamento, cálculo do resumo de mudanças e ações `handleUndoRebalance` e `handleKeepRebalance`.
- `src/components/VolunteerLoadBar.tsx` — Painel de resumo simplificado do rebalanceamento, destaque visual das tarefas transferidas e botões **Desfazer Rebalanceamento** e **Manter Alterações**.

### Validação Executada
- [x] `npm run typecheck` aprovado sem erros (`tsc --noEmit`).
- [x] `npm run build` aprovado sem erros (build de produção Next.js).
- [x] Conformidade 100% dados sintéticos e trava LGPD/ECA preservada.


---

## Prompt #02 — Diagnóstico e Correção do Site Local Após Build

- **Data / Hora:** 2026-12-12 11:39
- **Responsável (Equipe Agitatron):** Velho
- **Modelo / Agente Utilizado:** Antigravity
- **Objetivo:** Investigar e corrigir o motivo pelo qual o site local parou de funcionar após a execução do `npm run build`.

### Prompt Utilizado
```text
algo parece ter quebrado a build, abri o site e não funciona mais
```

### Resposta da IA (Resumo)
- Identificou que o servidor `next dev` anterior (PID `21528` na porta `3000`) ainda estava rodando quando o `npm run build` foi executado. Como ambos compartilham a pasta `.next/`, o build sobrescreveu os arquivos de desenvolvimento, fazendo o servidor retornar `404` para os chunks JS/CSS (`layout.css`, `main-app.js`, `page.js`).
- Encerrou o processo `next dev` antigo, limpou a pasta `.next/` e reiniciou o servidor com `npm run dev`.
- Validou que `http://localhost:3000` e todos os assets estáticos (`/_next/static/...`) voltaram a responder com HTTP `200`.

### Artefatos Criados ou Modificados
- `docs/prompts_velho.md` — Registro do Prompt #02 e diagnóstico da correção.
- Nenhum arquivo de código-fonte precisou ser alterado (o problema era apenas conflito de cache `.next/` entre `next dev` em execução e `next build`).

### Validação Executada
- [x] `http://localhost:3000` e todos os chunks `/_next/static/...` retornando HTTP `200`.


---

## Prompt #03 — Organização Final, Commit e Push para a Branch `main`

- **Data / Hora:** 2026-12-12 11:42
- **Responsável (Equipe Agitatron):** Velho
- **Modelo / Agente Utilizado:** Antigravity
- **Objetivo:** Revisar todas as alterações, garantir tudo organizado e validado, realizar o commit e enviar para a branch `main`.

### Prompt Utilizado
```text
alterações perfeitas, ajeita tudo e faz o commit, pode já jogar na main
```

### Resposta da IA (Resumo)
- Revisou `git status` e confirmou apenas os 5 arquivos esperados da entrega (`src/types/cuidasimples.ts`, `src/components/CuidaSimplesApp.tsx`, `src/components/VolunteerLoadBar.tsx`, `docs/prompts.md`, `docs/prompts_velho.md`) na branch `main`.
- Validou tipagem com `npm run typecheck` sem erros.
- Executou `git add`, `git commit` e `git push origin main` para publicar a funcionalidade na branch principal.

### Artefatos Criados ou Modificados
- `docs/prompts_velho.md` — Registro do Prompt #03.

### Validação Executada
- [x] `npm run typecheck` aprovado sem erros.
- [x] Commit e push concluídos na branch `main`.


---

## Prompt #04 — Correção de Dependência Ausente (`pdf-lib`) no Envio de Relatórios por E-mail

- **Data / Hora:** 2026-12-12 12:02
- **Responsável (Equipe Agitatron):** Velho
- **Modelo / Agente Utilizado:** Antigravity
- **Objetivo:** Corrigir o erro `Module not found: Can't resolve 'pdf-lib'` ao testar o envio de relatórios por e-mail (`/api/reports/send`), garantindo que todas as dependências necessárias estejam instaladas.

### Prompt Utilizado
```text
Module not found: Can't resolve 'pdf-lib'
> 1 | import { PDFDocument, PDFFont, PDFPage, StandardFonts, rgb } from 'pdf-lib';
    | ^
  2 | import { sanitizeLGPD } from '@/lib/lgpd';
  3 | import {
  4 |   ReportKind,

https://nextjs.org/docs/messages/module-not-found

Import trace for requested module:
./src/app/api/reports/send/route.ts
fui testar a coisa de mandar email e deu nisso, acho que falta alguma dependencia
```

### Resposta da IA (Resumo)
- Verificou em `package.json` que `pdf-lib` (`^1.17.1`) já estava declarada nas dependências, mas ainda não havia sido instalada localmente em `node_modules` após o pull das alterações da equipe.
- Executou `npm install` (instalando 5 pacotes, incluindo `pdf-lib` e suas subdependências) e validou com `npm run typecheck` sem erros.

### Artefatos Criados ou Modificados
- `docs/prompts_velho.md` — Registro do Prompt #04 e resolução da dependência.
- `node_modules/` — Instalação local de `pdf-lib` via `npm install`.

### Validação Executada
- [x] `npm install` concluído com sucesso (`added 5 packages`).
- [x] `npm run typecheck` aprovado sem erros.


---

## Prompt #05 — Iniciar Servidor Local e Abrir no Navegador

- **Data / Hora:** 2026-12-12 12:11
- **Responsável (Equipe Agitatron):** Velho
- **Modelo / Agente Utilizado:** Antigravity
- **Objetivo:** Iniciar o servidor de desenvolvimento (`npm run dev`) e abrir a aplicação CuidaSimples (`http://localhost:3000`) no navegador.

### Prompt Utilizado
```text
roda o projeto ai e abre no meu navegador
```

### Resposta da IA (Resumo)
- Iniciou o servidor de desenvolvimento Next.js (`npm run dev`) fora da sandbox na porta `3000` (`http://localhost:3000`), pronto em `1488ms`.
- Tentou abrir `http://localhost:3000` automaticamente via agente de navegador (Chrome DevTools), mas o Chrome não estava com o remote debugging habilitado (`DevToolsActivePort` não encontrado).
- Informou ao usuário o endereço pronto (`http://localhost:3000`) e como habilitar o remote debugging caso queira abertura automática pelo agente.

### Artefatos Criados ou Modificados
- `docs/prompts_velho.md` — Registro do Prompt #05.

### Validação Executada
- [x] Servidor `next dev` rodando em `http://localhost:3000`.


---

## Prompt #06 — Criação do Roteiro e Mapa de Pitch de 3 Minutos (`docs/PITCH_3MIN.md` — Estrutura TechVoice)

- **Data / Hora:** 2026-12-12 13:22
- **Responsável (Equipe Agitatron):** Velho
- **Modelo / Agente Utilizado:** Antigravity
- **Objetivo:** Ler a documentação e o código real do MVP **CuidaSimples ("IA Trabalhe Para Nós")** e criar `docs/PITCH_3MIN.md` seguindo o **Kit de Apoio TechVoice**, com Mapa do Pitch (separando Evidência vs. Hipótese), Roteiro Falado de 3 minutos (360–420 palavras), Esboço de 8–10 Slides e Plano B + Checklist Final.

### Prompt Utilizado
```text
Atue como um especialista em Pitch de Hackathon (impacto social + produto digital) e comunicação clara.

Leia os arquivos deste repositório (especialmente a documentação do projeto, `src/data/syntheticData.ts`, `src/lib/aiEngine.ts`, `src/lib/lgpd.ts` e os principais componentes da interface) para garantir 100% de fidelidade ao que realmente foi construído no MVP do **CuidaSimples ("IA Trabalhe Para Nós")**.

Com base no código real e na estrutura do **Kit de Apoio TechVoice**, crie um arquivo `docs/PITCH_3MIN.md` contendo:

### 1. Mapa do Pitch (Estrutura TechVoice)
Preencha de forma objetiva e sem jargão técnico:
- **Nome do Projeto e Subtítulo**
- **Público-alvo**
- **Dor central** (contexto da OSC Programa Quem Ama Cuida — Recife/PE)
- **Abertura (Foque na Dor):** gancho forte de 15–20 segundos.
- **O que é?** (explicação em 1 frase simples)
- **3 Benefícios Destacados:**
  1. **Facilidade** (uso no dia a dia)
  2. **Agilidade** (ganho de tempo)
  3. **Diferencial** (IA Trabalhe Para Nós + proteção LGPD/ECA + cuidado com sobrecarga)
- **Separação explícita entre EVIDÊNCIA e HIPÓTESE:**
  - *Evidências:* fatos do diagnóstico e funcionalidades reais verificadas neste repositório (incluindo arquitetura, LGPD/ECA, custo ~R$ 0 e resiliência offline).
  - *Hipóteses:* impactos projetados que serão validados em campo (ex.: redução estimada de ~70% / ~5h semanais, menor rotatividade de voluntários).
- **CTA (Chamada para Ação):** fechamento memorável convidando a banca a testar/conhecer a solução.

### 2. Roteiro Falado de Exatamente 3 Minutos (360 a 420 palavras)
- Estruturado em **Começo (0:00–0:45)**, **Meio + Demo Guiada (0:45–2:25)** e **Fim + CTA (2:25–3:00)**.
- Inclua marcações curtas de `[PAUSA]`, `[ÊNFASE]` e `[TROCAR SLIDE / MOSTRAR TELA]`.
- Use linguagem acessível, humana e convidativa (ex.: *"Imagine o alívio de..."*, *"Vejam como funciona..."*, *"Ouça este ponto..."*), sem jargões corporativos.
- Inclua o passo a passo da demonstração ao vivo usando os dados reais do cenário inicial (Educadora Ana Clara com 15h/4 tarefas, alerta de 22h, Oficina de Teatro sem responsável, relato de 20s com trava LGPD/ECA e compartilhamento em 1 clique).

### 3. Esboço de 8 a 10 Slides (Pronto para colar em IA de Slides)
Para cada slide, entregue:
- **Título curto** (máx. 6 palavras)
- **Palavras-chave / 3 bullets ultracurtos** (nada de blocos longos de texto)
- **Sugestão visual** (qual print real da tela do app capturar ou qual gráfico/ícone usar, sempre respeitando contraste WCAG AA e rótulos além da cor)
- **Fala resumida (nota do apresentador)**

### 4. Plano B de Apresentação e Checklist Final
- **Plano B:** o que fazer caso a internet ou a API falhe na hora da demo (destacando o motor determinístico offline e o botão "Resetar Demo").
- **3 palavras-chave âncora** para o apresentador lembrar se der branco.
```

### Resposta da IA (Resumo)
- Leu a documentação do projeto (`docs/charter.md`) e o código real do MVP (`src/data/syntheticData.ts`, `src/lib/lgpd.ts`, `src/components/HeaderKpis.tsx`, `src/components/DashboardHome.tsx`, `src/components/VolunteerLoadBar.tsx`) para garantir 100% de fidelidade às 5 abas e funcionalidades implementadas.
- Criou `docs/PITCH_3MIN.md` na estrutura do **Kit de Apoio TechVoice** contendo:
  1. **Mapa do Pitch** com separação explícita entre **Evidências** (funcionalidades reais do código, LGPD/ECA, resiliência offline, custo ~R$ 0) e **Hipóteses** (economia estimada de ~70% / ~5h/sem, redução de desgaste voluntário).
  2. **Roteiro Falado de 3 Minutos** validado com **416 palavras faladas** (dentro da faixa de 360–420 palavras), marcações de palco (`[PAUSA]`, `[ÊNFASE]`, `[TROCAR SLIDE / MOSTRAR TELA]`) e passo a passo da demo ao vivo usando os dados sintéticos reais (Ana Clara 15h/4 tarefas, alerta de 22h, Oficina de Teatro sem responsável, relato de 20s com João Pedro + trava LGPD/ECA e compartilhamento em 1 clique).
  3. **Esboço de 9 Slides** pronto para colar em IA de slides, todos com títulos de até 6 palavras, 3 bullets ultracurtos, sugestões visuais WCAG AA e notas do apresentador.
  4. **Plano B** (motor determinístico offline + `Resetar Demo` + backup em PDF), **3 palavras-chave âncora** (`CUIDAR`, `PROTEGER`, `PRESTAR CONTAS`) e checklist final pré-apresentação.

### Artefatos Criados ou Modificados
- `docs/PITCH_3MIN.md` — Guia completo de Pitch de 3 minutos na estrutura TechVoice.
- `docs/prompts_velho.md` & `docs/prompts.md` — Registro do prompt e dos artefatos gerados.

### Validação Executada
- [x] Contagem automatizada de palavras faladas do roteiro: **416 palavras** (dentro de 360–420).
- [x] Todos os 9 slides validados com títulos <= 6 palavras e diretrizes WCAG AA.
- [x] 100% de fidelidade aos dados sintéticos e funcionalidades reais do repositório.


---

## Prompt #07 — Aprimoramento da Transformação de Linguagem Natural em Tarefas com Gemini API

- **Data / Hora:** 2026-12-12 14:06
- **Responsável (Equipe Agitatron):** Velho
- **Modelo / Agente Utilizado:** Antigravity
- **Objetivo:** Com a chave `GEMINI_API_KEY` configurada no `.env`, focar no aprimoramento da função principal do CuidaSimples: transformar relatos em linguagem comum em tarefas estruturadas (múltiplas tarefas, títulos naturais, eixo, prioridade, prazo, horas, responsável ideal respeitando limite saudável e atualização de tarefas existentes), preservando 100% a trava obrigatória LGPD/ECA e o fallback offline.

### Prompt Utilizado
```text
joguei minha chave de api do gemini no .env, quero fazer a função principal, foque nisso, em aprimorar a transformação da linguagem comum em tasks
```

### Resposta da IA (Resumo)
- Diagnosticou dois gargalos críticos em `src/app/api/ai/route.ts`:
  1. Antes, o modo `parse_log` só usava o Gemini para reescrever `explicacaoIA`, deixando toda a criação de tarefas nas regex locais.
  2. Os modelos antigos (`gemini-2.0-flash` / `gemini-2.5-flash`) retornavam `404` na API atual do Gemini; foi atualizada a cadeia de modelos para `gemini-3.8-flash` → `gemini-3.5-flash-lite` (com fallback automático e timeout de 12s).
- Aprimorou `src/app/api/ai/route.ts` para usar o Gemini na **transformação completa de linguagem comum em tarefas estruturadas**:
  - Pré-sanitização obrigatória `sanitizeLGPD()` **antes** de enviar o relato ao Gemini e pós-sanitização em todos os campos retornados.
  - Envio do contexto real do quadro (tarefas existentes + voluntários com carga horária/tarefas ativas atuais + data atual) para o Gemini separar múltiplas pendências (até 5 tarefas), gerar títulos naturais no infinitivo, inferir eixo, prioridade (`Alta/Média/Baixa`), horas (`1`–`6h`), prazo realista e detectar conclusão/avanço de tarefas existentes.
  - Validação e distribuição segura de responsáveis (`pickSafeVolunteerAndUpdateLoad`) respeitando o teto saudável (`12h/sem` e `3 tarefas ativas`) mesmo quando um único relato cria várias tarefas simultâneas.
- Enriqueciu o feedback visual em `src/components/KanbanBoard.tsx` exibindo o selo da fonte (`Gemini AI` / `OpenAI` / `Motor Offline`) e o resumo detalhado de cada tarefa criada/atualizada.
- Validou ao vivo em `POST http://localhost:3000/api/ai` com um relato real complexo: retornou `fonteIA: "gemini"`, concluiu `"Roda de Capoeira"`, somou `24` atendimentos, separou **3 tarefas individuais acionáveis** com prioridades/prazos/responsáveis corretos e protegeu 100% os dados LGPD/ECA (`Joao Pedro`, `4 anos`, `gripe`).

### Artefatos Criados ou Modificados
- `src/app/api/ai/route.ts` — Pipeline completo Gemini (`gemini-3.8-flash` / `gemini-3.5-flash-lite`) de linguagem natural para tarefas + validação segura de carga + guardrails LGPD/ECA pré e pós-LLM.
- `src/components/KanbanBoard.tsx` — Selo de motor ativo (`Gemini AI` / `Motor Offline`) e listagem clara das tarefas criadas/atualizadas no bloco de feedback da IA.
- `docs/prompts_velho.md` & `docs/prompts.md` — Registro do prompt e validação.

### Validação Executada
- [x] `npm run typecheck` aprovado sem erros.
- [x] `npm run build` aprovado sem erros (`.env` carregado).
- [x] Teste ao vivo em `POST http://localhost:3000/api/ai` confirmou `fonteIA: "gemini"`, extração de 3 tarefas distintas a partir de 1 relato natural e bloqueio total de 3 itens LGPD/ECA.


---

## Prompt #08 — Commit e Push das Alterações (Pitch 3 Minutos + Aprimoramento Gemini) para `main`

- **Data / Hora:** 2026-12-12 14:32
- **Responsável (Equipe Agitatron):** Velho
- **Modelo / Agente Utilizado:** Antigravity
- **Objetivo:** Conferir os arquivos alterados (garantindo que `.env` não seja versionado), realizar o commit e enviar para a branch `main`.

### Prompt Utilizado
```text
faz o commit e joga na main
```

### Resposta da IA (Resumo)
- Verificou `git status` confirmando que `.env` permanece ignorado (sem exposição de chaves) e que `.env.example` contém apenas valores de exemplo.
- Realizou o commit das alterações de aprimoramento da IA Gemini (`src/app/api/ai/route.ts`, `src/components/KanbanBoard.tsx`) e documentação (`docs/spec.md`, `docs/prompts.md`, `docs/prompts_velho.md`).
- Sincronizou com os commits recentes da `origin/main` (`git pull --rebase origin main`), validou `npm run typecheck` e enviou para `origin/main`.

### Artefatos Criados ou Modificados
- `docs/prompts_velho.md` — Registro do Prompt #08.

### Validação Executada
- [x] `.env` não versionado (segurança de credenciais confirmada).
- [x] `npm run typecheck` aprovado sem erros.
- [x] Commit e push concluídos na branch `main`.


---

## Prompt #09 — Diagnóstico e Correção de Fallback para Motor Offline com `GEMINI_API_KEY` no `.env`

- **Data / Hora:** 2026-12-12 14:38
- **Responsável (Equipe Agitatron):** Velho
- **Modelo / Agente Utilizado:** Antigravity
- **Objetivo:** Investigar e corrigir o motivo pelo qual a interface no navegador utilizou o Motor Offline mesmo com a `GEMINI_API_KEY` válida configurada no `.env`.

### Prompt Utilizado
```text
rodei o site aqui e ele usou o motor offline, mesmo tendo a chave do gemini na .env, resolva isso
```

### Resposta da IA (Resumo)
- Diagnosticou a causa exata via benchmark direto na API do Gemini:
  - `gemini-3.8-flash` estava retornando `HTTP 503` (alta demanda temporária) ou excedendo o timeout anterior de 12s, fazendo o endpoint cair no fallback offline.
  - `gemini-3.5-flash-lite` respondeu em **~615ms** com `HTTP 200` estável.
- Atualizou `src/app/api/ai/route.ts` para priorizar **`gemini-3.5-flash-lite`** como modelo primário (com `gemini-3.8-flash` como fallback), aumentar o timeout para `20s`, remover aspas acidentais da chave do `.env`, aceitar JSON retornado como objeto ou array de 1 item e logar diagnósticos no servidor caso haja falha.
- Adicionou o selo **`Gemini AI` / `Motor Offline`** também no cabeçalho do painel de revisão (`src/components/AITaskReviewPanel.tsx`) para feedback imediato antes mesmo da confirmação.
- Reiniciou `npm run dev` (carregando `.env`) e validou ao vivo em `POST http://localhost:3000/api/ai`: respondeu em **1,8s** com `fonteIA: "gemini"`, 2 tarefas distintas criadas e atualização de tarefa existente.

### Artefatos Criados ou Modificados
- `src/app/api/ai/route.ts` — Prioridade para `gemini-3.5-flash-lite`, timeout `20s`, parsing tolerante a array e logs de diagnóstico.
- `src/components/AITaskReviewPanel.tsx` — Selo `Gemini AI` / `Motor Offline` visível no painel de revisão.
- `docs/prompts_velho.md` & `docs/prompts.md` — Registro do prompt e validação.

### Validação Executada
- [x] `npm run typecheck` aprovado sem erros.
- [x] Teste ao vivo em `POST http://localhost:3000/api/ai` respondeu em `1869ms` com `fonteIA: "gemini"`.


---

## Prompt #10 — Commit e Push da Correção do Gemini (`gemini-3.5-flash-lite`) para `main`

- **Data / Hora:** 2026-12-12 14:44
- **Responsável (Equipe Agitatron):** Velho
- **Modelo / Agente Utilizado:** Antigravity
- **Objetivo:** Realizar commit e push da correção de fallback do Gemini e do selo de motor no painel de revisão para a branch `main`.

### Prompt Utilizado
```text
joga na main
```

### Resposta da IA (Resumo)
- Confirmou `git status` sem `.env`, realizou commit das alterações (`src/app/api/ai/route.ts`, `src/components/AITaskReviewPanel.tsx`, `docs/prompts.md`, `docs/prompts_velho.md`) e enviou para `origin/main`.

### Artefatos Criados ou Modificados
- `docs/prompts_velho.md` — Registro do Prompt #10.

### Validação Executada
- [x] `npm run typecheck` aprovado sem erros.
- [x] Commit e push concluídos na branch `main`.
