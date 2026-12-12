# Registro Individual de Engenharia de Prompts — Gustavo Antonio (Equipe Agitatron | CuidaSimples)

> **Conformidade com o Edital Nº 01/2026 (Hackathon PMI-DF — Impacto Social: IA & Gestão de Projetos):**
> Todo código-fonte, documentação, dados sintéticos e configurações deste repositório foram gerados **100% por Inteligência Artificial**. Este arquivo mantém o histórico cronológico, transparente e auditável de **todos os prompts utilizados e suas respectivas respostas da IA** pela equipe **Agitatron**.

---

## Prompt #01 — Arquitetura Completa, Documentação PMI-DF e Geração do MVP Funcional

- **Data / Hora:** 2026-12-12 09:55
- **Responsável (Equipe Agitatron):** Coordenação de Arquitetura & Produto
- **Modelo / Agente Utilizado:** Antigravity (Engenheiro de Software Sênior & Arquiteto de Soluções de IA)
- **Objetivo:** Criar toda a fundação do repositório **CuidaSimples — IA Trabalhe Para Nós** para o **Desafio 03** (OSC parceira **Programa Quem Ama Cuida**, Recife/PE), contemplando governança PMI-DF (`README.md`, `GEMINI.md`, `docs/charter.md`, `docs/spec.md`, `docs/prompts.md`), base 100% sintética, motor híbrido de IA com fallback offline + trava LGPD/ECA e interface mobile-first em Next.js App Router + TypeScript + Tailwind CSS + Lucide Icons.

### Prompt Utilizado
```text
Atue como um Engenheiro de Software Sênior e Arquiteto de Soluções de IA. Estamos participando do Hackathon PMI-DF (Edital Nº 01/2026 — Impacto Social: IA & Gestão de Projetos) pela equipe Agitatron, resolvendo o Desafio 03 (Gestão visual de projetos com alertas inteligentes) para a OSC parceira Programa Quem Ama Cuida (@programaquemamacuida, Recife/PE).

Regras Obrigatórias:
1. 100% Código Gerado por IA registrado em docs/prompts.md.
2. 100% Dados Sintéticos (LGPD/ECA).
3. Entregáveis obrigatórios em docs/: charter.md, spec.md e prompts.md + aplicação funcional fácil de rodar localmente (npm install && npm run dev).

Conceito: "CuidaSimples — IA Trabalhe Para Nós" (Entrada única em 20s -> Dupla saída automática: Gestão Interna Visual com Alertas + Compartilhamento Externo em 1 Clique) atendendo os 3 eixos (~275 beneficiários): Educação Infantil (CECRE 2-5 anos), Cultura e Esporte e Autonomia e Renda.

Entregas solicitadas:
1. Documentação e Governança: README.md, GEMINI.md, docs/charter.md, docs/spec.md (BDD RF01-RF05), docs/prompts.md.
2. Dados Sintéticos e Motor de IA: src/types/cuidasimples.ts, src/data/syntheticData.ts (5 voluntários com 1 sobrecarregado >12h/4 tarefas, 9 tarefas nos 3 eixos incluindo <48h e 1 sem responsável, 275 beneficiários), src/lib/aiEngine.ts + rota /api/ai híbrida (GEMINI_API_KEY/OPENAI_API_KEY opcionais + fallback determinístico offline) + trava LGPD/ECA.
3. Interface ultra-simples mobile-first em src/app/ com cabeçalho, selo LGPD, botão Resetar Demo, 4 KPIs, faixa de Alertas Críticos com Rebalanceamento em 1 Clique, bloco Quick Log 20s com 3 exemplos clicáveis, Kanban por eixo com barra de carga dos voluntários e painel Compartilhar Impacto em 1 Clique (WhatsApp/Instagram + Boletim Executivo + auditoria LGPD).
```

### Resposta da IA (Resumo)
- Estruturou o projeto completo em Next.js App Router + TypeScript estrito + Tailwind CSS + Lucide Icons com execução 100% offline via `localStorage` e base sintética determinística.
- Gerou toda a documentação obrigatória (`README.md`, `GEMINI.md`, `docs/charter.md`, `docs/spec.md` com cenários BDD `RF01`–`RF05` e `docs/prompts.md`).
- Implementou o motor híbrido `/api/ai` (`GEMINI_API_KEY` / `OPENAI_API_KEY` opcionais + fallback determinístico em `src/lib/aiEngine.ts`) e a trava obrigatória pré e pós-IA `sanitizeLGPD()` em `src/lib/lgpd.ts`.
- Construiu a interface mobile-first com 4 KPIs, faixa de alertas críticos com rebalanceamento em 1 clique, entrada única de 20s com 3 exemplos clicáveis, barra de carga dos voluntários, quadro Kanban por eixo e modal de compartilhamento duplo (WhatsApp/Instagram + Boletim Executivo) com auditoria LGPD.

