# Registro de Engenharia de Prompts — CuidaSimples (Auditoria PMI-DF)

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

## Prompt #08 — Desfazer Rebalanceamento Automático e Resumo Simplificado na Aba Equipe & Carga

- **Data / Hora:** 2026-12-12 11:35
- **Responsável (Equipe Agitatron):** Velho
- **Modelo / Agente Utilizado:** Antigravity
- **Objetivo:** Implementar na aba **Equipe & Carga** a opção de **desfazer o rebalanceamento automático** junto com um **resumo simplificado do que foi alterado** (tarefas transferidas e impacto antes/depois na carga dos voluntários), permitindo ao gestor revisar as mudanças e decidir entre manter ou desfazer, além de registrar instantaneamente os prompts do integrante em `docs/prompts_velho.md`.

### Prompt Utilizado
```text
tudo que eu enviar de prompt deve ser colocado instantaneamente em prompts_velho.md, pois os prompts devem ser salvos.
implemente a seguinte funcionalidade:  na aba equipe&carga existe a possibilidade de rebalancear carga automaticamente, quero um botão que desfaça o rebalanceamento, alem de mostrar de maneira simplificada o que foi alterado, para que o gesto possa ver o que mudou e decidir manter ou não
```

### Resposta da IA (Resumo)
- Registrou imediatamente o prompt em `docs/prompts_velho.md`.
- Criou os tipos `RebalanceTaskChange`, `RebalanceVolunteerImpact` e `RebalanceSummary` em `src/types/cuidasimples.ts`.
- Evoluiu `handleAutoRebalanceAll` em `src/components/CuidaSimplesApp.tsx` para capturar o snapshot anterior das tarefas, calcular exatamente quais tarefas foram transferidas e o impacto antes/depois em cada voluntário afetado, e adicionou `handleUndoRebalance` e `handleKeepRebalance`.
- Atualizou `src/components/VolunteerLoadBar.tsx` com o botão **Desfazer Rebalanceamento** no cabeçalho e no painel de revisão, o cartão de **Resumo do Rebalanceamento** (tarefas transferidas, impacto antes → depois e botões **Manter Alterações** / **Desfazer Rebalanceamento**) e destaque visual nas tarefas movidas.

### Artefatos Criados ou Modificados
- `src/types/cuidasimples.ts` — Tipos `RebalanceTaskChange`, `RebalanceVolunteerImpact` e `RebalanceSummary`.
- `src/components/CuidaSimplesApp.tsx` — Estado `lastRebalance`, cálculo de diff do rebalanceamento e ações de desfazer/manter.
- `src/components/VolunteerLoadBar.tsx` — Resumo simplificado do rebalanceamento, destaque visual das tarefas transferidas e botões de decisão do gestor.
- `docs/prompts_velho.md` & `docs/prompts.md` — Registro do prompt e dos artefatos alterados.

### Validação Executada
- [x] `npm run typecheck` aprovado sem erros.
- [x] `npm run build` aprovado sem erros.
- [x] Conformidade 100% dados sintéticos e trava LGPD/ECA verificada.

---

## Prompt #09 — Exportação de Relatórios em PDF, Envio por E-mail e Adequação de Terminologia (OSC)

- **Data / Hora:** 2026-12-12 11:20–11:55
- **Responsável (Equipe Agitatron):** Renato
- **Modelo / Agente Utilizado:** Antigravity
- **Objetivo:** Implementar exportação em PDF dos relatórios de impacto e envio por e-mail com anexo PDF para voluntários e/ou organizações externas (Resend API + fallback offline), além de substituir menções a "prestação de contas" por "envio de relatórios de impacto" em toda a aplicação, preservando 100% dados sintéticos e trava obrigatória LGPD/ECA.

### Prompt Utilizado
```text
crie uma banch e implemente a solucao  em uma nova branch
(+ adequação de terminologia para OSC sem fins lucrativos e merge na main — histórico detalhado em docs/prompts_renato.md)
```

### Artefatos Criados ou Modificados
- `package.json`, `package-lock.json` — Adicionada dependência `pdf-lib`.
- `.env.example` — Variáveis opcionais `RESEND_API_KEY` e `REPORT_FROM_EMAIL`.
- `src/types/cuidasimples.ts`, `src/data/syntheticData.ts` — E-mails sintéticos para voluntários e organizações externas parceiras + tipos de PDF/e-mail + renomeação da tarefa para `Envio de Relatório Mensal aos Parceiros`.
- `src/lib/pdfGenerator.ts` — Gerador de PDF estruturado com `pdf-lib` e sanitização obrigatória `sanitizeLGPD()`.
- `src/app/api/reports/pdf/route.ts` — Endpoint `POST /api/reports/pdf` para download de PDF.
- `src/app/api/reports/send/route.ts` — Endpoint `POST /api/reports/send` híbrido (Resend REST API + fallback simulado offline).
- `src/components/SendReportEmailPanel.tsx`, `src/components/ShareImpactModal.tsx`, `src/components/CuidaSimplesApp.tsx`, `src/components/AddVolunteerModal.tsx`, `src/components/DashboardHome.tsx`, `src/components/QuickLogCard.tsx` — Interface de download de PDF, envio por e-mail e terminologia de relatórios de impacto.
- `docs/spec.md`, `docs/charter.md`, `README.md`, `docs/prompts.md`, `docs/prompts_renato.md` — Atualização de especificação e auditoria.

### Validação Executada
- [x] `npm run typecheck` aprovado
- [x] `npm run build` aprovado
- [x] Teste manual de download de PDF e envio de e-mail validado em `http://localhost:3000`
- [x] Conformidade 100% dados sintéticos e trava LGPD/ECA verificada

---

## Prompt #10 — Pull Remoto, Configuração de E-mail, Cards Vencidos Animados em Vermelho e Alertas Críticos no Kanban

- **Data / Hora:** 2026-12-12 12:14
- **Responsável (Equipe Agitatron):** Gustavo Antonio
- **Modelo / Agente Utilizado:** Antigravity
- **Objetivo:** Sincronizar o repositório com a `origin/main` (`git pull`), adicionar painel de **Configurar E-mail** e botão **Abrir no Meu E-mail (`mailto:`)** na aba `Compartilhar & Relatórios`, destacar em **vermelho chamativo com animações** qualquer card vencido ainda não concluído (`A Fazer` ou `Em Andamento`) no Kanban, e exibir o card de **Alertas Críticos** também na aba `Oficinas & Kanban`.

