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