### Artefatos Gerados
- **Configuração:** `package.json`, `tsconfig.json`, `next.config.ts`, `tailwind.config.ts`, `postcss.config.mjs`, `.gitignore`, `.env.example`.
- **Documentação & Governança:** `README.md`, `GEMINI.md`, `docs/charter.md`, `docs/spec.md`, `docs/prompts.md`.
- **Domínio, Dados Sintéticos e IA:** `src/types/cuidasimples.ts`, `src/data/syntheticData.ts`, `src/lib/lgpd.ts`, `src/lib/aiEngine.ts`, `src/app/api/ai/route.ts`.
- **Interface Web (Next.js App Router):** `src/app/layout.tsx`, `src/app/globals.css`, `src/app/page.tsx`, `src/components/CuidaSimplesApp.tsx`, `src/components/HeaderKpis.tsx`, `src/components/CriticalAlertsBanner.tsx`, `src/components/QuickLogCard.tsx`, `src/components/VolunteerLoadBar.tsx`, `src/components/KanbanBoard.tsx`, `src/components/ShareImpactModal.tsx`.

### Validação Executada
- `npm install` (instalação limpa de todas as dependências).
- `npm run typecheck` (`tsc --noEmit` sem erros).
- `npm run build` (build de produção Next.js aprovado sem erros).
- Teste funcional do motor de IA e LGPD validou os 3 alertas iniciais, rebalanceamento em 1 clique (`Educadora Ana Clara` de `15h/4 tarefas` para `11h/3 tarefas`) e anonimização de nome, idade e condição de saúde.

---

## Prompt #02 — Resumo Executivo da Especificação Funcional (`docs/spec.md`)

- **Data / Hora:** 2026-12-12 10:09
- **Responsável (Equipe Agitatron):** Equipe Agitatron
- **Modelo / Agente Utilizado:** Antigravity
- **Objetivo:** Obter uma síntese rápida e estruturada do conteúdo de `docs/spec.md` para alinhamento da equipe e preparação de pitch.

### Prompt Utilizado
```text
me de um resumo so spec.md@[/Users/gustavoantonio/Documents/Agitatron/docs/spec.md]
```

### Resposta da IA (Resumo)
- Apresentou o resumo estruturado dos 4 pilares de `docs/spec.md`:
  1. **Visão Arquitetural:** Next.js App Router + TypeScript + `localStorage` (`cuidasimples_state_v1`) + motor híbrido `/api/ai` com fallback offline e `sanitizeLGPD()`.
  2. **Modelo de Dados e Parâmetros:** 1 coordenação + 5 voluntários, teto saudável de `12h/semana` e `3 tarefas ativas`, SLA `< 48h`, `275` beneficiários ativos, economia de `~5h/semana (~70%)` e cenário inicial proposital com 3 alertas ativos.
  3. **Requisitos Funcionais (BDD):** `RF01` (Kanban por eixo), `RF02` (Entrada Única 20s), `RF03` (Alertas Críticos + Rebalanceamento em 1 Clique), `RF04` (Compartilhamento Duplo em 1 Clique) e `RF05` (Trava LGPD/ECA).
  4. **RNFs e Contrato `/api/ai`:** acessibilidade WCAG AA, execução local zero-fricção e pipeline pré-sanitização -> LLM opcional/fallback -> pós-sanitização.

### Artefatos Criados ou Modificados
- Nenhum arquivo de código alterado nesta iteração (consulta e síntese documental).

### Validação Executada
- Leitura integral e verificação direta das 159 linhas de `docs/spec.md`.

---

## Prompt #03 — Execução Local da Aplicação (`npm run dev`)

- **Data / Hora:** 2026-12-12 10:15
- **Responsável (Equipe Agitatron):** Equipe Agitatron
- **Modelo / Agente Utilizado:** Antigravity
- **Objetivo:** Iniciar o servidor de desenvolvimento local do CuidaSimples para validação visual e testes interativos da equipe.

### Prompt Utilizado
```text
rode o projeto para mim
```

### Resposta da IA (Resumo)
- Executou `npm run dev` em segundo plano e confirmou que a aplicação Next.js iniciou com sucesso e ficou disponível nos endereços `http://localhost:3000` (local) e `http://192.168.0.201:3000` (rede local).

### Artefatos Criados ou Modificados
- Nenhum arquivo alterado (execução do servidor local de desenvolvimento).

### Validação Executada
- Servidor Next.js `15.5.29` inicializado (`Ready in 1224ms`) respondendo na porta `3000`.

---

## Prompt #04 — Alinhamento Estratégico do Charter (Mentoria: Pilares, Personas e Percepção de Valor)