### Prompt Utilizado
```text
de um pull e configure o email na parte de compartilhar relatorios. se um card venceu ja e nao esta concluido (a fazer ou em andamento) , coloque no kanban em vermelho chamativo com animações. alem disso coloque o card de Alertas Críticos na pagina do kanbam tambem.
```

### Resposta da IA (Resumo)
- Executou `git pull` (fast-forward até `3370e93`) e `npm install` para instalar `pdf-lib`.
- Evoluiu `SendReportEmailPanel.tsx` e `/api/reports/send` (`GET` de status + `POST` com `emailConfig`) adicionando o painel **Configurar E-mail** (Nome do Remetente, E-mail de Resposta `Reply-To`, Assunto personalizado, Remetente/Chave Resend opcional persistidos em `localStorage`) e o botão **Abrir no Meu E-mail** (`mailto:`) para disparo imediato mesmo sem chave de API.
- Criou a animação CSS `@keyframes overdue-pulse` (`.animate-overdue-card`) em `src/app/globals.css` e destacou cards vencidos e não concluídos no `KanbanBoard.tsx` com fundo/borda vermelha chamativa, pulso animado, indicador `animate-ping` e faixa `PRAZO VENCIDO — Ação imediata`.
- Adicionou a opção `Já vencido (-24h)` em `TaskFormModal.tsx` e ajustou `Logística de Lanches Sexta` em `syntheticData.ts` (`-6h`) para demonstração imediata do alerta de prazo vencido.
- Incluiu o componente `CriticalAlertsBanner` na aba `Oficinas & Kanban` em `CuidaSimplesApp.tsx`.

### Artefatos Criados ou Modificados
- `src/types/cuidasimples.ts` — Tipo `EmailSenderConfig` e campo `emailConfig` em `SendReportEmailRequest`.
- `src/app/api/reports/send/route.ts` — Endpoint `GET` de status e suporte a `emailConfig` (remetente, reply-to, assunto e chave opcional) com trava LGPD/ECA.
- `src/components/SendReportEmailPanel.tsx` — Painel expansível **Configurar E-mail** e botão **Abrir no Meu E-mail (`mailto:`)**.
- `src/app/globals.css`, `src/components/KanbanBoard.tsx`, `src/components/TaskFormModal.tsx`, `src/data/syntheticData.ts` — Destaque vermelho chamativo animado para cards vencidos não concluídos.
- `src/components/CuidaSimplesApp.tsx` — Exibição de `CriticalAlertsBanner` também na página `Oficinas & Kanban`.
- `docs/prompts.md` & `docs/prompts_gustavo.md` — Registro da iteração.

### Validação Executada
- [x] `npm install` executado após o `git pull` (incluindo `pdf-lib`).
- [x] `npm run typecheck` aprovado sem erros.
- [x] `npm run build` aprovado sem erros.
- [x] Conformidade 100% dados sintéticos e trava LGPD/ECA verificada.

---

## Prompt #11 — Pop-up de Aviso de Sobrecarga ao Atribuir Responsável a Tarefas

- **Data / Hora:** 2026-12-12 12:38
- **Responsável (Equipe Agitatron):** Gustavo Antonio
- **Modelo / Agente Utilizado:** Antigravity
- **Objetivo:** Exibir um pop-up de aviso preventivo sempre que a gestão tentar atribuir uma tarefa (nova ou existente, via modal, Kanban ou Equipe & Carga) a um voluntário que já esteja sobrecarregado, quase sobrecarregado, ou que vá atingir/ultrapassar o limite saudável com a nova demanda, oferecendo sugestão automática de alternativa disponível.

### Prompt Utilizado
```text
coloque outra funcao de quando for adicionar um responsavel para uma nova tarefa e esse responsavel ja estiver sobrecarregado ou quase sobrecarregado, de um pop up de aviso sobre isso.
```

### Resposta da IA (Resumo)
- Criou a função `checkVolunteerAssignmentRisk()` em `src/lib/aiEngine.ts` para calcular carga atual e projetada (`horasDepois`, `tarefasDepois`), detectar estado `sobrecarregado` ou `quase_sobrecarregado` e indicar o melhor voluntário saudável alternativo.
- Criou o componente `OverloadWarningModal.tsx` exibindo comparativo *Carga atual → Como ficará*, sugestão de voluntário disponível em 1 clique (**Atribuir para [Nome]**), **Atribuir mesmo assim** e **Escolher outro**.
- Atualizou `TaskFormModal.tsx` para mostrar horas e status de carga diretamente na lista de seleção de responsáveis e integrou o pop-up em `CuidaSimplesApp.tsx` tanto ao criar/editar tarefas quanto ao reatribuir responsáveis diretamente no Kanban ou em `Equipe & Carga`.

### Artefatos Criados ou Modificados
- `src/lib/aiEngine.ts` — Função `checkVolunteerAssignmentRisk` e interface `VolunteerAssignmentRisk`.
- `src/components/OverloadWarningModal.tsx` — Pop-up de aviso preventivo de sobrecarga.
- `src/components/TaskFormModal.tsx` — Exibição de carga atual no seletor de responsável.
- `src/components/CuidaSimplesApp.tsx` — Interceptação e confirmação via pop-up ao atribuir responsável.
- `docs/prompts.md` & `docs/prompts_gustavo.md` — Registro da iteração.

### Validação Executada
- [x] `npm run typecheck` aprovado sem erros.
- [x] `npm run build` aprovado sem erros.

---

## Prompt #12 — Logo do CuidaSimples na Aba do Navegador (Favicon) e Push na Main

- **Data / Hora:** 2026-12-12 12:44
- **Responsável (Equipe Agitatron):** Gustavo Antonio
- **Modelo / Agente Utilizado:** Antigravity
- **Objetivo:** Adicionar o ícone/logo do **CuidaSimples** na aba do navegador (`src/app/icon.svg`) alinhado à identidade visual do cabeçalho e realizar o push direto na branch `main`.

