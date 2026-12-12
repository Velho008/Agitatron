import assert from 'node:assert/strict';
import { describe, it } from 'node:test';
import { createInitialAppState } from '../src/data/syntheticData';
import {
  EMPTY_PERIOD_MESSAGE,
  buildDeliveryRecords,
  computeAllGoalsProgress,
  computeGoalProgress,
  computeMonitoringSummary,
  createGoal,
  deleteGoal,
  updateGoal,
} from '../src/lib/goalsEngine';
import type { DeliveryRecord, Goal, Task } from '../src/types/cuidasimples';

describe('Módulo de Gestão de Metas & Monitoramento de Relatórios (SDD)', () => {
  const fixedNowMs = new Date(2026, 11, 12, 12, 0, 0).getTime();

  it('1. Criação de meta válida inicializa atual = 0, faltante = meta e status Em Andamento', () => {
    const initialGoals: Goal[] = [];
    const createRes = createGoal(
      initialGoals,
      {
        titulo: 'Oficinas de Educação Infantil de Dezembro',
        eixo: 'educacao_infantil',
        valor_alvo: 8,
        data_inicio: '2026-12-01',
        data_fim: '2026-12-31',
      },
      'gestor',
      fixedNowMs
    );

    assert.equal(createRes.ok, true);
    assert.equal(createRes.goals.length, 1);

    const createdGoal = createRes.goals[0];
    const progress = computeGoalProgress(createdGoal, [], fixedNowMs);

    assert.equal(progress.atual, 0);
    assert.equal(progress.meta, 8);
    assert.equal(progress.faltante, 8);
    assert.equal(progress.excedente, 0);
    assert.equal(progress.progressoPercentual, 0);
    assert.equal(progress.progressoBarra, 0);
    assert.equal(progress.status, 'Em Andamento');
  });

  it('2. Meta batida com excedente (atual > meta -> faltante = 0, status Meta Batida e barra limitada em 100%)', () => {
    const createRes = createGoal(
      [],
      {
        titulo: 'Atendimentos Culturais da Quinzena',
        eixo: 'cultura_esporte',
        valor_alvo: 50,
        data_inicio: '2026-12-01',
        data_fim: '2026-12-15',
        unidade: 'atendimentos',
      },
      'gestor',
      fixedNowMs
    );
    assert.equal(createRes.ok, true);
    const goal = createRes.goals[0];

    const completedTasks: Task[] = [
      {
        id: 't-1',
        titulo: 'Oficina de Ballet',
        descricao: 'Atividade sintética concluída',
        eixo: 'cultura_esporte',
        prioridade: 'Média',
        status: 'concluido',
        responsavelId: 'vol-beatriz',
        horasEstimadas: 3,
        prazoISO: new Date(2026, 11, 10, 18, 0, 0).toISOString(),
        beneficiariosImpactados: 34,
        ultimaAtualizacao: new Date(2026, 11, 10, 15, 0, 0).toISOString(),
        concluidoEmISO: new Date(2026, 11, 10, 15, 0, 0).toISOString(),
      },
      {
        id: 't-2',
        titulo: 'Roda de Capoeira',
        descricao: 'Atividade sintética concluída',
        eixo: 'cultura_esporte',
        prioridade: 'Média',
        status: 'concluido',
        responsavelId: 'vol-carlos',
        horasEstimadas: 4,
        prazoISO: new Date(2026, 11, 12, 18, 0, 0).toISOString(),
        beneficiariosImpactados: 31,
        ultimaAtualizacao: new Date(2026, 11, 12, 11, 0, 0).toISOString(),
        concluidoEmISO: new Date(2026, 11, 12, 11, 0, 0).toISOString(),
      },
      // Tarefa de outro eixo não deve contaminar a meta de Cultura e Esporte
      {
        id: 't-3',
        titulo: 'Turma CECRE 2-5 anos',
        descricao: 'Outro eixo',
        eixo: 'educacao_infantil',
        prioridade: 'Alta',
        status: 'concluido',
        responsavelId: 'vol-ana',
        horasEstimadas: 5,
        prazoISO: new Date(2026, 11, 12, 18, 0, 0).toISOString(),
        beneficiariosImpactados: 68,
        ultimaAtualizacao: new Date(2026, 11, 12, 10, 0, 0).toISOString(),
        concluidoEmISO: new Date(2026, 11, 12, 10, 0, 0).toISOString(),
      },
    ];

    const records = buildDeliveryRecords(completedTasks);
    const progress = computeGoalProgress(goal, records, fixedNowMs);

    // 34 + 31 = 65 > 50 (meta batida com excedente de 15)
    assert.equal(progress.atual, 65);
    assert.equal(progress.meta, 50);
    assert.equal(progress.faltante, 0);
    assert.equal(progress.excedente, 15);
    assert.equal(progress.progressoPercentual, 130);
    assert.equal(progress.progressoBarra, 100);
    assert.equal(progress.status, 'Meta Batida');
  });

  it('3. Rejeição de meta inválida (0, negativa, data_fim < data_inicio ou perfil não-Gestor) preservando o estado anterior', () => {
    const validBaseRes = createGoal(
      [],
      {
        titulo: 'Meta Base Preservada',
        eixo: 'autonomia_renda',
        valor_alvo: 4,
        data_inicio: '2026-12-01',
        data_fim: '2026-12-30',
      },
      'gestor',
      fixedNowMs
    );
    assert.equal(validBaseRes.ok, true);
    const savedState = validBaseRes.goals;
    const snapshotCopy = structuredClone(savedState);

    // Caso 3a: valor_alvo = 0
    const zeroRes = createGoal(
      savedState,
      {
        titulo: 'Meta Zero Inválida',
        eixo: 'autonomia_renda',
        valor_alvo: 0,
        data_inicio: '2026-12-01',
        data_fim: '2026-12-30',
      },
      'gestor',
      fixedNowMs
    );
    assert.equal(zeroRes.ok, false);
    assert.ok(zeroRes.error.length > 0);
    assert.strictEqual(zeroRes.goals, savedState);
    assert.deepStrictEqual(savedState, snapshotCopy);

    // Caso 3b: valor_alvo negativo
    const negativeRes = createGoal(
      savedState,
      {
        titulo: 'Meta Negativa Inválida',
        eixo: 'educacao_infantil',
        valor_alvo: -5,
        data_inicio: '2026-12-01',
        data_fim: '2026-12-30',
      },
      'gestor',
      fixedNowMs
    );
    assert.equal(negativeRes.ok, false);
    assert.ok(negativeRes.error.length > 0);
    assert.strictEqual(negativeRes.goals, savedState);
    assert.deepStrictEqual(savedState, snapshotCopy);

    // Caso 3c: data_fim < data_inicio
    const invertedDatesRes = createGoal(
      savedState,
      {
        titulo: 'Meta Datas Invertidas',
        eixo: 'cultura_esporte',
        valor_alvo: 10,
        data_inicio: '2026-12-20',
        data_fim: '2026-12-05',
      },
      'gestor',
      fixedNowMs
    );
    assert.equal(invertedDatesRes.ok, false);
    assert.ok(invertedDatesRes.error.length > 0);
    assert.strictEqual(invertedDatesRes.goals, savedState);
    assert.deepStrictEqual(savedState, snapshotCopy);

    // Caso 3d: edição inválida e tentativa de mutação por perfil Voluntário
    const badUpdateRes = updateGoal(
      savedState,
      savedState[0].id,
      {
        titulo: 'Tentativa Inválida',
        eixo: 'autonomia_renda',
        valor_alvo: 0,
        data_inicio: '2026-12-01',
        data_fim: '2026-12-30',
      },
      'gestor',
      fixedNowMs
    );
    assert.equal(badUpdateRes.ok, false);
    assert.strictEqual(badUpdateRes.goals, savedState);

    const unauthorizedDeleteRes = deleteGoal(
      savedState,
      savedState[0].id,
      'voluntario'
    );
    assert.equal(unauthorizedDeleteRes.ok, false);
    assert.strictEqual(unauthorizedDeleteRes.goals, savedState);
    assert.deepStrictEqual(savedState, snapshotCopy);
  });

  it('4. Período vazio no painel de monitoramento retorna 0 entregas, 0% sem divisão por zero e mensagem explícita', () => {
    const records: DeliveryRecord[] = [
      {
        id: 'rec-1',
        titulo: 'Oficina de Dezembro',
        eixo: 'cultura_esporte',
        dataISO: new Date(2026, 11, 10, 14, 0, 0).toISOString(),
        prazoISO: new Date(2026, 11, 11, 18, 0, 0).toISOString(),
        noPrazo: true,
        entregas: 1,
        atendimentos: 34,
        origem: 'kanban',
      },
    ];

    // Filtra janeiro de 2027 (nenhuma entrega no período)
    const emptySummary = computeMonitoringSummary(records, [], {
      eixo: 'todos',
      dataInicio: '2027-01-01',
      dataFim: '2027-01-31',
    });

    assert.equal(emptySummary.totalEntregas, 0);
    assert.equal(emptySummary.totalAtendimentos, 0);
    assert.equal(emptySummary.taxaConclusaoNoPrazo, 0);
    assert.equal(Number.isNaN(emptySummary.taxaConclusaoNoPrazo), false);
    assert.equal(emptySummary.periodoVazio, true);
    assert.equal(emptySummary.mensagemPeriodoVazio, EMPTY_PERIOD_MESSAGE);
  });

  it('5. Alerta de desvio (>50% do prazo e <40% atingido) e inicialização sintética do Resetar Demo', () => {
    const state = createInitialAppState(fixedNowMs);
    assert.equal(state.userRole, 'gestor');
    assert.ok(state.goals.length >= 3);
    assert.ok(state.reportHistory.length >= 1);

    const records = buildDeliveryRecords(state.tasks, state.activityLogs);
    const allProgress = computeAllGoalsProgress(state.goals, records, fixedNowMs);

    const beaten = allProgress.find((gp) => gp.status === 'Meta Batida');
    const deviation = allProgress.find((gp) => gp.alertaDesvio);

    assert.ok(beaten, 'Cenário sintético deve iniciar com ao menos 1 Meta Batida');
    assert.equal(beaten.faltante, 0);
    assert.ok(
      deviation,
      'Cenário sintético deve demonstrar Alerta de Desvio para meta com >50% do prazo e <40% do alvo'
    );
  });
});