- **Data / Hora:** 2026-12-12 10:31
- **Responsável (Equipe Agitatron):** Mentoria (Jody e Ana) / Coordenação de Produto
- **Modelo / Agente Utilizado:** Antigravity
- **Objetivo:** Incorporar ao `docs/charter.md` as respostas aos questionamentos da mentoria sobre valor entregue à OSC, personas afetadas vs. beneficiário final, os 3 Pilares e Objetivos Estratégicos do Projeto e a Diretriz Transversal de Percepção Clara do Valor Entregue (Outputs -> Outcomes).

### Prompt Utilizado
```text
anotacoes:
jody fala: valor a ser entregue a organização, oq ta sendo entregue? qual o beneficio a organização

Ana fala: quem é principal afetado por esse objetivo: qual a persona, sao os voluntarios?

Ana fala:se eu melhorar o projeto quem sera beneficiado no final.

Pilares e Objetivos Estratégicos do Projeto
Governança e Previsibilidade de Entregas (Capacidade de Gestão)

Objetivo: Estruturar o fluxo de trabalho da OSC com marcos claros, responsáveis definidos e alertas preventivos de prazo.

Impacto Esperado: Garantir que a organização cumpra seu cronograma operacional e de projetos sem gargalos de última hora ou perda de oportunidades.

Equilíbrio Operacional e Retenção de Talentos (Redução de Sobrecarga)
Objetivo: Otimizar a alocação e a distribuição de horas entre a equipe fixa e os voluntários, dando visibilidade real da capacidade disponível de cada pessoa.

Impacto Esperado: Evitar o esgotamento (burnout) das lideranças e voluntários-chave, distribuindo tarefas de forma justa e sustentável.

Transparência e Prestação de Contas 

Automatizada (Visibilidade Externa e Engajamento)
Objetivo: Gerar e distribuir relatórios periódicos (semanais e mensais) com indicadores de progresso e resultados para voluntários, parceiros e patrocinadores.

Impacto Esperado: Fortalecer a confiança institucional, manter os voluntários engajados e ampliar o potencial de captação e renovação de patrocínios.

Diretriz Transversal: Percepção Clara do Valor Entregue

Para que a banca e a organização social enxerguem o impacto real da solução desde o primeiro contato, cada funcionalidade deve traduzir tarefas operacionais em resultados tangíveis (Outcomes), e não apenas em listas de atividades concluídas (Outputs):

Para a Gestão da OSC: Em vez de apenas "tarefas marcadas como feitas", mostrar o percentual de metas cumpridas no prazo e o tempo economizado na coordenação.

Para os Voluntários: Evidenciar o equilíbrio da carga horária e o impacto direto das horas dedicadas na ponta (ex.: número de beneficiários atendidos ou oficinas viabilizadas).

Para Patrocinadores e Parceiros: Entregar relatórios executivos que conectam diretamente o recurso investido à transformação social gerada, facilitando a prestação de contas e justificando novos aportes.
```

### Resposta da IA (Resumo)
- Atualizou `docs/charter.md` adicionando:
  - **Valor Entregue, Personas Afetadas e Beneficiário Final:** diferenciando usuários operacionais (Coordenação e Voluntários/Educadores), beneficiários institucionais (Patrocinadores, Doadores e Parceiros) e beneficiários finais (~275 crianças, adolescentes e famílias de Recife/PE).
  - **Seção 2.1 — Pilares e Objetivos Estratégicos do Projeto:** Governança e Previsibilidade de Entregas, Equilíbrio Operacional e Retenção de Talentos, e Transparência e Prestação de Contas Automatizada.
  - **Diretriz Transversal — Percepção Clara do Valor Entregue:** tradução explícita de Outputs em Outcomes para Gestão da OSC, Voluntários e Patrocinadores/Parceiros.
- Registrou a alteração no histórico de auditoria em `docs/prompts.md`.

### Artefatos Criados ou Modificados
- `docs/charter.md` — Adicionadas as subseções *Valor Entregue, Personas Afetadas e Beneficiário Final*, *2.1 Pilares e Objetivos Estratégicos do Projeto* e *Diretriz Transversal: Percepção Clara do Valor Entregue*.
- `docs/prompts.md` — Registro da iteração.

### Validação Executada
- Revisão estrutural de `docs/charter.md` e `docs/prompts.md` (alteração exclusivamente documental, sem impacto em código TypeScript).

---

## Prompt #05 — Consolidação Completa de Todos os Prompts e Respostas em `docs/prompts.md`

- **Data / Hora:** 2026-12-12 10:32
- **Responsável (Equipe Agitatron):** Equipe Agitatron
- **Modelo / Agente Utilizado:** Antigravity
- **Objetivo:** Garantir que **todos** os prompts enviados e suas respectivas respostas estejam documentados em ordem cronológica em `docs/prompts.md` para auditoria integral da banca do Hackathon PMI-DF.

### Prompt Utilizado
```text
olha, adicione TODOS os PROMPTS E RESPOSTAS no prompts.md
```

