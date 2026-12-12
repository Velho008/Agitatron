# Especificação Funcional — CuidaSimples

**Projeto:** CuidaSimples — IA Trabalhe Para Nós
**Desafio:** PMI-DF 2026 — Desafio 03 (Gestão visual de projetos com alertas inteligentes)
**Equipe:** Agitatron | **OSC Parceira:** Programa Quem Ama Cuida (Recife/PE)

---

## 1. Visão Arquitetural

O **CuidaSimples** é uma aplicação web construída com **Next.js (App Router), TypeScript estrito, Tailwind CSS e Lucide Icons**:

- **Camada de Dados Sintéticos (`src/data/syntheticData.ts`):** fornece o estado inicial determinístico 100% fictício (5 voluntários, 9 tarefas distribuídas nos 3 eixos e 275 beneficiários ativos), com datas de prazo calculadas dinamicamente em relação ao momento de abertura para garantir reprodutibilidade dos alertas em qualquer data de avaliação.
- **Persistência Local (`localStorage`):** todas as alterações feitas pela coordenação (movimentação no Kanban, rebalanceamento por IA, novos registros via Quick Log) são salvas automaticamente na chave `cuidasimples_state_v1`, com botão **"Resetar Demo"** para restaurar o estado inicial instantaneamente.
- **Motor Híbrido de IA (`src/app/api/ai/route.ts` + `src/lib/aiEngine.ts` + `src/lib/lgpd.ts`):**
  - Quando `GEMINI_API_KEY` ou `OPENAI_API_KEY` está configurada no servidor, a rota `/api/ai` utiliza o modelo generativo para enriquecer a interpretação/redação.
  - Na ausência de chaves ou em caso de erro/offline, o motor determinístico em TypeScript assume de forma transparente com latência quase zero.
  - Em **todos os cenários** (online ou offline), a trava `sanitizeLGPD()` é executada como barreira obrigatória antes de expor saídas ao usuário.

---

## 2. Modelo de Dados Sintéticos e Hipóteses Parametrizadas

### Parâmetros de Negócio

| Parâmetro | Valor Padrão | Finalidade |
| :--- | :--- | :--- |
| **Estrutura de Equipe Sintética** | 1 coordenação + 5 voluntários/educadores | Simular a operação real enxuta da OSC. |
| **Teto Saudável de Carga Horária** | `12 horas / semana` | Evitar fadiga e *burnout* de voluntários. |
| **Teto Saudável de Tarefas Ativas** | `3 tarefas ativas` (`A Fazer` + `Em Andamento`) | Evitar fragmentação excessiva de atenção. |
| **SLA de Alerta de Prazo** | `< 48 horas` restantes (ou atrasado) | Permitir reação preventiva antes de perder prazos com parceiros/famílias. |
| **Base Inicial de Beneficiários** | `275 beneficiários ativos` | Refletir a escala real agregada do Programa Quem Ama Cuida. |
| **Economia Estimada de Tempo** | `~5h/semana` base (`~70%` de redução) + incrementos por uso da IA | Demonstrar o retorno operacional da filosofia "IA Trabalhe Para Nós". |
| **Trava LGPD / ECA** | **Sempre ativa (obrigatória)** | Remover nomes próprios de menores, idades infantis, dados de saúde, CPFs, telefones e endereços. |

### Entidades Principais (`src/types/cuidasimples.ts`)

