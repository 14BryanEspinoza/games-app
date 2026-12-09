import { useEffect, useReducer, useState, type ReactNode } from 'react';
import type { GameId, Outcome } from '@models/game';
import { createStatsState, statsReducer } from '@reducers/statsReducer';
import { loadStats, saveStats } from '@utils/storage';
import { StatsContext } from './statsContext';

export const StatsProvider = ({ children }: { children: ReactNode }) => {
  const [loadResult] = useState(loadStats);
  const [stats, dispatch] = useReducer(statsReducer, loadResult, (result) =>
    result.status === 'ok' ? result.stats : createStatsState(),
  );

  useEffect(() => {
    if (loadResult.status === 'unavailable') return;

    saveStats(stats);
  }, [stats, loadResult.status]);

  const record = (gameId: GameId, outcome: Outcome, score?: number) => {
    dispatch({ type: 'stats/record', gameId, outcome, score });
  };

  const reset = () => {
    dispatch({ type: 'stats/reset' });
  };

  const resetGame = (gameId: GameId) => {
    dispatch({ type: 'stats/reset-game', gameId });
  };

  return (
    <StatsContext.Provider
      value={{ stats, status: loadResult.status, record, reset, resetGame }}
    >
      {children}
    </StatsContext.Provider>
  );
};
