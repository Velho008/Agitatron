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
