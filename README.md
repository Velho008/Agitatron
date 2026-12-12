# CuidaSimples — IA Trabalhe Para Nós

> **Gestão visual de projetos sociais com alertas inteligentes, registro em 20 segundos e trava automática de privacidade LGPD/ECA.**
>
> Projeto desenvolvido pela equipe **Agitatron** para o **Hackathon PMI-DF — Edital Nº 01/2026 (Impacto Social: IA & Gestão de Projetos)**, resolvendo o **Desafio 03 (Gestão visual de projetos com alertas inteligentes)** em apoio à OSC parceira **Programa Quem Ama Cuida** (`@programaquemamacuida`, Recife/PE).

---

## 1. Conexão com o Programa Quem Ama Cuida

O **Programa Quem Ama Cuida** atua em territórios periféricos de Recife/PE atendendo aproximadamente **275 crianças, adolescentes e famílias** em três grandes eixos de transformação social:

1. **Educação Infantil (CECRE 2–5 anos):** acolhimento pedagógico, alimentação, acompanhamento diário e desenvolvimento integral na primeira infância.
2. **Cultura e Esporte:** oficinas de Ballet, Jiu-Jitsu, Capoeira, Musicalização Infantil e Teatro.
3. **Autonomia e Renda:** apoio psicossocial e qualificação profissional voltados a mulheres e famílias do território.

### Dores endereçadas
- Ausência de painel visual simples para acompanhar turmas, oficinas e prazos em tempo real.
- Tempo excessivo gasto pela coordenação digitando prestações de contas e relatórios manuais (~7h semanais).
- Dificuldade em antecipar atrasos, tarefas sem responsável e sobrecarga em voluntários/educadores.
- Comunicação fragmentada entre o dia a dia das oficinas, a comunidade local e os doadores/parceiros.

---

## 2. Arquitetura da Solução: "Entrada Única, Dupla Saída"

A filosofia do **CuidaSimples** é inverter a relação entre tecnologia e quem está na ponta: **a equipe não trabalha para alimentar o sistema; a IA trabalha para a equipe**.

```text
[ Entrada Única em Linguagem Natural — 20 segundos ]
  Ex.: "Concluímos a roda de capoeira com 24 crianças hoje.
        O João Pedro, 4 anos, faltou por gripe e precisamos comprar frutas para sexta."
                          │
                          ▼
     ┌─────────────────────────────────────────┐
     │   Motor Híbrido de IA (/api/ai)         │
     │   • Gemini / OpenAI (opcional via env)  │
     │   • Fallback Determinístico Offline     │
     │   • Trava Obrigatória LGPD / ECA        │
     └────────────────────┬────────────────────┘
                          │
          ┌───────────────┴───────────────┐
          ▼                               ▼
[ Saída 1: Gestão Interna Visual ]   [ Saída 2: Compartilhamento em 1 Clique ]
• Atualiza quadro Kanban por eixo    • Card/Texto WhatsApp & Instagram comunitário
• Cria pendências automaticamente    • Boletim Executivo p/ Doadores & Parceiros
• Soma atendimentos nos KPIs         • Selo e auditoria de dados protegidos (LGPD)
• Dispara alertas e rebalanceia em 1 clique
```

### Funcionamento 100% Offline / Zero Custo de Avaliação
- **Sem banco externo obrigatório:** o estado inicia a partir da base 100% sintética em `src/data/syntheticData.ts` e persiste localmente em `localStorage`, com botão **"Resetar Demo"** no cabeçalho.
- **IA Híbrida Resiliente:** a rota `POST /api/ai` usa `GEMINI_API_KEY` ou `OPENAI_API_KEY` caso configuradas em `.env.local`, mas conta com um **motor inteligente determinístico em TypeScript** (`src/lib/aiEngine.ts` + `src/lib/lgpd.ts`) que garante funcionamento integral sem internet ou chaves pagas durante a avaliação da banca.

---

## 3. Como Rodar Localmente

### Pré-requisitos
- Node.js 18+ (testado em Node.js 24)
- npm 9+

### Execução Rápida
```bash
npm install
npm run dev
```

