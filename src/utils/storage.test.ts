import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import type { ArcadeStats, GameStats } from '@models/score';
import {
  clearStats,
  decodeStats,
  encodeStats,
  loadStats,
  saveStats,
  STATS_STORAGE_KEY,
} from '@utils/storage';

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

const sampleStats = (): ArcadeStats => ({
  games: {
    'rps-classic': makeStats({ played: 3, wins: 2, losses: 1, bestStreak: 2 }),
    'rps-advanced': makeStats(),
    hangman: makeStats({
      played: 1,
      wins: 1,
      bestStreak: 1,
      currentStreak: 1,
      bestScore: 100,
    }),
    maze: makeStats({ played: 2, draws: 2 }),
  },
});

beforeEach(() => {
  localStorage.clear();
});

afterEach(() => {
  vi.restoreAllMocks();
});

describe('storage', () => {
  it('exposes the versioned key', () => {
    expect(STATS_STORAGE_KEY).toBe('games-app/stats:v1');
  });

  it('round-trips the stats through localStorage', () => {
    const stats = sampleStats();

    expect(saveStats(stats)).toBe(true);
    expect(
      JSON.parse(localStorage.getItem(STATS_STORAGE_KEY) ?? 'null'),
    ).toEqual({ version: 1, stats });
    expect(loadStats()).toEqual({ status: 'ok', stats });
  });

  it('encodes a versioned payload with two-space indentation', () => {
    const stats = sampleStats();
    const raw = encodeStats(stats);

    expect(raw).toBe(JSON.stringify({ version: 1, stats }, null, 2));
    expect(decodeStats(raw)).toEqual({ ok: true, stats });
  });

  it('accepts a legacy bare stats payload', () => {
    const stats = sampleStats();
    const raw = JSON.stringify(stats);

    localStorage.setItem(STATS_STORAGE_KEY, raw);

    expect(decodeStats(raw)).toEqual({ ok: true, stats });
    expect(loadStats()).toEqual({ status: 'ok', stats });
  });

  it('fills bestScore with zero for a phase-1 payload', () => {
    const legacy = {
      version: 1,
      stats: {
        games: {
          'rps-classic': {
            played: 3,
            wins: 2,
            losses: 1,
            draws: 0,
            bestStreak: 2,
            currentStreak: 0,
          },
          'rps-advanced': {
            played: 0,
            wins: 0,
            losses: 0,
            draws: 0,
            bestStreak: 0,
            currentStreak: 0,
          },
          hangman: {
            played: 1,
            wins: 1,
            losses: 0,
            draws: 0,
            bestStreak: 1,
            currentStreak: 1,
          },
          maze: {
            played: 2,
            wins: 0,
            losses: 0,
            draws: 2,
            bestStreak: 0,
            currentStreak: 0,
          },
        },
      },
    };
    const expected: ArcadeStats = {
      games: {
        'rps-classic': {
          ...legacy.stats.games['rps-classic'],
          bestScore: 0,
        },
        'rps-advanced': {
          ...legacy.stats.games['rps-advanced'],
          bestScore: 0,
        },
        hangman: { ...legacy.stats.games.hangman, bestScore: 0 },
        maze: { ...legacy.stats.games.maze, bestScore: 0 },
      },
    };
    const raw = JSON.stringify(legacy);

    expect(decodeStats(raw)).toEqual({ ok: true, stats: expected });

    localStorage.setItem(STATS_STORAGE_KEY, raw);

    expect(loadStats()).toEqual({ status: 'ok', stats: expected });
  });

  it('returns empty when nothing is stored', () => {
    expect(loadStats()).toEqual({ status: 'empty' });
  });

  it('reports corrupt data for invalid JSON', () => {
    localStorage.setItem(STATS_STORAGE_KEY, '{not-json');

    expect(decodeStats('{not-json')).toEqual({
      ok: false,
      reason: 'invalid-payload',
    });
    expect(loadStats()).toEqual({ status: 'corrupt' });
  });

  it('rejects an unknown version', () => {
    const raw = JSON.stringify({ version: 2, stats: sampleStats() });

    expect(decodeStats(raw)).toEqual({ ok: false, reason: 'invalid-payload' });

    localStorage.setItem(STATS_STORAGE_KEY, raw);

    expect(loadStats()).toEqual({ status: 'corrupt' });
  });

  it('rejects schema-invalid stats', () => {
    const stats = sampleStats();

    stats.games.hangman.wins = -1;

    const raw = JSON.stringify({ version: 1, stats });

    expect(decodeStats(raw)).toEqual({ ok: false, reason: 'invalid-payload' });

    localStorage.setItem(STATS_STORAGE_KEY, raw);

    expect(loadStats()).toEqual({ status: 'corrupt' });
  });

  it('returns unavailable when localStorage cannot be read', () => {
    vi.spyOn(Storage.prototype, 'getItem').mockImplementation(() => {
      throw new Error('access denied');
    });

    expect(loadStats()).toEqual({ status: 'unavailable' });
  });

  it('returns false when localStorage cannot be written', () => {
    vi.spyOn(Storage.prototype, 'setItem').mockImplementation(() => {
      throw new Error('quota exceeded');
    });

    expect(saveStats(sampleStats())).toBe(false);
  });

  it('clears the stored key and swallows removal errors', () => {
    localStorage.setItem(STATS_STORAGE_KEY, encodeStats(sampleStats()));

    clearStats();

    expect(localStorage.getItem(STATS_STORAGE_KEY)).toBeNull();

    vi.spyOn(Storage.prototype, 'removeItem').mockImplementation(() => {
      throw new Error('access denied');
    });

    expect(() => clearStats()).not.toThrow();
  });
});
