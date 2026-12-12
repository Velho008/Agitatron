# Project Charter — CuidaSimples ("IA Trabalhe Para Nós")

**Hackathon PMI-DF — Edital Nº 01/2026 (Impacto Social: IA & Gestão de Projetos)**
**Desafio:** Desafio 03 — Gestão visual de projetos com alertas inteligentes
**Equipe:** Agitatron
**OSC Parceira:** Programa Quem Ama Cuida (`@programaquemamacuida`, Recife/PE)
**Versão:** 1.0 (MVP Hackathon)

---

## 1. Diagnóstico do Problema e Contexto da OSC

O **Programa Quem Ama Cuida** é uma Organização da Sociedade Civil (OSC) sediada em Recife/PE que atua em territórios periféricos vulneráveis, atendendo cerca de **275 crianças, adolescentes e famílias** por meio de uma equipe enxuta de coordenação e voluntários/educadores distribuídos em **3 eixos estratégicos**:

1. **Educação Infantil (CECRE 2–5 anos):** acolhimento diário, atividades pedagógicas iniciais e suporte nutricional.
2. **Cultura e Esporte:** oficinas continuadas de Ballet, Jiu-Jitsu, Capoeira, Musicalização Infantil e Teatro.
3. **Autonomia e Renda:** acolhimento psicossocial e oficinas de qualificação profissional para mulheres e chefes de família.

### Os 4 Gargalos Operacionais Identificados
1. **Invisibilidade do andamento das oficinas e turmas:** sem um painel visual unificado, o acompanhamento de tarefas depende de conversas soltas em grupos de mensagens e cadernos físicos.
2. **Sobrecarga burocrática no envio de relatórios:** a coordenação investe em média **7 horas semanais** consolidando anotações dispersas para responder a doadores, parceiros e redes comunitárias.
3. **Gestão reativa de atrasos e exaustão de voluntários:** sem alertas proativos de prazo ou carga horária, voluntários-chave acumulam demandas acima do limite saudável até que ocorra atraso ou desistência (*burnout* voluntário).
4. **Comunicação fragmentada e risco de exposição de menores:** divulgar impacto na comunidade (WhatsApp/Instagram) e enviar relatórios a apoiadores e parceiros exige retrabalho constante — e o compartilhamento manual apressado aumenta o risco de vazamento involuntário de nomes ou informações sensíveis de crianças (LGPD e ECA).

---

## 2. Objetivo do Projeto e Diferencial

### Objetivo
Entregar uma aplicação web simples, mobile-first e assistida por IA que reduza drasticamente o esforço administrativo da coordenação do Programa Quem Ama Cuida, dando visibilidade imediata das oficinas, prevenindo sobrecarga de voluntários e gerando relatórios de impacto seguros em 1 clique.

### Diferencial: Filosofia "IA Trabalhe Para Nós" (Zero Fricção)
Ferramentas corporativas tradicionais (Jira, Trello complexo, planilhas) falham em OSCs porque exigem que voluntários já sobrecarregados preencham formulários longos. O **CuidaSimples** adota a arquitetura de **Entrada Única em 20 Segundos -> Dupla Saída Automática**:
- O educador ou coordenador escreve uma frase simples em linguagem natural (como faria no WhatsApp).
- A IA atualiza o quadro visual, detecta e cria novas pendências, soma atendimentos, aplica a **trava automática LGPD/ECA**, monitora riscos de sobrecarga/prazo e deixa prontos os textos de divulgação comunitária e de envio de relatórios executivos.