- **`Eixo`:** `'educacao_infantil' | 'cultura_esporte' | 'autonomia_renda'`
- **`UserRole`:** `'gestor' | 'voluntario'` *(perfil ativo na interface; apenas `'gestor'` possui permissão de escrita no módulo de metas).*
- **`Volunteer`:** `id`, `nome`, `papel`, `especialidade`, `eixos`, `limiteHoras` (`12`), `limiteTarefas` (`3`), `avatarIniciais`, `corAvatar` *(carga semanal e tarefas ativas são calculadas dinamicamente a partir das tarefas não concluídas).*
- **`Task`:** `id`, `titulo`, `descricao`, `eixo`, `prioridade`, `status` (`a_fazer` | `em_andamento` | `concluido`), `responsavelId` (`string | null`), `horasEstimadas`, `prazoISO`, `beneficiariosImpactados`, `criadoPorIA`, `ultimaAtualizacao`, `concluidoEmISO?`.
- **`Goal`:** `id`, `titulo`, `eixo`, `valor_alvo` (`>= 1`), `data_inicio` (`YYYY-MM-DD`), `data_fim` (`YYYY-MM-DD >= data_inicio`), `unidade` (`'entregas' | 'atendimentos'`), `criadoEmISO`, `atualizadoEmISO`.
- **`GoalProgress`:** `goal`, `atual` (`>= 0`), `meta` (`>= 1`), `faltante` (`max(0, meta - atual)`), `excedente` (`max(0, atual - meta)`), `progressoPercentual` (`(atual / meta) * 100`), `progressoBarra` (`min(100, progressoPercentual)`), `status` (`'Em Andamento' | 'Meta Batida'`), `prazoDecorridoPct`, `alertaDesvio` (`prazoDecorridoPct > 50 && progressoPercentual < 40`).
- **`ReportHistoryEntry`:** `id`, `geradoEmISO`, `titulo`, `canal`, `periodoLabel`, `eixoFiltro`, `resumoNumerico` (`totalEntregas`, `totalAtendimentos`, `taxaNoPrazoPct`, `metasBatidas`, `totalMetas`).
- **`CriticalAlert`:** `id`, `tipo` (`sobrecarga` | `prazo_critico` | `sem_responsavel`), `severidade` (`alta` | `critica`), `titulo`, `mensagem`, `volunteerId?`, `taskId?`, `sugestao` (contém a ação executável em 1 clique).
- **`LGPDSanitizationResult`:** `originalText`, `sanitizedText`, `hadSensitiveData`, `redactedItems` (`original`, `categoria`, `substituicao`).

### Cenário Inicial Proposital (Demonstração Imediata de Todos os Alertas)

1. **Educadora Ana Clara** inicia com **4 tarefas ativas somando 15h/semana** (`Turma CECRE 2-5 anos` 5h, `Musicalização Infantil` 4h, `Envio de Relatório Mensal aos Parceiros` 4h, `Logística de Lanches Sexta` 2h) -> dispara alerta de **Sobrecarga**.
2. **`Envio de Relatório Mensal aos Parceiros`** inicia com vencimento em **22 horas (< 48h)** -> dispara alerta de **Prazo Crítico**.
3. **`Oficina de Teatro`** inicia em `A Fazer` com `responsavelId: null` -> dispara alerta de **Tarefa Sem Responsável**.
4. **Demais voluntários** (`Prof. Marcos Vinícius`, `Voluntária Beatriz Lima`, `Mestre Carlos Eduardo`, `Assistente Social Fernanda Rocha`) iniciam com carga saudável (0h a 5h), prontos para receber o rebalanceamento inteligente em 1 clique.

---

## 3. Requisitos Funcionais (Formato BDD — Dado / Quando / Então)

### RF01 — Quadro Visual Simplificado (Kanban por Eixo)

- **Cenário 1.1: Visualização das oficinas e turmas por etapa**
  - **Dado** que a coordenação acessa o painel principal do CuidaSimples com a base sintética carregada
  - **Quando** a página é renderizada
  - **Então** o sistema deve exibir 3 colunas visuais (`A Fazer`, `Em Andamento`, `Concluído`) com as 9 tarefas iniciais distribuídas nos 3 eixos da OSC e um painel com a barra de carga horária de cada voluntário (verde, amarelo ou vermelho).
- **Cenário 1.2: Filtro rápido por eixo de atuação**
  - **Dado** que o quadro visual está exibindo todas as atividades (`Todos`)
  - **Quando** a usuária seleciona o filtro `Cultura e Esporte` (ou `Educação Infantil (CECRE)` ou `Autonomia e Renda`)
  - **Então** o quadro deve exibir exclusivamente as tarefas pertencentes ao eixo selecionado mantendo visível a contagem atualizada por coluna.