### Prompt Utilizado
```text
coloque o logo do cuida simples na aba do navegador e ja de o push direto na main
```

### Resposta da IA (Resumo)
- Criou `src/app/icon.svg` seguindo o padrão visual do CuidaSimples (fundo `#1E3A8A`, coração em `#FCD34D` e check branco), reconhecido automaticamente pelo Next.js App Router na aba do navegador.
- Validou `npm run typecheck` e `npm run build` e realizou commit + `git pull --rebase` + push direto para `origin/main`.

### Artefatos Criados ou Modificados
- `src/app/icon.svg` — Ícone/favicon vetorial do CuidaSimples.
- `docs/prompts.md` & `docs/prompts_gustavo.md` — Registro da iteração.

### Validação Executada
- [x] `npm run typecheck` aprovado sem erros.
- [x] `npm run build` aprovado sem erros.

---

## Prompt #13 — Redesign Visual dos Formulários Modais (Nova Tarefa e Adicionar Voluntário) e Push na Main

- **Data / Hora:** 2026-12-12 12:47
- **Responsável (Equipe Agitatron):** Gustavo Antonio
- **Modelo / Agente Utilizado:** Antigravity
- **Objetivo:** Alinhar visualmente os cards modais de formulário (`AddVolunteerModal.tsx` e `TaskFormModal.tsx`) ao design editorial do restante da página (`#1E3A8A`, `#EA580C`, `#059669`, `#F8FAFC`), eliminando seletores nativos cortados e alturas desalinhadas, e realizar o push na `main`.

### Prompt Utilizado
```text
deixe esses cards de formulario mais bonitos e atrelados com o design do resto da pagina. e de o push
```

### Resposta da IA (Resumo)
- Adicionou cabeçalho em gradiente `#1E3A8A` com ícone e subtítulo explicativo nos dois modais (`AddVolunteerModal.tsx` e `TaskFormModal.tsx`), além de rodapé destacado em `bg-slate-50`.
- Organizou os campos em blocos suaves (`#F8FAFC`) com ícones semânticos e altura uniforme (`44px`), substituindo dropdowns simples por pílulas visuais para **Eixo principal**, **Limite semanal**, **Prioridade (`Alta`, `Média`, `Baixa`)** e **Etapa atual (`A Fazer`, `Em Andamento`, `Concluído`)**.
- Validou `npm run typecheck` e `npm run build` e realizou commit + push para `origin/main`.

### Artefatos Criados ou Modificados
- `src/components/AddVolunteerModal.tsx` — Redesign completo alinhado ao tema CuidaSimples.
- `src/components/TaskFormModal.tsx` — Redesign completo com pílulas de prioridade/etapa e campos alinhados.
- `docs/prompts.md` & `docs/prompts_gustavo.md` — Registro da iteração.

### Validação Executada
- [x] `npm run typecheck` aprovado sem erros.
- [x] `npm run build` aprovado sem erros.

---

## Prompt #14 — Reestruturação e Diferenciação dos 3 Formatos de Relatórios PDF e E-mail (Integrados com Metas & Equipe)

- **Data / Hora:** 2026-12-12 12:37–13:29
- **Responsável (Equipe Agitatron):** Renato
- **Modelo / Agente Utilizado:** Antigravity
- **Objetivo:** Reestruturar os relatórios em PDF, os templates HTML de e-mail e o histórico de relatórios para refletir todos os dados reais do software (eixos, metas batidas/em desvio, taxa no prazo, carga por voluntário, alertas críticos e Kanban) com 3 formatos visualmente e funcionalmente distintos.

### Prompt Utilizado
```text
faça o pull da main, e reestruture a parte de relatorios e envios ao email para adequar as informações contidas no software
(+ diferenciação real dos 3 boletins/formatos no PDF e e-mail — histórico detalhado em docs/prompts_renato.md)
```

### Artefatos Criados ou Modificados
- `src/types/cuidasimples.ts` — Enriquecido `ReportMetricsSummary` com `eixosBreakdown`, `goalsSummary` e `teamSummary` (voluntários, alertas ativos e tarefas); adicionados canais `pdf_download` e `email_pdf` em `ReportChannel`.
- `src/lib/pdfGenerator.ts` — 3 layouts, paletas e conteúdos distintos (`boletim-parceiros`, `comunicado-comunitario`, `relatorio-interno-gestao`) com trava obrigatória `sanitizeLGPD()`.
- `src/app/api/reports/send/route.ts` — 3 templates HTML de e-mail distintos e tratamento amigável para restrição de sandbox do Resend.
- `src/components/CuidaSimplesApp.tsx`, `src/components/ShareImpactModal.tsx`, `src/components/SendReportEmailPanel.tsx`, `src/components/GoalsMonitoringView.tsx` — Sincronização de métricas em tempo real, faixa de indicadores na tela de relatórios e registro automático de PDFs/e-mails no Histórico de Relatórios.
- `docs/prompts.md`, `docs/prompts_renato.md` — Registro auditável dos prompts.

### Validação Executada
- [x] `npm run typecheck` aprovado
- [x] `npm test` (5/5) aprovado
- [x] `npm run build` aprovado
- [x] Conformidade 100% dados sintéticos e trava LGPD/ECA verificada

---

## Prompt #15 — Remoção de Fundo da Logo Mascote, Favicon da Aba e Aplicação nas Páginas

- **Data / Hora:** 2026-12-12 14:13
- **Responsável (Equipe Agitatron):** Gustavo Antonio
- **Modelo / Agente Utilizado:** Antigravity
- **Objetivo:** Remover o fundo branco externo da logo mascote enviada pelo usuário, aplicá-la como ícone da aba do navegador (`src/app/layout.tsx` -> `/logo.png`) e exibi-la no cabeçalho global e no `Painel Geral` (`public/logo.png`).

### Prompt Utilizado
```text
remova o background e coloque essa logo na aba da pagina, alem das paginas
```

