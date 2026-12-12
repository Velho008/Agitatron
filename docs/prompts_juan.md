# Registro Individual de Engenharia de Prompts — Juan (Equipe Agitatron | CuidaSimples)

> **Conformidade com o Edital Nº 01/2026 (Hackathon PMI-DF — Impacto Social: IA & Gestão de Projetos):**
> Todo código-fonte, documentação, dados sintéticos e configurações deste repositório foram gerados **100% por Inteligência Artificial**. Este arquivo mantém o histórico cronológico, transparente e auditável de **todos os prompts utilizados e suas respectivas respostas da IA** pelo integrante **Juan** da equipe **Agitatron**.

---

## Prompt #01 — Módulo de Gestão de Metas & Monitoramento de Relatórios (SDD + Testes Automatizados)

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