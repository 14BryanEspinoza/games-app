import type { GameId, Outcome } from '@models/game';
import { emptyArcadeStats, emptyGameStats } from '@models/score';
import type { ArcadeStats, GameStats } from '@models/score';

export const createStatsState = (): ArcadeStats => emptyArcadeStats();

export type StatsAction =
  | {
      type: 'stats/record';
      gameId: GameId;
      outcome: Outcome;
      score?: number;
    }
  | { type: 'stats/reset-game'; gameId: GameId }
  | { type: 'stats/reset' };

const recordOutcome = (
  stats: GameStats,
  outcome: Outcome,
  score?: number,
): GameStats => {
  const currentStreak = outcome === 'win' ? stats.currentStreak + 1 : 0;

  return {
    played: stats.played + 1,
    wins: stats.wins + (outcome === 'win' ? 1 : 0),
    losses: stats.losses + (outcome === 'loss' ? 1 : 0),
    draws: stats.draws + (outcome === 'draw' ? 1 : 0),
    bestStreak: Math.max(stats.bestStreak, currentStreak),
    currentStreak,
    bestScore: Math.max(stats.bestScore, score ?? 0),
  };
};

export const statsReducer = (
  state: ArcadeStats,
  action: StatsAction,
): ArcadeStats => {
  switch (action.type) {
    case 'stats/record':
      return {
        ...state,
        games: {
          ...state.games,
          [action.gameId]: recordOutcome(
            state.games[action.gameId],
            action.outcome,
            action.score,
          ),
        },
      };

    case 'stats/reset-game':
      return {
        ...state,
        games: {
          ...state.games,
          [action.gameId]: emptyGameStats(),
        },
      };

    case 'stats/reset':
      return createStatsState();

    default: {
      const exhaustive: never = action;

      return exhaustive;
    }
  }
};
