import type { GameId } from '@models/game';

export interface GameStats {
  played: number;
  wins: number;
  losses: number;
  draws: number;
  bestStreak: number;
  currentStreak: number;
  bestScore: number;
}

export interface ArcadeStats {
  games: Record<GameId, GameStats>;
}

export interface StoredStats {
  version: 1;
  stats: ArcadeStats;
}

export const emptyGameStats = (): GameStats => ({
  played: 0,
  wins: 0,
  losses: 0,
  draws: 0,
  bestStreak: 0,
  currentStreak: 0,
  bestScore: 0,
});

export const emptyArcadeStats = (): ArcadeStats => ({
  games: {
    'rps-classic': emptyGameStats(),
    'rps-advanced': emptyGameStats(),
    hangman: emptyGameStats(),
    maze: emptyGameStats(),
  },
});
