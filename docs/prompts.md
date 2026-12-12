# Registro de Engenharia de Prompts — CuidaSimples (Auditoria PMI-DF)

> **Conformidade com o Edital Nº 01/2026 (Hackathon PMI-DF — Impacto Social: IA & Gestão de Projetos):**
> Todo código-fonte, documentação, dados sintéticos e configurações deste repositório foram gerados **100% por Inteligência Artificial**. Este arquivo mantém o histórico transparente e auditável de cada prompt utilizado pela equipe **Agitatron**.

---

## Prompt #01 — Arquitetura Completa, Documentação PMI-DF e Geração do MVP Funcional

- **Data / Hora:** 2026-12-12 (Sessão inicial do Hackathon)
- **Responsável (Equipe Agitatron):** Coordenação de Arquitetura & Produto
- **Modelo / Agente Utilizado:** Antigravity (Engenheiro de Software Sênior & Arquiteto de Soluções de IA)
- **Objetivo:** Criar toda a fundação do repositório **CuidaSimples — IA Trabalhe Para Nós** para o **Desafio 03** (OSC parceira **Programa Quem Ama Cuida**, Recife/PE), contemplando governança PMI-DF (`README.md`, `GEMINI.md`, `docs/charter.md`, `docs/spec.md`, `docs/prompts.md`), base 100% sintética, motor híbrido de IA com fallback offline + trava LGPD/ECA e interface mobile-first em Next.js App Router + TypeScript + Tailwind CSS + Lucide Icons.

### Prompt Utilizado (Resumo Integral do Prompt Master)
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

### Artefatos Gerados
- **Configuração:** `package.json`, `tsconfig.json`, `next.config.ts`, `tailwind.config.ts`, `postcss.config.mjs`, `.gitignore`, `.env.example`.
- **Documentação & Governança:** `README.md`, `GEMINI.md`, `docs/charter.md`, `docs/spec.md`, `docs/prompts.md`.
- **Domínio, Dados Sintéticos e IA:** `src/types/cuidasimples.ts`, `src/data/syntheticData.ts`, `src/lib/lgpd.ts`, `src/lib/aiEngine.ts`, `src/app/api/ai/route.ts`.
- **Interface Web (Next.js App Router):** `src/app/layout.tsx`, `src/app/globals.css`, `src/app/page.tsx`, `src/components/CuidaSimplesApp.tsx`, `src/components/HeaderKpis.tsx`, `src/components/CriticalAlertsBanner.tsx`, `src/components/QuickLogCard.tsx`, `src/components/VolunteerLoadBar.tsx`, `src/components/KanbanBoard.tsx`, `src/components/ShareImpactModal.tsx`.

### Decisões Técnicas Relevantes
1. **Sanitização LGPD/ECA pré e pós-IA:** `sanitizeLGPD()` roda antes de qualquer envio a provedor externo (impedindo vazamento de PII para APIs de terceiros) e novamente antes de exibir/copiar saídas externas.
2. **Prazos dinâmicos relativos:** os prazos da base sintética são calculados relativamente ao timestamp de inicialização, garantindo que o alerta `< 48h` apareça de forma determinística independentemente da data em que a banca avaliar o projeto.
3. **Cálculo dinâmico de sobrecarga:** horas semanais e número de tarefas ativas de cada voluntário derivam diretamente das tarefas não concluídas, garantindo coerência matemática imediata ao rebalancear ou concluir atividades.

### Validação Executada
- `npm install` (instalação limpa de todas as dependências).
- `npm run typecheck` (`tsc --noEmit` sem erros).
- `npm run build` (build de produção Next.js aprovado sem erros).

---

## Prompt #02 — Exportação de Relatórios em PDF e Envio por E-mail (RF06–RF07)

- **Data / Hora:** 2026-12-12 11:20
- **Responsável (Equipe Agitatron):** Renato
- **Modelo / Agente Utilizado:** Antigravity
- **Objetivo:** Implementar exportação em PDF dos relatórios de impacto (RF06) e envio por e-mail com anexo PDF para voluntários e/ou organizações externas (RF07) na branch `feat/pdf-email-reports`, preservando 100% dados sintéticos, funcionamento offline e trava obrigatória LGPD/ECA.

### Prompt Utilizado
```text
crie uma banch e implemente a solucao  em uma nova branch
```

### Artefatos Criados ou Modificados
- `package.json`, `package-lock.json` — Adicionada dependência `pdf-lib`.
- `.env.example` — Variáveis opcionais `RESEND_API_KEY` e `REPORT_FROM_EMAIL`.
- `src/types/cuidasimples.ts`, `src/data/syntheticData.ts` — E-mails sintéticos para voluntários e organizações externas parceiras + tipos de PDF/e-mail.
- `src/lib/pdfGenerator.ts` — Gerador de PDF estruturado com `pdf-lib` e sanitização obrigatória `sanitizeLGPD()`.
- `src/app/api/reports/pdf/route.ts` — Endpoint `POST /api/reports/pdf` para download de PDF.
- `src/app/api/reports/send/route.ts` — Endpoint `POST /api/reports/send` híbrido (Resend REST API + fallback simulado offline).
- `src/components/SendReportEmailPanel.tsx`, `src/components/ShareImpactModal.tsx`, `src/components/CuidaSimplesApp.tsx` — Interface de download de PDF e envio por e-mail.
- `docs/spec.md`, `README.md`, `docs/prompts.md`, `docs/prompts_renato.md` — Atualização de especificação e auditoria.

### Validação Executada
- [x] `npm run typecheck` aprovado
- [x] `npm run build` aprovado
- [x] Conformidade 100% dados sintéticos e trava LGPD/ECA verificada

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

### Artefatos Criados ou Modificados
- `caminho/do/arquivo.ts` — [Resumo da mudança]

### Validação Executada
- [ ] `npm run typecheck` aprovado
- [ ] `npm run build` aprovado
- [ ] Conformidade 100% dados sintéticos e trava LGPD/ECA verificada
```
