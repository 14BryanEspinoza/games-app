import { describe, expect, it } from 'vitest';
import {
  arcadeStatsSchema,
  gameStatsSchema,
  storedStatsSchema,
} from '@models/schema';
import type { ArcadeStats, GameStats } from '@models/score';

const makeStats = (overrides: Partial<GameStats> = {}): GameStats => ({
  played: 0,
  wins: 0,
  losses: 0,
  draws: 0,
  bestStreak: 0,
  currentStreak: 0,
  bestScore: 0,
  ...overrides,
});

const makeArcadeStats = (): ArcadeStats => ({
  games: {
    'rps-classic': makeStats(),
    'rps-advanced': makeStats({ played: 2, wins: 2, bestStreak: 2 }),
    hangman: makeStats({ played: 5, wins: 1, losses: 4 }),
    maze: makeStats(),
  },
});

const expectIssues = (
  result:
    | { success: true }
    | { success: false; error: { issues: { message: string }[] } },
  expected: string[],
) => {
  if (result.success) throw new Error('Expected validation to fail');

  expect(result.error.issues.map((issue) => issue.message)).toEqual(expected);
};

describe('gameStatsSchema', () => {
  it('accepts a valid stats record', () => {
    const stats = makeStats({ played: 4, wins: 2, losses: 1, draws: 1 });

    expect(gameStatsSchema.parse(stats)).toEqual(stats);
  });

  it('rejects negative counters', () => {
    expectIssues(gameStatsSchema.safeParse(makeStats({ wins: -1 })), [
      'Las victorias no pueden ser negativas',
    ]);
    expectIssues(gameStatsSchema.safeParse(makeStats({ bestStreak: -3 })), [
      'La mejor racha no puede ser negativa',
    ]);
    expectIssues(gameStatsSchema.safeParse(makeStats({ bestScore: -2 })), [
      'El mejor puntaje no puede ser negativo',
    ]);
  });

  it('rejects fractional counters', () => {
    expectIssues(gameStatsSchema.safeParse(makeStats({ played: 1.5 })), [
      'Las partidas jugadas deben ser un número entero',
    ]);
  });

  it('rejects non-numeric counters', () => {
    expectIssues(gameStatsSchema.safeParse({ ...makeStats(), draws: '2' }), [
      'Los empates deben ser un número',
    ]);
  });

  it('rejects a partial record', () => {
    const { wins: _wins, ...partial } = makeStats();

    expect(gameStatsSchema.safeParse(partial).success).toBe(false);
  });
});

describe('arcadeStatsSchema', () => {
  it('accepts a record with all four games', () => {
    const stats = makeArcadeStats();

    expect(arcadeStatsSchema.parse(stats)).toEqual(stats);
  });

  it('rejects a record missing a game entry', () => {
    const stats = makeArcadeStats();
    const { maze: _maze, ...games } = stats.games;

    expect(arcadeStatsSchema.safeParse({ games }).success).toBe(false);
  });

  it('strips unknown game entries', () => {
    const stats = makeArcadeStats();

    const parsed = arcadeStatsSchema.parse({
      games: { ...stats.games, tetris: makeStats() },
    });

    expect(Object.keys(parsed.games)).toEqual([
      'rps-classic',
      'rps-advanced',
      'hangman',
      'maze',
    ]);
  });
});

describe('storedStatsSchema', () => {
  it('accepts the versioned payload', () => {
    const payload = { version: 1, stats: makeArcadeStats() };

    expect(storedStatsSchema.parse(payload)).toEqual(payload);
  });

  it('rejects an unknown version', () => {
    const result = storedStatsSchema.safeParse({
      version: 2,
      stats: makeArcadeStats(),
    });

    expect(result.success).toBe(false);
  });

  it('rejects a payload without stats', () => {
    expect(storedStatsSchema.safeParse({ version: 1 }).success).toBe(false);
  });
});