### Resposta da IA (Resumo)
- Removeu o fundo branco externo da imagem da mascote preservando o anel creme e os detalhes internos, gerando `public/logo.png` (512×512) com fundo transparente.
- Configurou o favicon em `src/app/layout.tsx` (`icons: { icon: '/logo.png' }`) e removeu `src/app/icon.svg`.
- Atualizou `HeaderKpis.tsx` (presente em todas as páginas/abas) e `DashboardHome.tsx` para exibir `/logo.png`.

### Artefatos Criados ou Modificados
- `public/logo.png` & `src/app/layout.tsx` — Logo mascote sem fundo aplicada como ícone da aba do navegador (removido `src/app/icon.svg`).
- `src/components/HeaderKpis.tsx` & `src/components/DashboardHome.tsx` — Exibição de `/logo.png` no cabeçalho global e Painel Geral.
- `docs/prompts.md` & `docs/prompts_gustavo.md` — Registro da iteração.

### Validação Executada
- [x] `npm run typecheck` aprovado sem erros.
- [x] `npm run build` aprovado sem erros.

---

## Prompt #16 — Substituição de Travessões (—) por Dois-Pontos (:) nos Textos da Interface

- **Data / Hora:** 2026-12-12 14:19
- **Responsável (Equipe Agitatron):** Gustavo Antonio
- **Modelo / Agente Utilizado:** Antigravity
- **Objetivo:** Substituir os travessões (`—`) que atuam como separadores de título/subtítulo por dois-pontos (`:`) em toda a interface, relatórios, PDFs e metadados em `src/`.

### Prompt Utilizado
```text
tire todos os (—) travessoes do projeto que podem ser substituidos por (:), tipo aqui: (Painel Geral — Programa Quem Ama Cuida)
```

### Resposta da IA (Resumo)
- Varreu `src/` em busca de ocorrências de `—` e substituiu por `:` em `DashboardHome.tsx`, `HeaderKpis` / `layout.tsx`, `SendReportEmailPanel.tsx`, `VolunteerLoadBar.tsx`, `TaskFormModal.tsx`, `CuidaSimplesApp.tsx`, `aiEngine.ts`, `syntheticData.ts`, `pdfGenerator.ts` e `api/reports/send/route.ts` (preservando apenas a regex de sanitização em `pdfGenerator.ts`).

### Artefatos Criados ou Modificados
- `src/app/layout.tsx`, `src/app/api/reports/send/route.ts`, `src/components/DashboardHome.tsx`, `src/components/SendReportEmailPanel.tsx`, `src/components/VolunteerLoadBar.tsx`, `src/components/TaskFormModal.tsx`, `src/components/CuidaSimplesApp.tsx`, `src/lib/pdfGenerator.ts`, `src/lib/aiEngine.ts`, `src/data/syntheticData.ts`
- `docs/prompts.md` & `docs/prompts_gustavo.md`

### Validação Executada
- [x] `npm run typecheck` aprovado sem erros.
- [x] `npm run build` aprovado sem erros.

---

## Prompt #17 — Sincronização Final de Documentação (`prompts_gustavo.md`), Pull e Push na Main

- **Data / Hora:** 2026-12-12 14:22
- **Responsável (Equipe Agitatron):** Gustavo Antonio
- **Modelo / Agente Utilizado:** Antigravity
- **Objetivo:** Consolidar integralmente `docs/prompts_gustavo.md`, puxar as últimas atualizações de `origin/main` e enviar o push final.

### Prompt Utilizado
```text
atualize todo o meu @[/Users/gustavoantonio/Documents/Agitatron/docs/prompts_gustavo.md] e ja de um pull nas ultimas atualizações do repositorio, e depois de um push
```

### Resposta da IA (Resumo)
- Revisou e atualizou `docs/prompts_gustavo.md` e `docs/prompts.md`, executando `git pull --rebase origin main` e `git push origin main`.

### Artefatos Criados ou Modificados
- `docs/prompts_gustavo.md`, `docs/prompts.md`

### Validação Executada
- [x] `npm run typecheck` e `npm run build` aprovados antes do commit.

---

## Prompt #18 — Painel de Revisão, Edição Manual e Aceitar/Cancelar Tarefas Geradas pela IA no Kanban

- **Data / Hora:** 2026-12-12 14:26
- **Responsável (Equipe Agitatron):** Renato
- **Modelo / Agente Utilizado:** Antigravity
- **Objetivo:** Alterar o fluxo de registro de tarefas com IA no Kanban para exibir abaixo da caixa de entrada a pré-visualização da(s) tarefa(s) gerada(s) pela IA com edição manual completa (título, descrição, eixo, prioridade, responsável com alerta de sobrecarga, coluna, horas, prazo e beneficiários) e botões **Aceitar e Enviar para o Kanban** e **Cancelar**.

### Prompt Utilizado
```text
A gente tem o registro de inteligência artificial para ele poder delegar tarefas no Kanban. Dá uma olhada no nosso projeto, vê como está estruturado, e agora eu preciso que você crie a seguinte parte para mim. Quando um usuário escreve uma tarefa em linguagem natural para a inteligência artificial delegar para alguma pessoa, ele mostra as informações e já confirma direto. O que eu preciso que você faça é que, quando o usuário digite uma tarefa, você crie embaixo da tabela uma informação da tarefa que vai ser criada e formas de como modificar essa tarefa que foi gerada pela inteligência artificial no dedo, humano mesmo, e também coloque um botão para aceitar ou cancelar o envio da tarefa para o quadro Kanban, seguindo o estilo do site.
```

### Artefatos Criados ou Modificados
- `src/components/AITaskReviewPanel.tsx` — Painel de revisão e edição humana das tarefas sugeridas pela IA com botões Aceitar/Cancelar e trava LGPD/ECA.
- `src/components/KanbanBoard.tsx` — Renderização do `AITaskReviewPanel` logo abaixo do formulário de registro com IA.
- `src/components/CuidaSimplesApp.tsx` — Fluxo em dois passos (`pendingAIProposal` → `handleConfirmAIProposal` / `handleCancelAIProposal`).
- `docs/prompts.md`, `docs/prompts_renato.md` — Registro auditável do prompt.

### Validação Executada
- [x] `npm run typecheck` aprovado
- [x] `npm test` (5/5) aprovado
- [x] `npm run build` aprovado
- [x] Conformidade 100% dados sintéticos e trava LGPD/ECA verificada