- **Cenário 1.3: Avanço e conclusão de tarefa com recálculo automático de carga**
  - **Dado** que existe uma tarefa em `Em Andamento` atribuída a um voluntário
  - **Quando** a usuária clica no botão grande `Concluir` no cartão da tarefa
  - **Então** a tarefa deve mover-se imediatamente para a coluna `Concluído`, as horas semanais e tarefas ativas do voluntário devem ser recalculadas, os KPIs do topo devem atualizar e a alteração deve persistir no `localStorage`.

---

### RF02 — Entrada Única "IA Trabalhe Para Nós" (Registro em 20 Segundos)

- **Cenário 2.1: Interpretação de relato natural com atualização do Kanban e criação de pendência**
  - **Dado** que a educadora está no bloco *"IA Trabalhe Para Nós (Registro em 20s)"*
  - **Quando** ela digita ou seleciona o exemplo *"Concluímos a roda de capoeira com 24 crianças hoje. O João Pedro, 4 anos, faltou por gripe e precisamos comprar frutas para sexta."* e clica em `Processar com IA`
  - **Então** o motor de IA deve identificar o eixo `Cultura e Esporte` e a oficina `Roda de Capoeira`, atualizar seu status para `Concluído`, registrar o atendimento informado no acompanhamento de impacto, criar automaticamente uma nova tarefa `Comprar frutas para sexta` na coluna `A Fazer` marcada como criada pela IA, e exibir um resumo claro das ações executadas.
- **Cenário 2.2: Resiliência offline sem chaves de API**
  - **Dado** que nenhuma chave `GEMINI_API_KEY` ou `OPENAI_API_KEY` está configurada no ambiente
  - **Quando** a usuária envia um relato livre no bloco *"IA Trabalhe Para Nós"*
  - **Então** o sistema deve executar o motor determinístico local sem erro, concluir o processamento em menos de 1 segundo e indicar discretamente que o processamento foi realizado pelo motor local seguro.

---

### RF03 — Motor de Alertas Críticos e Rebalanceamento Inteligente em 1 Clique

- **Cenário 3.1: Detecção simultânea dos três tipos de gargalo**
  - **Dado** que existem voluntários acima de `12h/semana` ou `> 3 tarefas ativas`, tarefas não concluídas com vencimento `< 48h` e tarefas sem responsável atribuído
  - **Quando** o sistema avalia o estado do quadro
  - **Então** a faixa de *Alertas Críticos (IA Proativa)* deve listar cada gargalo em linguagem humana clara com sua severidade e uma sugestão específica de resolução.
- **Cenário 3.2: Rebalanceamento inteligente em 1 clique para voluntário sobrecarregado**
  - **Dado** que a `Educadora Ana Clara` está em alerta crítico com `15h/semana` e `4 tarefas ativas`
  - **Quando** a coordenação clica no botão `Resolver / Redistribuir com IA` no alerta de sobrecarga
  - **Então** o sistema deve realocar automaticamente uma tarefa adequada para o voluntário disponível com menor carga horária e maior afinidade, reduzir a carga da `Educadora Ana Clara` para o teto saudável (`≤ 12h` e `≤ 3 tarefas`), atualizar as barras de capacidade em tempo real e remover o alerta resolvido.
- **Cenário 3.3: Atribuição inteligente em 1 clique para tarefa órfã**
  - **Dado** que a `Oficina de Teatro` está sem responsável atribuído
  - **Quando** a coordenação clica em `Resolver / Redistribuir com IA` no alerta correspondente
  - **Então** o sistema deve vincular a tarefa ao voluntário mais disponível no eixo `Cultura e Esporte`, atualizar o cartão no Kanban e encerrar o alerta.

---

### RF04 — Compartilhamento Externo em 1 Clique (Dupla Saída)

- **Cenário 4.1: Geração simultânea dos dois formatos de comunicação**
  - **Dado** que a coordenação concluiu atualizações no quadro e deseja enviar relatórios de impacto
  - **Quando** ela clica no botão destaque `Compartilhar Impacto (1 Clique)`
  - **Então** o sistema deve abrir o painel lado a lado contendo simultaneamente:
    1. **Card 1 — Divulgação Comunitária (WhatsApp & Instagram):** linguagem calorosa, acessível, com emojis moderados e resumo dos destaques dos 3 eixos para famílias e território;
    2. **Card 2 — Boletim Executivo de Relatório de Impacto (Apoiadores & Parceiros):** formato estruturado com KPIs (beneficiários ativos, entregas concluídas, distribuição por eixo, ações preventivas e selo de conformidade LGPD/ECA).
