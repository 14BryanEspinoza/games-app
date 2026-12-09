import { createContext, useContext } from 'react';
import type { GameId, Outcome } from '@models/game';
import type { ArcadeStats } from '@models/score';
import type { StatsLoadResult } from '@utils/storage';

export type StatsLoadStatus = StatsLoadResult['status'];

export interface StatsContextValue {
  stats: ArcadeStats;
  status: StatsLoadStatus;
  record: (gameId: GameId, outcome: Outcome, score?: number) => void;
  reset: () => void;
  resetGame: (gameId: GameId) => void;
}

export const StatsContext = createContext<StatsContextValue | null>(null);

export const useStats = (): StatsContextValue => {
  const context = useContext(StatsContext);

  if (!context) {
    throw new Error('useStats must be used within a StatsProvider');
  }

  return context;
};