---

## Prompt #19 — Criação do Guia de Pitch de 3 Minutos (`docs/PITCH_3MIN.md` — Estrutura TechVoice)

- **Data / Hora:** 2026-12-12 13:22
- **Responsável (Equipe Agitatron):** Velho
- **Modelo / Agente Utilizado:** Antigravity
- **Objetivo:** Criar `docs/PITCH_3MIN.md` com 100% de fidelidade ao código real do MVP **CuidaSimples ("IA Trabalhe Para Nós")** na estrutura **Kit de Apoio TechVoice**, contendo Mapa do Pitch (separando Evidência vs. Hipótese), Roteiro Falado de 3 minutos (360–420 palavras), Esboço de 9 Slides prontos para IA de slides e Plano B + Checklist Final.

### Prompt Utilizado
```text
Atue como um especialista em Pitch de Hackathon (impacto social + produto digital) e comunicação clara.
Leia os arquivos deste repositório (especialmente a documentação do projeto, src/data/syntheticData.ts, src/lib/aiEngine.ts, src/lib/lgpd.ts e os principais componentes da interface) para garantir 100% de fidelidade ao que realmente foi construído no MVP do CuidaSimples ("IA Trabalhe Para Nós").
Com base no código real e na estrutura do Kit de Apoio TechVoice, crie um arquivo docs/PITCH_3MIN.md contendo: 1. Mapa do Pitch (Evidência vs Hipótese + CTA); 2. Roteiro Falado de Exatamente 3 Minutos (360 a 420 palavras) com marcações de palco e demo guiada; 3. Esboço de 8 a 10 Slides; 4. Plano B e Checklist Final com 3 palavras-chave âncora.
(Prompt completo registrado na íntegra em docs/prompts_velho.md — Prompt #06.)
```

### Resposta da IA (Resumo)
- Leu a documentação (`docs/charter.md`) e o código real do MVP (`src/data/syntheticData.ts`, `src/lib/lgpd.ts`, `src/components/HeaderKpis.tsx`, `src/components/DashboardHome.tsx`, `src/components/VolunteerLoadBar.tsx`).
- Gerou `docs/PITCH_3MIN.md` completo com:
  - **Mapa do Pitch (TechVoice)** separando explicitamente **Evidências** (funcionalidades reais do repositório, trava LGPD/ECA, resiliência offline, custo ~R$ 0/mês) e **Hipóteses** (redução estimada de ~70% / ~5h semanais, menor rotatividade voluntária).
  - **Roteiro Falado de 3 Minutos** validado com **416 palavras faladas** (dentro de 360–420 palavras), marcações `[PAUSA]`, `[ÊNFASE]` e `[TROCAR SLIDE / MOSTRAR TELA]` e passo a passo completo da demonstração ao vivo com os dados sintéticos reais.
  - **Esboço de 9 Slides** (títulos <= 6 palavras, 3 bullets ultracurtos, sugestões visuais WCAG AA e notas do apresentador).
  - **Plano B** (motor determinístico offline + `Resetar Demo` + PDF local), **3 palavras-chave âncora** (`CUIDAR`, `PROTEGER`, `PRESTAR CONTAS`) e checklist final.

### Artefatos Criados ou Modificados
- `docs/PITCH_3MIN.md` — Documento completo do Pitch de 3 minutos.
- `docs/prompts_velho.md` & `docs/prompts.md` — Registro do prompt e dos artefatos gerados.

### Validação Executada
- [x] Contagem automatizada de palavras faladas do roteiro: **416 palavras** (faixa 360–420).
- [x] Todos os 9 slides validados com títulos <= 6 palavras e diretrizes WCAG AA.
- [x] `npm run typecheck` aprovado sem erros.
- [x] Conformidade 100% dados sintéticos e trava LGPD/ECA verificada.

---

## Prompt #20 — Aprimoramento da Transformação de Linguagem Natural em Tarefas com Gemini API

- **Data / Hora:** 2026-12-12 14:06
- **Responsável (Equipe Agitatron):** Velho
- **Modelo / Agente Utilizado:** Antigravity
- **Objetivo:** Com `GEMINI_API_KEY` ativa no `.env`, evoluir a função principal do CuidaSimples em `/api/ai` para que o Gemini realize a transformação completa de relatos em linguagem comum em múltiplas tarefas estruturadas (título acionável, descrição, eixo, prioridade, horas, prazo e responsável respeitando o teto saudável), preservando a trava obrigatória LGPD/ECA pré e pós-LLM e o fallback offline.

### Prompt Utilizado
```text
joguei minha chave de api do gemini no .env, quero fazer a função principal, foque nisso, em aprimorar a transformação da linguagem comum em tasks
```

### Resposta da IA (Resumo)
- Identificou que o modo `parse_log` em `src/app/api/ai/route.ts` usava o LLM apenas para reescrever `explicacaoIA` e apontava para modelos depreciados (`gemini-2.0-flash` retornando `404`).
- Atualizou a cadeia de modelos para `gemini-3.8-flash` → `gemini-3.5-flash-lite` e reescreveu o pipeline de `parse_log` enviando o relato **já anonimizado** + tarefas existentes + carga atual dos voluntários + data atual, permitindo ao Gemini extrair até 5 tarefas individuais com títulos naturais, prioridade, prazo e horas realistas, além de atualizar tarefas existentes e somar atendimentos.
- Adicionou `pickSafeVolunteerAndUpdateLoad` para garantir que múltiplas tarefas geradas em um único relato não sobrecarreguem nenhum voluntário, além de aplicar `sanitizeLGPD()` como guardrail pós-processamento em todos os textos retornados.
- Atualizou `src/components/KanbanBoard.tsx` para exibir o selo do motor usado (`Gemini AI` / `Motor Offline`) e a lista detalhada de tarefas criadas/atualizadas logo após o envio.

### Artefatos Criados ou Modificados
- `src/app/api/ai/route.ts` — Transformação completa de linguagem natural em tarefas via Gemini + validação de carga saudável + guardrails LGPD/ECA.
- `src/components/KanbanBoard.tsx` — Selo `Gemini AI` / `Motor Offline` e prévia das tarefas geradas/atualizadas.
- `docs/prompts_velho.md` & `docs/prompts.md` — Registro do prompt e validação.