- **Cenário 4.2: Cópia em 1 clique com feedback visual**
  - **Dado** que o painel de compartilhamento está aberto
  - **Quando** a usuária clica em `Copiar Texto` (Card 1) ou `Copiar Relatório` (Card 2)
  - **Então** o conteúdo sanitizado deve ser copiado para a área de transferência do dispositivo e o botão deve exibir confirmação visual `Copiado!`.

---

### RF05 — Trava de Privacidade LGPD / ECA

- **Cenário 5.1: Bloqueio e anonimização de dados pessoais de menores e saúde no relato**
  - **Dado** que um relato contém nome próprio de criança, idade e informação clínica (ex.: *"O João Pedro, 4 anos, faltou por gripe"*)
  - **Quando** o texto é processado pelo motor de IA ou utilizado na geração dos relatórios externos
  - **Então** a função `sanitizeLGPD()` deve substituir automaticamente o nome por `[beneficiário(a) protegido(a)]`, a idade infantil por `[idade protegida]` e a condição de saúde por `[questão de saúde omitida]`, garantindo que nenhum dado identificável apareça no histórico salvo, no Card Comunitário ou no Boletim Executivo.
- **Cenário 5.2: Transparência da proteção aplicada**
  - **Dado** que a trava LGPD/ECA bloqueou um ou mais itens sensíveis durante a sessão
  - **Quando** a usuária visualiza o retorno do registro com IA ou abre a aba `Compartilhar & Relatórios`
  - **Então** o sistema deve exibir um indicador explícito de **Proteção LGPD/ECA Aplicada**, informando os dados protegidos automaticamente sem reexpor informações sensíveis nas saídas copiáveis.

---

### RF06 — Painel Geral Inicial (Dashboard Simples e Visual)

- **Cenário 6.1: Visão executiva imediata ao abrir o sistema**
  - **Dado** que a gestora acessa o CuidaSimples
  - **Quando** a aplicação é carregada
  - **Então** a aba `Painel Geral` deve ser exibida inicialmente contendo 4 blocos claros: (1) *Atenção Imediata* com alertas ativos e opções `Redistribuir com IA` ou `Ajustar manualmente`; (2) 4 cards de impacto (`Beneficiários Ativos`, `Oficinas Concluídas`, `Tempo Poupado na Gestão`, `Prioridades Altas Pendentes`); (3) barras visuais de progresso por eixo da OSC; e (4) 3 botões de ações rápidas (`Nova Tarefa Manual`, `Registrar Atividade com IA`, `Gerar e Enviar Relatórios`).

---

### RF07 — CRUD Manual de Tarefas com Níveis de Prioridade (`Alta`, `Média`, `Baixa`)

- **Cenário 7.1: Criação, edição e exclusão manual de tarefas no Kanban**
  - **Dado** que a gestora deseja controle manual sem depender de IA
  - **Quando** ela clica em `+ Nova Tarefa`, preenche Título, Eixo, Prioridade (`Alta`, `Média` ou `Baixa`), Responsável, Prazo (`Hoje` a `7 dias`), Carga Horária (`1h` a `8h`), Pessoas Atendidas e Status e salva
  - **Então** a tarefa deve ser criada imediatamente na coluna correspondente, com permissão para edição completa (modal), exclusão com confirmação inline e alteração direta de prioridade, responsável e etapa no cartão.
- **Cenário 7.2: Ordenação automática e proteção de prioridade `Alta` no rebalanceamento**
  - **Dado** que uma coluna possui tarefas de prioridades `Alta`, `Média` e `Baixa` e um voluntário está sobrecarregado
  - **Quando** o quadro é renderizado ou a IA sugere redistribuição de carga
  - **Então** tarefas de prioridade `Alta` devem aparecer no topo da coluna, os filtros de Eixo e Prioridade devem funcionar em conjunto, e o motor de redistribuição deve priorizar a transferência de tarefas `Baixa` ou `Média`, mantendo tarefas `Alta` protegidas.

---

### RF08 — Gestão Manual de Voluntários (`Equipe & Carga`)