### Resposta da IA (Resumo)
- Consolidou todos os prompts da sessão (`#01` a `#05`) em `docs/prompts.md` em ordem cronológica, incluindo o prompt exato utilizado, o resumo da resposta entregue pela IA, os artefatos afetados e a validação executada em cada etapa, além de atualizar o template padrão com o campo `### Resposta da IA (Resumo)`.

### Artefatos Criados ou Modificados
- `docs/prompts.md` — Inclusão dos Prompts `#02` e `#03` (que eram consultas/execuções), acréscimo de `### Resposta da IA (Resumo)` em todas as entradas (`#01` a `#05`) e atualização do template padrão.

### Validação Executada
- Conferência cronológica e estrutural completa de `docs/prompts.md` frente ao histórico real da sessão.

---

## Prompt #06 — Refatoração IHC (4 Abas por Gargalo, Rascunhos com Aprovação e Divisão WhatsApp/Instagram)

- **Data / Hora:** 2026-12-12 10:54
- **Responsável (Equipe Agitatron):** Equipe Agitatron (Design IHC & Produto)
- **Modelo / Agente Utilizado:** Antigravity
- **Objetivo:** Aplicar a Skill de Design IHC (Divulgação Progressiva, Lei de Hick, Lei de Fitts e minimalismo editorial) separando os 4 gargalos em 4 abas dedicadas (`Registrar Hoje`, `Oficinas & Turmas`, `Equipe & Alertas`, `Compartilhar`), impedindo que a IA altere o Kanban sem aprovação dos gestores (fluxo de rascunhos com *Aprovar* / *Descartar*) e dividindo claramente a integração/cópia de **WhatsApp** e **Instagram** na aba `Compartilhar`.

### Prompt Utilizado
```text
podemos colocar essa parte de integracao no whatsapp e instagram de uma forma mais bem dividida. A ideia tambem é fazer uma pagina separada para cada gargalo. Nao acho que ela deve mexer em kanban, so dar rascunhos para a aprovação dos gestores. Além disso, FAÇA:

Skill de Design IHC — CuidaSimples (Zero Fricção & Divulgação Progressiva):
- Cabeçalho enxuto (máx 64px) com logo/nome, 4 abas centrais (Registrar Hoje, Oficinas & Turmas, Equipe & Alertas, Compartilhar) e botão discreto Resetar Demo.
- Aba 1 (Registrar Hoje): apenas título acolhedor, campo de texto, 3 exemplos compactos, botão Registrar com IA e feedback/rascunhos pós-envio com proteção LGPD discreta.
- Aba 2 (Oficinas & Turmas): filtro por eixo e Kanban compacto (sem descrições longas de 3 linhas, 1 único botão de avançar/concluir).
- Aba 3 (Equipe & Alertas): banner de Alertas Críticos somente se ativos + grid 2-3 colunas dos 5 voluntários sem truncate nos nomes.
- Aba 4 (Compartilhar): 3 métricas compactas no topo + 2 colunas abertas (Divulgação Comunitária com WhatsApp e Instagram bem divididos + Boletim para Doadores e Parceiros) + selo LGPD discreto.
- Paleta limpa (#F8FAFC, #FFFFFF, #0F172A, #1E3A8A, #EA580C, #059669), zero jargão técnico, botões >= 44px e rodapé minimalista de 1 linha.
- Manter intactos src/lib/aiEngine.ts e src/data/syntheticData.ts, registrar em docs/prompts.md e validar o build.
```

### Resposta da IA (Resumo)
- Refatorou toda a camada visual para a arquitetura de **4 abas (1 gargalo = 1 tela)** com cabeçalho enxuto de `64px` e rodapé minimalista de 1 linha.
- Alterou o fluxo de `Registrar Hoje` para que a IA nunca modifique o Kanban automaticamente: cada relato gera **rascunhos pendentes** (`PendingKanbanDraft`) para revisão e clique explícito de **Aprovar** ou **Descartar** pela gestão.
- Enxugou os cards do Kanban (`Oficinas & Turmas`) removendo descrições longas e mantendo 1 único botão de ação por card.
- Reorganizou `Equipe & Alertas` com banner condicional de alertas e grid de 2–3 colunas com nomes completos sem `truncate`.
- Eliminou o modal em `Compartilhar`, exibindo as 3 métricas no topo, divisão explícita por abas **WhatsApp** e **Instagram** (`Copiar para WhatsApp` / `Copiar para Instagram`) na coluna esquerda e **Boletim para Doadores e Parceiros** na coluna direita.
- Manteve `src/lib/aiEngine.ts` e `src/data/syntheticData.ts` 100% intactos.