### Validação Executada
- [x] `npm run typecheck` aprovado sem erros.
- [x] `npm run build` aprovado sem erros.
- [x] Teste ao vivo em `POST http://localhost:3000/api/ai` confirmou `fonteIA: "gemini"`, conclusão automática de `"Roda de Capoeira"`, separação de 3 tarefas individuais acionáveis e anonimização de 3 itens LGPD/ECA.

---

## Prompt #21 — Correção de Fallback para Motor Offline com `GEMINI_API_KEY` Ativa

- **Data / Hora:** 2026-12-12 14:38
- **Responsável (Equipe Agitatron):** Velho
- **Modelo / Agente Utilizado:** Antigravity
- **Objetivo:** Corrigir o fallback inesperado para o Motor Offline quando `GEMINI_API_KEY` está configurada no `.env`, priorizando o modelo estável e rápido `gemini-3.5-flash-lite` e exibindo o selo da IA também no painel de revisão humana.

### Prompt Utilizado
```text
rodei o site aqui e ele usou o motor offline, mesmo tendo a chave do gemini na .env, resolva isso
```

### Resposta da IA (Resumo)
- Identificou que `gemini-3.8-flash` estava retornando `HTTP 503` (pico de demanda), enquanto `gemini-3.5-flash-lite` respondia em `~615ms` com `HTTP 200`.
- Alterou `src/app/api/ai/route.ts` para priorizar `gemini-3.5-flash-lite` (fallback para `gemini-3.8-flash`), elevou o timeout para `20s`, tratou remoção de aspas em variáveis do `.env` e tolerou respostas JSON encapsuladas em array.
- Adicionou o selo `Gemini AI` / `Motor Offline` no cabeçalho de `src/components/AITaskReviewPanel.tsx`.
- Validou ao vivo em `POST http://localhost:3000/api/ai` (`1869ms`, `fonteIA: "gemini"`).

### Artefatos Criados ou Modificados
- `src/app/api/ai/route.ts` — Priorização de `gemini-3.5-flash-lite`, timeout `20s` e parser resiliente.
- `src/components/AITaskReviewPanel.tsx` — Selo de motor ativo (`Gemini AI` / `Motor Offline`) no painel de revisão.
- `docs/prompts_velho.md` & `docs/prompts.md` — Registro do prompt e validação.

### Validação Executada
- [x] `npm run typecheck` aprovado sem erros.
- [x] Teste ao vivo em `POST http://localhost:3000/api/ai` retornou `fonteIA: "gemini"` em `1,8s`.

---

---

## Prompt #22 — Módulo de Gestão de Metas & Monitoramento de Relatórios (SDD + Testes Automatizados)

- **Data / Hora:** 2026-12-12 12:10
- **Responsável (Equipe Agitatron):** Juan
- **Modelo / Agente Utilizado:** Antigravity (Engenheiro de Software Sênior — SDD)
- **Objetivo:** Implementar o módulo **Gestão de Metas & Monitoramento de Relatórios** focado no perfil **Gestor**, seguindo Desenvolvimento Orientado por Especificações (SDD), integrando-o ao layout, aos dados sintéticos e ao botão **Resetar Demo** sem quebrar nem duplicar os módulos atuais.

### Prompt Utilizado
```text
me ajude a implementar esse modulo de tecnologia, lembre de implementar as tecnologias que ja existe nesse repositorio: Atue como engenheiro de software sênior seguindo Desenvolvimento Orientado por Especificações (SDD).

### Contexto
Este repositório contém o protótipo do **Programa Quem Ama Cuida**. Antes de alterar qualquer arquivo, inspecione a estrutura atual do projeto, a stack, o modelo de dados, o design system e o mecanismo de dados sintéticos / "Resetar Demo" já existentes.

### Objetivo
Implementar o novo módulo **Gestão de Metas & Monitoramento de Relatórios**, focado no perfil **Gestor** (usuário principal), integrando-o perfeitamente ao layout e aos dados já existentes no projeto, **sem quebrar nem duplicar** funcionalidades dos módulos atuais (Administração, Sobrecarga e Uso Externo).

---

### Escopo de Implementação (Priorizado)

#### 1. Gestão de Metas pelo Gestor (Alta)
- Permitir criar, editar e excluir metas numéricas com os campos:
  - `título`
  - `eixo` (`Educação Infantil`, `Cultura e Esporte`, `Autonomia e Renda`)
  - `valor_alvo` (meta numérica)
  - `data_inicio` e `data_fim` (período de vigência)
- Apenas o perfil **Gestor** pode criar, editar ou excluir metas (respeitar o controle de perfil já existente no app, se houver).
- Integrar a inicialização de metas sintéticas realistas ao fluxo de dados iniciais e ao botão **"Resetar Demo"** (se existir).

#### 2. Termômetro de Progresso de Metas (Alta)
- Vincular automaticamente os registros de entregas/atendimentos concluídos no período à meta do eixo correspondente.
- Exibir em tempo real para cada meta: `atual`, `meta`, `faltante`, percentual atingido e status (`Em Andamento` ou `Meta Batida`).

#### 3. Painel Geral de Monitoramento de Relatórios (Média)
- Criar uma visão consolidada para o Gestor acompanhar:
  - Total de entregas/atendimentos no período selecionado
  - Taxa de conclusão no prazo (`%`)
  - Resumo de metas batidas vs. em andamento
  - Filtros por **eixo** e **período**

#### 4. Complementos (implementar somente se couber de forma limpa sem atrasar os itens acima)
- **Histórico de Relatórios:** lista cronológica dos boletins/relatórios gerados com data, período e resumo numérico.
- **Alerta de Desvio de Meta:** destaque visual para metas que, após 50% do prazo decorrido, estejam abaixo de 40% do valor-alvo.

---

### Regras de Negócio e Invariantes (Obrigatórias)
1. **Faltante:** `faltante = max(0, meta - atual)`. A meta é **referência**, não limite bloqueante: se `atual > meta`, aceitar normalmente, exibir `faltante = 0` e marcar como `Meta Batida` (exibindo o excedente, se fizer sentido na UI).
2. **Percentual:** `progresso = (atual / meta) * 100`. Limitar visualmente a barra de progresso em 100%, mantendo o valor real visível quando ultrapassar.
3. **Divisão por zero / Período vazio:** se não houver entregas no período filtrado, exibir `0` entregas, `0%` de taxa de conclusão e a mensagem explícita `"Nenhum registro encontrado para o período"`.
4. **Invariantes:**
   - `meta >= 1` (rejeitar `0` ou valores negativos).
   - `data_fim >= data_inicio`.
   - `atual >= 0` em qualquer operação válida.
   - Entradas inválidas **nunca** devem alterar o estado salvo do sistema e devem retornar mensagem de erro clara.
5. **Privacidade e Dados:** 100% dados sintéticos; não adicionar campos nominais de crianças ou famílias.

---

### Verificação e Evidências (SDD)
1. Escreva testes automatizados (usando o framework de testes já configurado no projeto, ou o padrão da stack) cobrindo:
   - Criação de meta válida (`atual = 0`, `faltante = meta`, status `Em Andamento`).
   - Meta batida com excedente (`atual > meta` -> `faltante = 0`, status `Meta Batida`).
   - Rejeição de meta inválida (`0`, negativa ou `data_fim < data_inicio`) preservando o estado anterior.
   - Período vazio no painel de monitoramento sem erro de divisão por zero.
2. Execute a suíte de testes e o build/lint do projeto.
3. Ao finalizar, apresente:
   - Lista de arquivos criados/alterados.
   - Comando executado e saída real dos testes.
   - Eventuais pendências explícitas.
```