### Valor Entregue, Personas Afetadas e Beneficiário Final
- **O que está sendo entregue e qual o benefício real para a OSC:** não se trata apenas de um quadro de tarefas, mas de uma **capacidade contínua de gestão com previsibilidade**, que elimina ~70% do trabalho manual de relatórios (~5h/semana liberadas), protege os voluntários contra o esgotamento (*burnout*) e transforma a rotina diária em relatórios prontos para compartilhar impacto com apoiadores e parceiros.
- **Quem é o principal afetado (Personas Operacionais):** a **Coordenação da OSC** e os **Voluntários / Educadores** (são os usuários diretos que ganham alívio imediato de carga horária, clareza de prioridades e fim da digitação repetitiva).
- **Quem se beneficia com a transparência (Personas Institucionais):** **Patrocinadores, Doadores e Parceiros**, que passam a receber indicadores regulares e auditáveis conectando investimento a impacto social real.
- **Quem é o beneficiário final:** as **~275 crianças, adolescentes e famílias** atendidas pelo Programa Quem Ama Cuida em Recife/PE — que recebem oficinas mais contínuas, pontuais e conduzidas por educadores menos sobrecarregados e mais presentes na ponta.

---

## 2.1 Pilares e Objetivos Estratégicos do Projeto

1. **Governança e Previsibilidade de Entregas (Capacidade de Gestão)**
   - **Objetivo:** Estruturar o fluxo de trabalho da OSC com marcos claros, responsáveis definidos e alertas preventivos de prazo (`SLA < 48h`).
   - **Impacto Esperado:** Garantir que a organização cumpra seu cronograma operacional e de projetos sem gargalos de última hora ou perda de oportunidades.

2. **Equilíbrio Operacional e Retenção de Talentos (Redução de Sobrecarga)**
   - **Objetivo:** Otimizar a alocação e a distribuição de horas entre a equipe fixa e os voluntários, dando visibilidade real da capacidade disponível de cada pessoa (teto saudável de `12h/semana` e `3 tarefas ativas`).
   - **Impacto Esperado:** Evitar o esgotamento (*burnout*) das lideranças e voluntários-chave, distribuindo tarefas de forma justa e sustentável com rebalanceamento em 1 clique.

3. **Transparência e Envio Automatizado de Relatórios (Visibilidade Externa e Engajamento)**
   - **Objetivo:** Gerar e distribuir relatórios periódicos (semanais e mensais) com indicadores de progresso e resultados para voluntários, parceiros e patrocinadores, protegidos pela trava LGPD/ECA.
   - **Impacto Esperado:** Fortalecer a confiança institucional, manter os voluntários engajados e ampliar o potencial de captação e renovação de patrocínios.

### Diretriz Transversal: Percepção Clara do Valor Entregue
Para que a banca e a organização social enxerguem o impacto real da solução desde o primeiro contato, cada funcionalidade traduz tarefas operacionais em **resultados tangíveis (Outcomes)**, e não apenas em listas de atividades concluídas (Outputs):

- **Para a Gestão da OSC:** em vez de apenas *"tarefas marcadas como feitas"*, evidencia o percentual de metas cumpridas no prazo e o tempo economizado na coordenação (`~5h/sem` poupadas com IA).
- **Para os Voluntários:** evidencia o equilíbrio da carga horária (barras verde/amarelo/vermelho) e o impacto direto das horas dedicadas na ponta (ex.: número de beneficiários atendidos e oficinas viabilizadas).
- **Para Patrocinadores e Parceiros:** entrega boletins executivos que conectam diretamente o apoio recebido à transformação social gerada nos 3 eixos, facilitando o envio de relatórios de impacto e fortalecendo parcerias.

---

## 3. Teoria da Mudança