- **Cenário 8.1: Inclusão manual de voluntário e reatribuição de tarefas**
  - **Dado** que a gestora acessa a aba `Equipe & Carga`
  - **Quando** ela clica em `+ Adicionar Voluntário`, informa Nome, Função, Eixo principal e Limite semanal, ou utiliza o seletor dentro do cartão de um voluntário para transferir uma tarefa para outro membro
  - **Então** o novo voluntário deve aparecer no grid espaçado (sem truncamento de nome) e a transferência manual deve recalcular instantaneamente as horas semanais, a barra de capacidade e os alertas de sobrecarga.

---

### RF09 — Edição Manual Livre de Relatórios (`Compartilhar & Relatórios`)

- **Cenário 9.1: Personalização humana antes da cópia e proteção das edições**
  - **Dado** que a aba `Compartilhar & Relatórios` exibe os textos pré-preenchidos pela IA em campos `<textarea>` editáveis (Divulgação Comunitária com divisão WhatsApp/Instagram e Boletim Executivo para Doadores e Parceiros)
  - **Quando** a gestora edita manualmente qualquer frase no boletim, alterna de aba e retorna
  - **Então** a edição manual deve permanecer preservada com indicador `Editado manualmente` até que ela opte explicitamente por clicar em `Regenerar com IA` ou `Resetar Demo`.

---

### RF10 — Exportação de Relatórios em PDF (1 Clique)

- **Cenário 10.1: Download de relatório em PDF com selo LGPD/ECA**
  - **Dado** que a coordenação está no painel `Compartilhar Impacto (1 Clique)`
  - **Quando** ela clica em `Baixar PDF` (no *Boletim Executivo*, na *Divulgação Comunitária* ou no *Relatório Completo*)
  - **Então** a rota `POST /api/reports/pdf` deve aplicar `sanitizeLGPD()`, gerar um arquivo `.pdf` estruturado via `pdf-lib` (cabeçalho institucional, KPIs agregados, conteúdo formatado e rodapé com conformidade LGPD/ECA) e iniciar o download automaticamente, funcionando 100% offline.

---

### RF11 — Envio de Relatório PDF por E-mail (Voluntários e Organizações Externas)

- **Cenário 11.1: Seleção de destinatários internos e externos**
  - **Dado** que a coordenação está na seção `Enviar Relatório em PDF por E-mail` do painel `Compartilhar Impacto`
  - **Quando** ela seleciona voluntários cadastrados, organizações parceiras sintéticas e/ou adiciona e-mails externos e clica em `Enviar Relatório PDF por E-mail`
  - **Então** a rota `POST /api/reports/send` deve validar os destinatários, sanitizar todo o conteúdo via `sanitizeLGPD()`, gerar o PDF em memória e disparar o e-mail com o `.pdf` anexado via **Resend API** (quando `RESEND_API_KEY` estiver configurada) ou executar o **Modo Demo Offline** com retorno transparente do resumo e do arquivo gerado.

---

### RF12 — Gestão de Metas pelo Perfil Gestor (`Metas & Monitoramento`)

- **Cenário 12.1: Criação, edição e exclusão de meta válida pelo Gestor**
  - **Dado** que o usuário ativo está no perfil `Gestor` na aba `Metas & Monitoramento`
  - **Quando** ele cria ou edita uma meta informando `título`, `eixo` (`Educação Infantil`, `Cultura e Esporte` ou `Autonomia e Renda`), `valor_alvo >= 1` e vigência com `data_fim >= data_inicio`
  - **Então** a meta deve ser higienizada pela trava `sanitizeLGPD()`, salva no estado persistente (`localStorage`), inicializada com `atual = 0`, `faltante = valor_alvo` e status `Em Andamento` caso não haja entregas no período, e restaurada às metas sintéticas originais ao acionar `Resetar Demo`.
- **Cenário 12.2: Rejeição de entradas inválidas e restrição por perfil sem mutação de estado**
  - **Dado** um estado válido de metas salvas
  - **Quando** ocorre tentativa de salvar meta com `valor_alvo <= 0`, `data_fim < data_inicio`, título vazio, ou quando o perfil ativo é `Voluntário` (`role !== 'gestor'`)
  - **Então** a operação deve ser rejeitada com mensagem de erro clara e o estado salvo anterior deve permanecer 100% inalterado.