### Resposta da IA (Resumo)
- Formalizou os requisitos BDD `RF10`–`RF12` em `docs/spec.md`.
- Implementou `src/lib/goalsEngine.ts` com invariantes estritas (`meta >= 1`, `data_fim >= data_inicio`, `atual >= 0`, controle de acesso exclusivo ao perfil `Gestor`, imutabilidade em caso de erro e sanitização `sanitizeLGPD()`), vínculo automático em tempo real das tarefas/registros concluídos por eixo e vigência, alerta de desvio (`>50%` do prazo e `<40%` do alvo) e painel de monitoramento protegido contra divisão por zero.
- Criou os componentes `GoalFormModal.tsx` e `GoalsMonitoringView.tsx` e integrou a aba **Metas & Monitoramento**, o seletor de perfil `Gestor`/`Voluntário`, o **Histórico de Relatórios** e as metas sintéticas iniciais ao `Resetar Demo`.
- Escreveu e executou 5 suítes de testes automatizados (`npm test` via `node:test`), além de `npm run typecheck` e `npm run build`, todos aprovados sem erros.

### Artefatos Criados ou Modificados
- `docs/spec.md`
- `src/types/cuidasimples.ts`
- `src/data/syntheticData.ts`
- `src/lib/goalsEngine.ts`
- `src/components/GoalFormModal.tsx`
- `src/components/GoalsMonitoringView.tsx`
- `src/components/HeaderKpis.tsx`
- `src/components/DashboardHome.tsx`
- `src/components/ShareImpactModal.tsx`
- `src/components/CuidaSimplesApp.tsx`
- `tests/goalsEngine.test.ts`
- `tsconfig.test.json`
- `package.json`
- `.gitignore`
- `docs/prompts.md`
- `docs/prompts_juan.md`

### Validação Executada
- [x] `npm test` aprovado (`5` testes aprovados, `0` falhas).
- [x] `npm run typecheck` aprovado sem erros.
- [x] `npm run build` aprovado sem erros.
- [x] Conformidade 100% dados sintéticos e trava LGPD/ECA verificada.