| Etapa | Descrição no CuidaSimples |
| :--- | :--- |
| **Inputs (Insumos)** | Equipe enxuta da OSC (1 coordenação + 5 voluntários/educadores), celular ou computador com navegador, relatos curtos de 20 segundos em português natural e software gratuito/open-source CuidaSimples. |
| **Atividades** | Registro diário simplificado via IA; visualização de tarefas por eixo; resolução de alertas de sobrecarga e prazo em 1 clique; geração automática de boletins com trava de anonimização LGPD/ECA. |
| **Outputs (Produtos)** | Quadro Kanban atualizado em tempo real; alertas críticos resolvidos antes do vencimento; cards comunitários prontos para WhatsApp/Instagram; boletins executivos padronizados para doadores e parceiros. |
| **Outcomes (Resultados de Curto/Médio Prazo)** | **Redução estimada de ~70% (~5 horas/semana)** no tempo gasto com relatórios e controles manuais; equilíbrio de carga abaixo de 12h/semana por voluntário; zero exposição de dados pessoais de menores nas comunicações externas. |
| **Impacto Social (Longo Prazo)** | Mais horas da equipe dedicadas diretamente ao cuidado das **275 crianças, adolescentes e famílias**, menor rotatividade de voluntários e maior capacidade de captação de recursos via transparência recorrente com parceiros. |

---

## 4. Escopo do MVP e Não-Objetivos

### Dentro do Escopo (MVP)
- Painel visual simplificado (Kanban de 3 colunas: `A Fazer`, `Em Andamento`, `Concluído`) com filtro rápido pelos 3 eixos da OSC.
- Medidor visual de carga horária e tarefas ativas dos voluntários (teto saudável: `12h/sem` e `3 tarefas ativas`).
- Bloco **Entrada Única "IA Trabalhe Para Nós"** com interpretação de linguagem natural, criação automática de pendências e atualização de métricas.
- Motor proativo de **Alertas Críticos** (sobrecarga, prazo `<48h`, tarefa sem responsável) com **Rebalanceamento Inteligente em 1 Clique**.
- **Compartilhamento Externo em 1 Clique** gerando simultaneamente: (1) texto pronto para WhatsApp/Instagram comunitário e (2) Boletim Executivo para Doadores e Parceiros.
- **Trava Automática LGPD/ECA** com sanitização determinística e relatório explícito dos dados protegidos.
- Persistência local em `localStorage`, base 100% sintética e botão **"Resetar Demo"** para demonstração contínua.

### Não-Objetivos (Fora do Escopo do MVP)
- Cadastro nominal de crianças/beneficiários ou prontuário psicossocial (evitado intencionalmente por princípio de minimização de dados da LGPD/ECA).
- Gestão financeira contábil completa, emissão de notas fiscais ou folha de pagamento.
- Integração direta via API paga do WhatsApp Business ou publicação automatizada no Instagram (no MVP o foco é copiar em 1 clique com revisão humana prévia).
- Autenticação corporativa complexa (SSO/RBAC avançado) — prevista para fase pós-hackathon.

---

## 5. Arquitetura de Negócios e Custos

O CuidaSimples foi arquitetado para manter **custo mensal próximo de R$ 0,00**, respeitando a realidade orçamentária de OSCs comunitárias:

| Componente | Tier MVP / OSC (Recomendado) | Custo Mensal Estimado | Observação de Escala |
| :--- | :--- | :--- | :--- |
| **Hospedagem Web (Next.js)** | Vercel Hobby / Cloudflare Pages Free | **R$ 0,00** | Cobre folgadamente o tráfego de uma equipe de 10–30 educadores. |
| **Motor de IA** | Motor determinístico local + Tier gratuito Gemini API (opcional) | **R$ 0,00** | Uso estimado de < 150 requisições/mês (~R$ 0,00 no free tier ou < R$ 5,00/mês pago). |
| **Persistência (MVP -> Produção)** | `localStorage` no MVP; Supabase Free / Neon Free em produção | **R$ 0,00** | Banco gratuito suporta facilmente > 50 mil registros operacionais sem PII. |
| **Domínio Customizado (Opcional)** | Subdomínio gratuito `.vercel.app` ou `.org.br` existente da OSC | **R$ 0,00** | Pode ser acoplado a um subdomínio já existente sem custo adicional. |
| **TOTAL MENSAL ESTIMADO** | — | **R$ 0,00 / mês** | Sustentabilidade financeira garantida sem dependência de patrocínio contínuo de TI. |

---

