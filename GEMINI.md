# GEMINI.md — Contexto e Governança para Agentes de IA

Este repositório pertence ao projeto **CuidaSimples — IA Trabalhe Para Nós**, desenvolvido pela equipe **Agitatron** no **Hackathon PMI-DF (Edital Nº 01/2026 — Impacto Social: IA & Gestão de Projetos)** para o **Desafio 03 (Gestão visual de projetos com alertas inteligentes)**, apoiando a OSC **Programa Quem Ama Cuida** (`@programaquemamacuida`, Recife/PE).

---

## 1. Regras Invioláveis do Edital (Obrigatório em Toda Iteração)

1. **100% Código Gerado por IA:**
   - Todo código-fonte, configuração, script, estilização e documentação deve ser produzido exclusivamente por agentes de IA sob direção de prompts.
   - **REGISTRO OBRIGATÓRIO:** Sempre que um novo prompt produzir ou alterar arquivos neste repositório, o agente DEVE acrescentar uma nova entrada numerada em `docs/prompts.md` seguindo o template existente, registrando data, objetivo, prompt utilizado, arquivos alterados e validação realizada.

2. **100% Dados Sintéticos (LGPD & ECA — Lei 13.709/2018 e Lei 8.069/1990):**
   - NUNCA inserir nomes reais de crianças, adolescentes, responsáveis, educadores, voluntários ou doadores.
   - NUNCA inserir CPFs, telefones, e-mails, endereços residenciais, prontuários ou fotos reais.
   - Todo dado de demonstração deve residir em `src/data/syntheticData.ts` usando exclusivamente personas fictícias (`Educadora Ana Clara`, `Prof. Marcos Vinícius`, `Voluntária Beatriz Lima`, `Mestre Carlos Eduardo`, `Assistente Social Fernanda Rocha`).

3. **Trava Automática de Anonimização LGPD/ECA:**
   - Toda entrada de linguagem natural em `QuickLog` e toda saída destinada a compartilhamento externo (`WhatsApp/Instagram` e `Boletim Executivo`) DEVE passar por `sanitizeLGPD()` em `src/lib/lgpd.ts`.
   - Mesmo quando um provedor de LLM externo (`GEMINI_API_KEY` ou `OPENAI_API_KEY`) estiver ativo na rota `/api/ai`, a sanitização determinística local permanece como **guardrail obrigatório pós-processamento**.
   - Dados bloqueados ou substituídos devem ser explicitados ao usuário em um indicador transparente de conformidade.

---

## 2. Regras de Negócio Parametrizadas

- **Escala da OSC:** ~275 beneficiários ativos distribuídos nos 3 eixos:
  1. `educacao_infantil` — Educação Infantil (CECRE 2–5 anos)
  2. `cultura_esporte` — Cultura e Esporte (Ballet, Jiu-Jitsu, Capoeira, Musicalização, Teatro)
  3. `autonomia_renda` — Autonomia e Renda (Apoio psicossocial e qualificação profissional de mulheres e famílias)
- **Teto Saudável de Voluntários:** `12 horas/semana` e `3 tarefas ativas` (`a_fazer` ou `em_andamento`). Acima disso, disparar alerta crítico de sobrecarga.
- **SLA de Prazo Crítico:** `< 48 horas` para o vencimento (ou atrasado) em tarefas não concluídas.
- **Tarefa Órfã:** qualquer tarefa não concluída com `responsavelId === null` dispara alerta de atribuição.
- **Rebalanceamento em 1 Clique:** priorizar voluntários com afinidade ao eixo da tarefa, menor carga horária semanal e que permaneçam dentro do teto saudável após receber a tarefa.

---

## 3. Padrões Técnicos e UX

- **Stack:** Next.js (App Router) + TypeScript (`strict: true`) + Tailwind CSS + Lucide Icons.
- **Execução Zero-Fricção:** `npm install && npm run dev` deve funcionar 100% offline sem variáveis de ambiente. Persistência em `localStorage` com botão de reset rápido (`Resetar Demo`).
- **Interface Acessível:** português brasileiro simples e acolhedor, botões grandes, zero jargão técnico de gestão de projetos (evitar termos como *burn-down*, *sprint*, *story points*, *backlog grooming*), alto contraste e layout mobile-first.
- **Validação Obrigatória:** antes de concluir qualquer alteração, rodar `npm run typecheck` e `npm run build` para garantir ausência total de erros de compilação ou tipagem.