### Artefatos Criados ou Modificados
- `src/components/HeaderKpis.tsx` — Refatorado para cabeçalho enxuto (`64px`) com as 4 abas centrais e badges apenas onde há pendências.
- `src/components/QuickLogCard.tsx` — Aba 1 (`Registrar Hoje`) limpa + fluxo de rascunhos pendentes para aprovação da gestão.
- `src/components/KanbanBoard.tsx` — Aba 2 (`Oficinas & Turmas`) com cartões compactos e 1 único botão por card.
- `src/components/CriticalAlertsBanner.tsx` & `src/components/VolunteerLoadBar.tsx` — Aba 3 (`Equipe & Alertas`) com alertas condicionais e grid de 2–3 colunas sem `truncate`.
- `src/components/ShareImpactModal.tsx` — Refatorado para visão aberta da Aba 4 (`Compartilhar`) com 3 KPIs e separação clara entre **WhatsApp**, **Instagram** e **Boletim Executivo**.
- `src/components/CuidaSimplesApp.tsx` — Orquestrador atualizado com navegação nas 4 abas, persistência de rascunhos pendentes e rodapé minimalista de 1 linha.
- `docs/prompts.md` — Registro do Prompt #06.

### Validação Executada
- `npm run typecheck` aprovado sem erros.
- `npm run build` aprovado sem erros.

---

## Prompt #07 — Evolução Manual + IA (Painel Geral, CRUD com Prioridades, Equipe Manual, Relatórios Editáveis e Auditoria QA Persona Dona Helena)

- **Data / Hora:** 2026-12-12 11:21
- **Responsável (Equipe Agitatron):** Gustavo Antonio (Produto, IHC & QA)
- **Modelo / Agente Utilizado:** Antigravity (Engenheiro de Software Sênior, Especialista em IHC & QA)
- **Objetivo:** Evoluir o **CuidaSimples** para dar controle total à gestora (**Manual + IA + Dados Sintéticos**) com `Painel Geral` inicial, níveis de prioridade (`Alta`, `Média`, `Baixa`) e CRUD completo no Kanban, gestão manual de voluntários, edição livre nos relatórios de `Compartilhar & Relatórios`, auditoria prática na persona da **Dona Helena** (desktop `1440px` e mobile `390px`) e atualização da governança (`docs/spec.md`, `docs/prompts.md` e `docs/prompts_gustavo.md`).

### Prompt Utilizado
```text
Atue como Engenheiro de Software Sênior, Especialista em Interação Humano-Computador (IHC) e QA. Vamos evoluir o CuidaSimples (Programa Quem Ama Cuida — Equipe Agitatron, Hackathon PMI-DF Edital Nº 01/2026) para que a gestora da instituição tenha controle total (Manual + IA + Dados Sintéticos), começando por um Painel Geral simples e visual, com níveis de prioridade no Kanban e auditoria prática de usabilidade.

PARTE 1 — IMPLEMENTAÇÃO FUNCIONAL:
1. Tela Inicial: Painel Geral (Atenção Imediata com Redistribuir com IA + Ajuste Manual; 4 Cards de Impacto; Progresso por Eixo; Ações Rápidas).
2. Aba Oficinas & Kanban: CRUD Manual Completo (+ Nova Tarefa, Editar, Excluir com confirmação), Níveis de Prioridade (Alta, Média, Baixa) com ordenação Alta no topo, proteção de prioridade Alta na redistribuição da IA, filtros por Eixo e Prioridade e Entrada Rápida com IA opcional na mesma tela.
3. Aba Equipe & Carga: Grid 2-3 colunas sem truncar nomes, lista de tarefas por voluntário com reatribuição manual, + Adicionar Voluntário e botão Rebalancear Carga Automaticamente.
4. Aba Compartilhar & Relatórios: Campos textarea editáveis para Divulgação Comunitária (WhatsApp & Instagram) e Boletim Executivo, com Regenerar com IA e selo LGPD/ECA.

PARTE 2 — TESTE PRÁTICO NA PELE DA GESTORA (Dona Helena, 1440px e 390px) e correção imediata de todos os gargalos encontrados.

PARTE 3 — GOVERNANÇA DO EDITAL:
1. Atualizar docs/spec.md com BDD (Given/When/Then) dos novos requisitos.
2. Registrar este prompt e o Relatório de Gargalos da Persona Dona Helena em docs/prompts.md e todos os prompts em docs/prompts_gustavo.md.
3. Rodar npm run build sem erros.
```

### Resposta da IA (Resumo)
- Implementou `prioridade: 'Alta' | 'Média' | 'Baixa'` em `Task` e `NewTaskProposal`, ordenação automática com `Alta` no topo de cada coluna e proteção de tarefas `Alta` na redistribuição de sobrecarga da IA.
- Criou a tela inicial `Painel Geral` (`DashboardHome.tsx`) com os 4 blocos completos e abas `Painel Geral`, `Oficinas & Kanban`, `Equipe & Carga` e `Compartilhar & Relatórios`.
- Adicionou modais de CRUD manual (`TaskFormModal.tsx` e `AddVolunteerModal.tsx`), exclusão com confirmação inline, reatribuição manual por voluntário e `<textarea>` totalmente editáveis em `Compartilhar & Relatórios`.
- Executou auditoria prática na persona de **Dona Helena** (`1440px` e `390px`) + testes ponta a ponta no servidor local (`http://localhost:3000` e `POST /api/ai`), encontrando e corrigindo imediatamente 5 gargalos reais de usabilidade e estado.

