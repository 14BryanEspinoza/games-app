import { describe, expect, it } from 'vitest';
import type { ArcadeStats } from '@models/score';
import {
  createStatsState,
  statsReducer,
  type StatsAction,
} from '@reducers/statsReducer';

describe('createStatsState', () => {
  it('starts every game with zeroed counters', () => {
    const state = createStatsState();

    for (const gameId of Object.keys(
      state.games,
    ) as (keyof typeof state.games)[]) {
      expect(state.games[gameId]).toEqual({
        played: 0,
        wins: 0,
        losses: 0,
        draws: 0,
        bestStreak: 0,
        currentStreak: 0,
        bestScore: 0,
      });
    }

    expect(Object.keys(state.games)).toEqual([
      'rps-classic',
      'rps-advanced',
      'hangman',
      'maze',
    ]);
  });

  it('returns independent game records on each call', () => {
    const first = createStatsState();
    const second = createStatsState();

    expect(first.games.maze).not.toBe(second.games.maze);
  });
});

describe('statsReducer', () => {
  describe('stats/record', () => {
    it('records a win and grows the streak', () => {
      const state = createStatsState();

      const next = statsReducer(state, {
        type: 'stats/record',
        gameId: 'rps-classic',
        outcome: 'win',
      });

      expect(next).not.toBe(state);
      expect(next.games['rps-classic']).toEqual({
        played: 1,
        wins: 1,
        losses: 0,
        draws: 0,
        bestStreak: 1,
        currentStreak: 1,
        bestScore: 0,
      });
    });

    it('records a loss and resets the streak', () => {
      const state: ArcadeStats = {
        ...createStatsState(),
        games: {
          ...createStatsState().games,
          hangman: {
            played: 2,
            wins: 2,
            losses: 0,
            draws: 0,
            bestStreak: 2,
            currentStreak: 2,
            bestScore: 0,
          },
        },
      };

      const next = statsReducer(state, {
        type: 'stats/record',
        gameId: 'hangman',
        outcome: 'loss',
      });

      expect(next.games.hangman).toEqual({
        played: 3,
        wins: 2,
        losses: 1,
        draws: 0,
        bestStreak: 2,
        currentStreak: 0,
        bestScore: 0,
      });
    });

    it('records a draw and resets the streak', () => {
      const state = statsReducer(
        statsReducer(createStatsState(), {
          type: 'stats/record',
          gameId: 'maze',
          outcome: 'win',
        }),
        { type: 'stats/record', gameId: 'maze', outcome: 'draw' },
      );

      expect(state.games.maze).toEqual({
        played: 2,
        wins: 1,
        losses: 0,
        draws: 1,
        bestStreak: 1,
        currentStreak: 0,
        bestScore: 0,
      });
    });

    it('keeps the best streak across wins and a later loss', () => {
      let state = createStatsState();

      for (let index = 0; index < 3; index += 1) {
        state = statsReducer(state, {
          type: 'stats/record',
          gameId: 'rps-advanced',
          outcome: 'win',
        });
      }

      state = statsReducer(state, {
        type: 'stats/record',
        gameId: 'rps-advanced',
        outcome: 'loss',
      });

      expect(state.games['rps-advanced']).toEqual({
        played: 4,
        wins: 3,
        losses: 1,
        draws: 0,
        bestStreak: 3,
        currentStreak: 0,
        bestScore: 0,
      });
    });

    it('raises bestScore when a win carries a higher score', () => {
      const next = statsReducer(createStatsState(), {
        type: 'stats/record',
        gameId: 'hangman',
        outcome: 'win',
        score: 100,
      });

      expect(next.games.hangman.bestScore).toBe(100);
    });

    it('keeps the previous best when a lower score arrives', () => {
      const state = statsReducer(createStatsState(), {
        type: 'stats/record',
        gameId: 'hangman',
        outcome: 'win',
        score: 100,
      });

      const next = statsReducer(state, {
        type: 'stats/record',
        gameId: 'hangman',
        outcome: 'win',
        score: 40,
      });

      expect(next.games.hangman.bestScore).toBe(100);
    });

    it('keeps bestScore untouched on a loss with a score', () => {
      const state = statsReducer(createStatsState(), {
        type: 'stats/record',
        gameId: 'hangman',
        outcome: 'win',
        score: 100,
      });

      const next = statsReducer(state, {
        type: 'stats/record',
        gameId: 'hangman',
        outcome: 'loss',
        score: 20,
      });

      expect(next.games.hangman).toMatchObject({
        played: 2,
        wins: 1,
        losses: 1,
        bestScore: 100,
      });
    });

    it('leaves every other game entry untouched by identity', () => {
      const state = createStatsState();

      const next = statsReducer(state, {
        type: 'stats/record',
        gameId: 'hangman',
        outcome: 'win',
      });

      expect(next.games['rps-classic']).toBe(state.games['rps-classic']);
      expect(next.games['rps-advanced']).toBe(state.games['rps-advanced']);
      expect(next.games.maze).toBe(state.games.maze);
      expect(next.games.hangman).not.toBe(state.games.hangman);
    });

    it('does not mutate the previous state', () => {
      const state = createStatsState();

      statsReducer(state, {
        type: 'stats/record',
        gameId: 'maze',
        outcome: 'win',
      });

      expect(state.games.maze.played).toBe(0);
      expect(state.games.maze.wins).toBe(0);
    });
  });

  describe('stats/reset', () => {
    it('returns a fresh zeroed state', () => {
      const played = statsReducer(createStatsState(), {
        type: 'stats/record',
        gameId: 'rps-classic',
        outcome: 'win',
      });

      expect(statsReducer(played, { type: 'stats/reset' })).toEqual(
        createStatsState(),
      );
    });
  });

  describe('stats/reset-game', () => {
    it('clears only the requested game', () => {
      let state = statsReducer(createStatsState(), {
        type: 'stats/record',
        gameId: 'hangman',
        outcome: 'win',
        score: 100,
      });

      state = statsReducer(state, {
        type: 'stats/record',
        gameId: 'maze',
        outcome: 'win',
      });

      const next = statsReducer(state, {
        type: 'stats/reset-game',
        gameId: 'hangman',
      });

      expect(next.games.hangman).toEqual({
        played: 0,
        wins: 0,
        losses: 0,
        draws: 0,
        bestStreak: 0,
        currentStreak: 0,
        bestScore: 0,
      });
      expect(next.games.maze).toBe(state.games.maze);
      expect(next.games['rps-classic']).toBe(state.games['rps-classic']);
      expect(next.games['rps-advanced']).toBe(state.games['rps-advanced']);
    });
  });

  it('falls through to the exhaustiveness guard for unknown actions', () => {
    const state = createStatsState();
    const unknown = { type: 'stats/unknown' } as unknown as StatsAction;

    expect(statsReducer(state, unknown)).toBe(unknown);
  });
});