Acesse **[http://localhost:3000](http://localhost:3000)** no navegador.

### Validação de Build e Tipagem
```bash
npm run typecheck
npm run build
```

### (Opcional) Ativar LLM Externo e Envio Real de E-mails PDF
Caso deseje testar com API externa (não obrigatório — tudo funciona 100% offline por padrão):
```bash
cp .env.example .env.local
# Opcional para IA generativa: GEMINI_API_KEY ou OPENAI_API_KEY
# Opcional para envio real de PDF por e-mail: RESEND_API_KEY e REPORT_FROM_EMAIL
```

---

## 4. Regras de Negócio e Conformidade

| Regra | Parâmetro / Comportamento |
| :--- | :--- |
| **Teto Saudável por Voluntário** | Máximo de **12 horas/semana** e **3 tarefas ativas** simultâneas (`A Fazer` + `Em Andamento`). |
| **Alerta de Sobrecarga** | Acionado automaticamente acima de `12h/semana` ou `> 3 tarefas ativas`, com ação de **Rebalanceamento Inteligente em 1 Clique**. |
| **SLA de Prazo Crítico** | Alerta automático para qualquer tarefa não concluída com vencimento **< 48 horas** ou em atraso. |
| **Detecção de Tarefa Órfã** | Alerta imediato para qualquer atividade sem responsável atribuído, com sugestão automática do voluntário com maior afinidade e menor carga. |
| **Trava LGPD / ECA** | Sanitização automática de nomes próprios de menores/beneficiários, idades infantis, dados clínicos/de saúde, CPFs, telefones e endereços antes de salvar logs públicos ou exibir/copiar textos de compartilhamento. |
| **100% Dados Sintéticos** | Todos os voluntários, registros e números individuais são fictícios; os 275 beneficiários refletem apenas a escala agregada pública da OSC. |

---

## 5. Estrutura do Repositório e Entregáveis Obrigatórios

```text
.
├── README.md                        # Visão geral, arquitetura e instruções
├── GEMINI.md                        # Diretrizes de governança para agentes de IA
├── docs/
│   ├── charter.md                   # Project Charter (PMI-DF)
│   ├── spec.md                      # Especificação Funcional com BDD (RF01–RF05)
│   └── prompts.md                   # Log auditável de engenharia de prompts (100% IA)
├── src/
│   ├── app/
│   │   ├── api/ai/route.ts          # Endpoint híbrido (Gemini/OpenAI + fallback local)
│   │   ├── globals.css              # Estilos globais acessíveis
│   │   ├── layout.tsx               # Layout raiz Next.js App Router
│   │   └── page.tsx                 # Página principal do CuidaSimples
│   ├── components/
│   │   ├── CuidaSimplesApp.tsx      # Orquestrador de estado + localStorage
│   │   ├── HeaderKpis.tsx           # Cabeçalho, selo LGPD, Reset Demo e 4 KPIs
│   │   ├── CriticalAlertsBanner.tsx # Faixa proativa de alertas com ação em 1 clique
│   │   ├── QuickLogCard.tsx         # Entrada única "IA Trabalhe Para Nós" (20s)
│   │   ├── VolunteerLoadBar.tsx     # Medidor visual de carga horária dos voluntários
│   │   ├── KanbanBoard.tsx          # Quadro visual simplificado por eixo
│   │   └── ShareImpactModal.tsx     # Dupla saída (WhatsApp/IG + Boletim) + auditoria LGPD
│   ├── data/
│   │   └── syntheticData.ts         # Base 100% sintética (5 voluntários, 9 tarefas, 275 beneficiários)
│   ├── lib/
│   │   ├── lgpd.ts                  # Motor determinístico de anonimização LGPD/ECA
│   │   └── aiEngine.ts              # Motor de IA (Quick Log, Alertas, Rebalanceamento, Relatórios)
│   └── types/
│       └── cuidasimples.ts          # Tipagens TypeScript estritas do domínio
└── .env.example                     # Exemplo de variáveis opcionais de LLM
```

---

## 6. Créditos — Equipe Agitatron

Desenvolvido pela equipe **Agitatron** para o **Hackathon PMI-DF (Edital Nº 01/2026 — Impacto Social: IA & Gestão de Projetos)**, em conformidade integral com as diretrizes de **100% código gerado por IA** (auditável em `docs/prompts.md`) e **100% dados sintéticos (LGPD/ECA)**.