### Relatório de Gargalos Encontrados e Corrigidos pela Persona da Gestora (Dona Helena)
1. **Beneficiários registrados via IA não somavam no total principal:** ao registrar 24 crianças na Roda de Capoeira, o KPI mostrava `+24 registrados`, mas o total geral e o boletim continuavam em `275`. **Correção:** `totalBeneficiaries` passou a somar `atendimentosRegistradosHoje`, atualizando instantaneamente o Dashboard e os relatórios para `299` (validado em teste E2E).
2. **Perda de contexto ao criar tarefa manual pelo `Painel Geral`:** salvar uma nova tarefa pelo botão do Painel Geral fechava o modal sem mostrar o cartão criado. **Correção:** ao salvar uma nova tarefa manual, a interface direciona automaticamente para `Oficinas & Kanban`, evidenciando a tarefa recém-criada no topo da coluna.
3. **Edições manuais no Boletim eram sobrescritas ao trocar de aba:** editar uma frase em `Compartilhar & Relatórios`, visitar outra aba e voltar regenerava o texto e apagava o ajuste da gestora. **Correção:** implementado estado `hasManualEdit` com selo `Editado manualmente`, preservando as edições humanas até clique explícito em `Regenerar com IA` ou `Resetar Demo`.
4. **Responsividade mobile (`390px`) e alvos de toque (`44px`):** no celular, a 4ª aba ficava parcialmente oculta em scroll horizontal e os ícones de Editar/Excluir tinham `36px`. **Correção:** barra de navegação ajustada para grade `2x2` no mobile (todas as 4 abas visíveis sem scroll horizontal) e botões Editar/Excluir elevados para `44px × 44px` (Lei de Fitts).
5. **Concordância de gênero no alerta de sobrecarga:** o título `"está sobrecarregada"` ficaria incorreto ao atribuir carga excessiva a voluntários homens (ex.: `Prof. Marcos Vinícius`). **Correção:** ajustado para o padrão neutro e direto `"Sobrecarga: [Nome]"`.

### Artefatos Criados ou Modificados
- `src/types/cuidasimples.ts`, `src/data/syntheticData.ts`, `src/lib/aiEngine.ts` — Prioridades `Alta/Média/Baixa`, ordenação automática e proteção de `Alta` no rebalanceamento.
- `src/components/DashboardHome.tsx`, `src/components/TaskFormModal.tsx`, `src/components/AddVolunteerModal.tsx` — Novos componentes do Painel Geral e CRUD manual.
- `src/components/HeaderKpis.tsx`, `src/components/KanbanBoard.tsx`, `src/components/VolunteerLoadBar.tsx`, `src/components/ShareImpactModal.tsx`, `src/components/CuidaSimplesApp.tsx` — Refatoração completa Manual + IA + correções da auditoria QA.
- `docs/spec.md`, `docs/prompts.md`, `docs/prompts_gustavo.md` — Novos requisitos BDD (`RF06`–`RF09`), relatório da Persona Dona Helena e consolidação de prompts.

### Validação Executada
- Teste E2E ao vivo em `http://localhost:3000` (`POST /api/ai` modos `parse_log` e `generate_share`): confirmado zero vazamento do nome `"João Pedro"`, criação automática de `"Comprar lanches urgentes para amanhã"` com prioridade `Alta`, proteção das tarefas `Alta` de Ana Clara na redistribuição e atualização de beneficiários para `299`.
- `npm run typecheck` e `npm run build` aprovados sem erros.

---

## Prompt #08 (Geral #10) — Pull Remoto, Configuração de E-mail, Cards Vencidos Animados em Vermelho e Alertas Críticos no Kanban

- **Data / Hora:** 2026-12-12 12:14
- **Responsável (Equipe Agitatron):** Gustavo Antonio
- **Modelo / Agente Utilizado:** Antigravity
- **Objetivo:** Sincronizar com `origin/main` (`git pull`), adicionar configuração completa de e-mail e `mailto:` em `Compartilhar & Relatórios`, destacar em vermelho chamativo animado os cards vencidos não concluídos no Kanban e exibir o card de `Alertas Críticos` na aba `Oficinas & Kanban`.

### Prompt Utilizado
```text
de um pull e configure o email na parte de compartilhar relatorios. se um card venceu ja e nao esta concluido (a fazer ou em andamento) , coloque no kanban em vermelho chamativo com animações. alem disso coloque o card de Alertas Críticos na pagina do kanbam tambem.
```