```

### Resposta da IA (Resumo)
- Formalizou os requisitos BDD `RF10`–`RF12` em `docs/spec.md`.
- Implementou `src/lib/goalsEngine.ts` com invariantes estritas (`meta >= 1`, `data_fim >= data_inicio`, `atual >= 0`, controle de acesso exclusivo ao perfil `Gestor`, imutabilidade em caso de erro e sanitização `sanitizeLGPD()`), vínculo automático em tempo real das tarefas/registros concluídos por eixo e vigência, alerta de desvio (`>50%` do prazo e `<40%` do alvo) e painel de monitoramento protegido contra divisão por zero.
- Criou os componentes `GoalFormModal.tsx` e `GoalsMonitoringView.tsx` e integrou a aba **Metas & Monitoramento**, o seletor de perfil `Gestor`/`Voluntário`, o **Histórico de Relatórios** e as metas sintéticas iniciais ao `Resetar Demo`.
- Escreveu e executou 5 suítes de testes automatizados (`npm test` via `node:test`), além de `npm run typecheck` e `npm run build`, todos aprovados sem erros.

### Artefatos Criados ou Modificados
- `docs/spec.md`
- `src/types/cuidasimples.ts`
- `src/data/syntheticData.ts`
- `src/lib/goalsEngine.ts`
- `src/components/GoalFormModal.tsx`
- `src/components/GoalsMonitoringView.tsx`
- `src/components/HeaderKpis.tsx`
- `src/components/DashboardHome.tsx`
- `src/components/ShareImpactModal.tsx`
- `src/components/CuidaSimplesApp.tsx`
- `tests/goalsEngine.test.ts`
- `tsconfig.test.json`
- `package.json`
- `.gitignore`
- `docs/prompts.md`
- `docs/prompts_juan.md`

### Validação Executada
- [x] `npm test` aprovado (`5` testes aprovados, `0` falhas).
- [x] `npm run typecheck` aprovado sem erros.
- [x] `npm run build` aprovado sem erros.
- [x] Conformidade 100% dados sintéticos e trava LGPD/ECA verificada.

---

## Prompt #23 — Consolidação Final de Todos os Registros de Prompts em `docs/prompts.md`

- **Data / Hora:** 2026-12-12 14:47
- **Responsável (Equipe Agitatron):** Velho (em nome de toda a equipe: Gustavo Antonio, Juan, Renato e Velho)
- **Modelo / Agente Utilizado:** Antigravity
- **Objetivo:** Unificar integralmente todos os arquivos individuais de prompts da equipe (`docs/prompts_gustavo.md`, `docs/prompts_juan.md`, `docs/prompts_renato.md` e `docs/prompts_velho.md`) em um único documento auditável `docs/prompts.md`, remover os arquivos individuais redundantes e enviar a consolidação final para a branch `main`.

### Prompt Utilizado
```text
tá na hora da alteração final, precisamos juntar todos os prompt.md em apenas um, o prompts.md, apos isso, faça o commit e jogue isso na main
```

### Resposta da IA (Resumo)
- Sincronizou com `origin/main` e auditou todos os 5 arquivos de prompts da equipe (`prompts.md`, `prompts_gustavo.md`, `prompts_juan.md`, `prompts_renato.md` e `prompts_velho.md`).
- Incorporou integralmente o registro do integrante **Juan** (Módulo de Gestão de Metas & Monitoramento de Relatórios — SDD + Testes Automatizados) como **Prompt #22**, preservou todos os 14 prompts de **Gustavo** no histórico principal e anexou integralmente os registros passo a passo de **Renato** (21 prompts) e **Velho** (10 prompts) nos Anexos A e B para rastreabilidade 100% completa exigida pelo Edital PMI-DF.
- Removeu os 4 arquivos individuais (`docs/prompts_gustavo.md`, `docs/prompts_juan.md`, `docs/prompts_renato.md` e `docs/prompts_velho.md`), mantendo apenas o arquivo oficial unificado `docs/prompts.md`.
- Executou commit e push final para `origin/main`.

### Artefatos Criados ou Modificados
- `docs/prompts.md` — Documento único consolidado com 100% dos prompts da Equipe Agitatron (Gustavo Antonio, Juan, Renato e Velho).
- Removidos: `docs/prompts_gustavo.md`, `docs/prompts_juan.md`, `docs/prompts_renato.md`, `docs/prompts_velho.md`.

### Validação Executada
- [x] Todos os prompts dos 4 integrantes preservados integralmente em `docs/prompts.md`.
- [x] Apenas um arquivo `docs/prompts.md` mantido em `docs/`.
- [x] Commit e push concluídos na branch `main`.

---

## Anexo A — Histórico Detalhado das Sessões Individuais: Renato (Prompts #01 a #21)

> Registro passo a passo preservado integralmente a partir de `docs/prompts_renato.md` para auditoria completa do Edital PMI-DF.

### Prompt #01 — Leitura e Reconhecimento Inicial do Repositório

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

### Prompt #02 — Diagnóstico de `git pull` e Sincronização com `origin/main`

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

### Prompt #03 — Regra de Registro Automático em `docs/prompts_renato.md`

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

### Prompt #04 — Análise de Infraestrutura e Custos para Exportação PDF + Envio por E-mail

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

### Prompt #05 — Levantamento de Requisitos e Arquitetura para Exportação PDF e Envio por E-mail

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

### Prompt #06 — Criação de Branch e Implementação de Exportação PDF + Envio por E-mail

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

### Prompt #07 — Commit na Branch `feat/pdf-email-reports` e Execução do Servidor Local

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

### Prompt #08 — Merge da `main` (Dashboard Nível 2), Adaptação dos Relatórios PDF/E-mail e Configuração de `.env.local`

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

### Prompt #09 — Reinicialização do Servidor Local para Teste de PDF e E-mail Real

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

### Prompt #10 — Remoção de Termos de "Prestação de Contas" (Adequação a OSC Sem Fins Lucrativos)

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

### Prompt #11 — Commit da Adequação de Terminologia e Disponibilização do Servidor para Teste Manual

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

### Prompt #12 — Correção de CSS no Servidor Local (Limpeza de `.next` e Reinício do `next dev`)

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

### Prompt #13 — Merge da Branch `feat/pdf-email-reports` na `main` e Push para `origin/main`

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

### Prompt #14 — Diagnóstico de Envio de E-mail na Máquina de Outro Integrante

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

### Prompt #15 — Pull da `main` (Módulo de Metas & Config de E-mail) e Reestruturação dos Relatórios PDF e E-mail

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

### Prompt #16 — Análise da Diferença Entre os Boletins e Motivo da Semelhança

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

### Prompt #17 — Diferenciação Real dos 3 Formatos de Relatório (PDF + Corpo do E-mail)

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

### Prompt #18 — Pull da `origin/main`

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

### Prompt #19 — Commit e Push da Reestruturação dos Relatórios PDF e E-mail na `main`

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

### Prompt #20 — Painel de Revisão, Edição Manual e Aceitar/Cancelar Tarefas Geradas pela IA no Kanban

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

### Prompt #21 — Commit e Push do Painel de Revisão Humana de Tarefas da IA na `main`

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

---

## Anexo B — Histórico Detalhado das Sessões Individuais: Velho (Prompts #01 a #10)

> Registro passo a passo preservado integralmente a partir de `docs/prompts_velho.md` para auditoria completa do Edital PMI-DF.

### Prompt #01 — Registro Instantâneo de Prompts + Desfazer Rebalanceamento com Resumo Simplificado na Aba Equipe & Carga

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

### Prompt #02 — Diagnóstico e Correção do Site Local Após Build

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

### Prompt #03 — Organização Final, Commit e Push para a Branch `main`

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

### Prompt #04 — Correção de Dependência Ausente (`pdf-lib`) no Envio de Relatórios por E-mail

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

### Prompt #05 — Iniciar Servidor Local e Abrir no Navegador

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

### Prompt #06 — Criação do Roteiro e Mapa de Pitch de 3 Minutos (`docs/PITCH_3MIN.md` — Estrutura TechVoice)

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

### Prompt #07 — Aprimoramento da Transformação de Linguagem Natural em Tarefas com Gemini API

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

### Prompt #08 — Commit e Push das Alterações (Pitch 3 Minutos + Aprimoramento Gemini) para `main`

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

### Prompt #09 — Diagnóstico e Correção de Fallback para Motor Offline com `GEMINI_API_KEY` no `.env`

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

### Prompt #10 — Commit e Push da Correção do Gemini (`gemini-3.5-flash-lite`) para `main`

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