## 6. Plano de Gestão de Mudanças e Adoção

A adoção em organizações sociais depende de **simplicidade extrema** e **ganho percebido no primeiro minuto**:

1. **Linguagem Humana (Zero Jargão):** nada de termos técnicos de engenharia ou agilidade (*backlog*, *sprint*, *WIP limit*). A interface utiliza termos do cotidiano da OSC: *"A Fazer"*, *"Em Andamento"*, *"Concluído"*, *"Carga dos Voluntários"*, *"Registrar em 20s"*.
2. **Design Mobile-First com Botões Grandes:** pensando na educadora que usa o celular no intervalo entre a oficina de Ballet e o lanche do CECRE, todos os fluxos principais funcionam com toques simples e leitura de alto contraste.
3. **Onboarding de 15 Minutos (Ritual Semanal Sugerido):**
   - **Diário (20 segundos):** ao terminar uma oficina, registrar uma frase no bloco *"IA Trabalhe Para Nós"*.
   - **Segunda e Quarta (2 minutos):** coordenação checa a faixa de *Alertas Críticos* e clica em *"Redistribuir com IA"* se alguém passar de 12h.
   - **Sexta-feira (1 minuto):** clicar em *"Compartilhar Impacto (1 Clique)"*, copiar o card comunitário para o grupo das famílias e enviar o boletim executivo aos parceiros.
4. **Segurança Psicológica:** o medidor de carga de voluntários é apresentado como ferramenta de **cuidado com quem cuida** (prevenção de exaustão), nunca como mecanismo de cobrança punitiva.

---

## 7. Matriz de Riscos e Mitigações

| ID | Risco | Probabilidade | Impacto | Mitigação Implementada / Planejada |
| :--- | :--- | :---: | :---: | :--- |
| **R01** | **Exposição de dados pessoais ou sensíveis de menores (LGPD/ECA)** em relatos livres ou boletins externos. | Média | **Crítico** | Trava determinística obrigatória (`sanitizeLGPD`) que detecta e anonimiza nomes próprios, idades infantis, termos de saúde, CPFs e telefones antes da exibição/cópia, com relatório visual de auditoria e revisão humana antes do envio. |
| **R02** | **Baixa conectividade ou indisponibilidade de API de IA** no território durante as oficinas. | Alta | Alto | Arquitetura híbrida com **motor determinístico local** em TypeScript e persistência no navegador (`localStorage`), mantendo 100% das funções operacionais mesmo sem chaves ou internet estável. |
| **R03** | **Resistência à adoção tecnológica** por voluntários com rotina corrida ou baixa familiaridade digital. | Média | Alto | Interface em português simples, entrada única em texto livre (20s), exemplos clicáveis, botões grandes e entrega imediata de valor (relatório pronto em 1 clique). |
| **R04** | **Alucinação ou classificação imprecisa da IA** ao interpretar um relato curto. | Média | Médio | Classificação baseada em regras transparentes + confirmação explícita do que a IA alterou no quadro, permitindo ajuste manual imediato do responsável ou etapa no Kanban. |
| **R05** | **Sobrecarga silenciosa da coordenação** ao centralizar todas as tarefas administrativas. | Alta | Alto | Limite explícito de `12h/sem` e `3 tarefas ativas` visível para toda a coordenação, com sugestão automática de redistribuição em 1 clique. |

---

## 8. Critérios de Sucesso (KPIs)

- **Tempo poupado na gestão e envio de relatórios:** redução de ≥ 70% (~5h/semana liberadas para ação direta no território).
- **Saúde da equipe voluntária:** 100% dos voluntários mantidos dentro do teto de `≤ 12h/semana` e `≤ 3 tarefas ativas` após uso do rebalanceamento.
- **Pontualidade de entregas institucionais:** redução de atrasos em entregas com SLA `< 48h`.
- **Conformidade de privacidade:** 100% dos relatos externos verificados pela trava LGPD/ECA antes da cópia.