### Resposta da IA (Resumo)
- Executou `git pull` + `npm install` (`pdf-lib`).
- Adicionou **Configurar E-mail** (remetente, reply-to, assunto, chave/from Resend opcionais) + **Abrir no Meu E-mail (`mailto:`)** em `SendReportEmailPanel.tsx` e `GET/POST /api/reports/send`.
- Aplicou destaque vermelho chamativo com animação (`animate-overdue-card`, `animate-ping`, `animate-pulse` e faixa `PRAZO VENCIDO`) para cards com prazo vencido em `A Fazer` ou `Em Andamento`.
- Adicionou `CriticalAlertsBanner` na aba `Oficinas & Kanban`.

### Artefatos Criados ou Modificados
- `src/types/cuidasimples.ts`, `src/app/api/reports/send/route.ts`, `src/components/SendReportEmailPanel.tsx`
- `src/app/globals.css`, `src/components/KanbanBoard.tsx`, `src/components/TaskFormModal.tsx`, `src/data/syntheticData.ts`, `src/components/CuidaSimplesApp.tsx`
- `docs/prompts.md` & `docs/prompts_gustavo.md`

### Validação Executada
- [x] `npm run typecheck` aprovado sem erros.
- [x] `npm run build` aprovado sem erros.

---

## Prompt #09 (Geral #11) — Pop-up de Aviso de Sobrecarga ao Atribuir Responsável

- **Data / Hora:** 2026-12-12 12:38
- **Responsável (Equipe Agitatron):** Gustavo Antonio
- **Modelo / Agente Utilizado:** Antigravity
- **Objetivo:** Exibir pop-up de aviso preventivo ao tentar atribuir uma nova tarefa (ou reatribuir existente) a um voluntário já sobrecarregado ou quase sobrecarregado.

### Prompt Utilizado
```text
coloque outra funcao de quando for adicionar um responsavel para uma nova tarefa e esse responsavel ja estiver sobrecarregado ou quase sobrecarregado, de um pop up de aviso sobre isso.
```

### Resposta da IA (Resumo)
- Criou `checkVolunteerAssignmentRisk()` em `src/lib/aiEngine.ts` e o pop-up `OverloadWarningModal.tsx` com comparativo antes/depois e sugestão saudável em 1 clique.
- Atualizou `TaskFormModal.tsx` e `CuidaSimplesApp.tsx` para interceptar atribuições de risco tanto no modal quanto nos seletores diretos do Kanban e da Equipe.

### Artefatos Criados ou Modificados
- `src/lib/aiEngine.ts`, `src/components/OverloadWarningModal.tsx`, `src/components/TaskFormModal.tsx`, `src/components/CuidaSimplesApp.tsx`, `docs/prompts.md`, `docs/prompts_gustavo.md`

### Validação Executada
- [x] `npm run typecheck` aprovado sem erros.
- [x] `npm run build` aprovado sem erros.

---

## Prompt #10 (Geral #12) — Logo do CuidaSimples na Aba do Navegador e Push na Main

- **Data / Hora:** 2026-12-12 12:44
- **Responsável (Equipe Agitatron):** Gustavo Antonio
- **Modelo / Agente Utilizado:** Antigravity
- **Objetivo:** Adicionar o logo do CuidaSimples na aba do navegador (`src/app/icon.svg`) e publicar na `main`.

### Prompt Utilizado
```text
coloque o logo do cuida simples na aba do navegador e ja de o push direto na main
```

### Resposta da IA (Resumo)
- Criou `src/app/icon.svg` com a identidade visual do CuidaSimples (`#1E3A8A`, `#FCD34D` e check branco), validou o build e realizou o push direto na `main`.

### Artefatos Criados ou Modificados
- `src/app/icon.svg`, `docs/prompts.md`, `docs/prompts_gustavo.md`

### Validação Executada
- [x] `npm run typecheck` aprovado sem erros.
- [x] `npm run build` aprovado sem erros.

---

## Prompt #11 (Geral #13) — Redesign Visual dos Formulários Modais e Push na Main

- **Data / Hora:** 2026-12-12 12:47
- **Responsável (Equipe Agitatron):** Gustavo Antonio
- **Modelo / Agente Utilizado:** Antigravity
- **Objetivo:** Deixar os modais de `Adicionar Voluntário` e `Nova Tarefa Manual` alinhados ao design do CuidaSimples e publicar na `main`.

### Prompt Utilizado
```text
deixe esses cards de formulario mais bonitos e atrelados com o design do resto da pagina. e de o push
```

### Resposta da IA (Resumo)
- Redesenhou `AddVolunteerModal.tsx` e `TaskFormModal.tsx` com cabeçalho `#1E3A8A`, blocos `#F8FAFC`, pílulas visuais para Eixo/Limite/Prioridade/Etapa e alturas uniformes de `44px`.