---

### RF13 — Termômetro de Progresso de Metas e Alerta de Desvio

- **Cenário 13.1: Vínculo automático de entregas/atendimentos concluídos e excedente não bloqueante**
  - **Dado** que existem metas vigentes por eixo e o usuário conclui tarefas no Kanban ou registra atividades concluídas com IA dentro do período `[data_inicio, data_fim]`
  - **Quando** o termômetro de metas é calculado
  - **Então** o sistema deve vincular automaticamente as entregas/atendimentos concluídos do eixo correspondente, exibindo `atual`, `meta`, `faltante = max(0, meta - atual)`, `progresso = (atual / meta) * 100` (com barra visual limitada em `100%` e percentual real visível) e status `Meta Batida` sempre que `atual >= meta` (exibindo o excedente quando `atual > meta`).
- **Cenário 13.2: Alerta visual de desvio de meta**
  - **Dado** uma meta ainda `Em Andamento` cujo prazo de vigência já transcorreu mais de `50%`
  - **Quando** o percentual atingido estiver abaixo de `40%` do `valor_alvo`
  - **Então** o cartão da meta deve exibir destaque visual de **Alerta de Desvio de Meta** para ação preventiva da gestão.

---

### RF14 — Painel Geral de Monitoramento e Histórico de Relatórios

- **Cenário 14.1: Consolidação filtrada por eixo e período com proteção contra divisão por zero**
  - **Dado** que o Gestor acessa o Painel de Monitoramento na aba `Metas & Monitoramento` e seleciona filtros de `eixo` e `período`
  - **Quando** existem entregas concluídas no recorte selecionado
  - **Então** o painel deve exibir o total de entregas e atendimentos no período, a taxa de conclusão no prazo (`%`) e o resumo de metas batidas vs. em andamento; e **quando** não houver nenhuma entrega no período filtrado, deve exibir `0` entregas, `0%` de taxa de conclusão e a mensagem explícita `"Nenhum registro encontrado para o período"`, sem erro de divisão por zero.
- **Cenário 14.2: Histórico cronológico de relatórios gerados**
  - **Dado** que boletins/relatórios foram gerados ou copiados na aplicação
  - **Quando** o Gestor consulta a seção `Histórico de Relatórios`
  - **Então** o sistema deve listar os registros em ordem cronológica contendo data/hora, período avaliado e resumo numérico consolidado.

---

## 4. Requisitos Não-Funcionais

- **Usabilidade e Acessibilidade:** contraste mínimo WCAG AA, tipografia legível (`≥ 14px`), botões de ação com área de toque confortável para dispositivos móveis (`≥ 40px` de altura) e linguagem livre de jargão corporativo.
- **Portabilidade e Execução Local:** instalação e execução direta via `npm install && npm run dev`, sem necessidade de Docker, banco de dados externo ou chaves pagas.
- **Privacidade by Design:** nenhuma telemetria externa, nenhum dado real de beneficiários e sanitização executada obrigatoriamente antes de qualquer saída externa.

---

## 5. Contrato da API Interna (`POST /api/ai`)

```json
// Request — Modo 1: parse_log
{
  "mode": "parse_log",
  "payload": {
    "text": "Concluímos a roda de capoeira com 24 crianças hoje...",
    "tasks": [],
    "volunteers": []
  }
}

// Request — Modo 2: generate_share
{
  "mode": "generate_share",
  "payload": {
    "tasks": [],
    "volunteers": [],
    "totalBeneficiaries": 275,
    "activityLogs": [],
    "lgpdEvents": []
  }
}
```

- **Ordem de execução no servidor:**
  1. Sanitização prévia LGPD/ECA do texto de entrada (jamais enviar PII bruto para provedores externos de IA!).
  2. Tentativa com `GEMINI_API_KEY` (se presente) -> fallback para `OPENAI_API_KEY` (se presente) -> fallback imediato para motor determinístico em TypeScript (`src/lib/aiEngine.ts`).
  3. Revalidação final obrigatória com `sanitizeLGPD()` sobre todas as saídas retornadas.