### Artefatos Criados ou Modificados
- `src/components/AddVolunteerModal.tsx`, `src/components/TaskFormModal.tsx`, `docs/prompts.md`, `docs/prompts_gustavo.md`

### Validação Executada
- [x] `npm run typecheck` aprovado sem erros.
- [x] `npm run build` aprovado sem erros.

---

## Prompt #12 (Geral #14) — Remoção de Fundo da Logo Mascote na Aba e Páginas

- **Data / Hora:** 2026-12-12 14:13
- **Responsável (Equipe Agitatron):** Gustavo Antonio
- **Modelo / Agente Utilizado:** Antigravity
- **Objetivo:** Remover o fundo branco da logo mascote e aplicá-la na aba do navegador e nas páginas.

### Prompt Utilizado
```text
remova o background e coloque essa logo na aba da pagina, alem das paginas
```

### Resposta da IA (Resumo)
- Gerou `public/logo.png` com fundo transparente, configurou o favicon em `src/app/layout.tsx` (`icons: { icon: '/logo.png' }`) e atualizou `HeaderKpis.tsx` e `DashboardHome.tsx`.

### Artefatos Criados ou Modificados
- `public/logo.png`, `src/app/layout.tsx`, `src/components/HeaderKpis.tsx`, `src/components/DashboardHome.tsx`, `docs/prompts.md`, `docs/prompts_gustavo.md`

### Validação Executada
- [x] `npm run typecheck` aprovado sem erros.
- [x] `npm run build` aprovado sem erros.

---

## Prompt #13 (Geral #15) — Substituição de Travessões (—) por Dois-Pontos (:)

- **Data / Hora:** 2026-12-12 14:19
- **Responsável (Equipe Agitatron):** Gustavo Antonio
- **Modelo / Agente Utilizado:** Antigravity
- **Objetivo:** Substituir travessões (`—`) por dois-pontos (`:`) nos textos e títulos da aplicação.

### Prompt Utilizado
```text
tire todos os (—) travessoes do projeto que podem ser substituidos por (:), tipo aqui: (Painel Geral — Programa Quem Ama Cuida)
```

### Resposta da IA (Resumo)
- Substituiu todas as ocorrências de `—` em textos de interface, e-mails, relatórios e PDFs por `:`.

### Artefatos Criados ou Modificados
- `src/app/layout.tsx`, `src/app/api/reports/send/route.ts`, `src/components/*`, `src/lib/*`, `src/data/syntheticData.ts`, `docs/prompts.md`, `docs/prompts_gustavo.md`

### Validação Executada
- [x] `npm run typecheck` aprovado sem erros.
- [x] `npm run build` aprovado sem erros.

---

## Prompt #14 (Geral #16) — Atualização Integral de `prompts_gustavo.md`, Pull e Push na Main

- **Data / Hora:** 2026-12-12 14:22
- **Responsável (Equipe Agitatron):** Gustavo Antonio
- **Modelo / Agente Utilizado:** Antigravity
- **Objetivo:** Garantir que todo o histórico de `docs/prompts_gustavo.md` esteja atualizado e sincronizar com a `origin/main` via pull + push.

### Prompt Utilizado
```text
atualize todo o meu @[/Users/gustavoantonio/Documents/Agitatron/docs/prompts_gustavo.md] e ja de um pull nas ultimas atualizações do repositorio, e depois de um push
```

### Resposta da IA (Resumo)
- Atualizou e revisou integralmente `docs/prompts_gustavo.md` e `docs/prompts.md` com todos os prompts da sessão.
- Executou `git add -A && git commit`, `git pull --rebase origin main` e `git push origin main`.

### Artefatos Criados ou Modificados
- `docs/prompts_gustavo.md`, `docs/prompts.md`

### Validação Executada
- [x] `npm run typecheck` e `npm run build` aprovados antes do commit.

---

## Template para Próximos Prompts da Equipe Agitatron

> **Instrução:** copie o bloco abaixo a cada nova iteração com IA e preencha todos os campos antes do commit.

```markdown
## Prompt #0X — [Título Curto da Alteração]

- **Data / Hora:** AAAA-MM-DD HH:MM
- **Responsável (Equipe Agitatron):** [Nome / Papel]
- **Modelo / Agente Utilizado:** [Nome do Agente/Modelo]
- **Objetivo:** [O que foi solicitado e qual requisito RF01–RF05 ou melhoria atende]

### Prompt Utilizado
\`\`\`text
[Cole aqui o prompt exato enviado à IA]
\`\`\`

### Resposta da IA (Resumo)
- [Principais decisões, entregas ou explicações geradas pela IA]

### Artefatos Criados ou Modificados
- `caminho/do/arquivo.ts` — [Resumo da mudança]

### Validação Executada
- [ ] `npm run typecheck` aprovado
- [ ] `npm run build` aprovado
- [ ] Conformidade 100% dados sintéticos e trava LGPD/ECA verificada
```
