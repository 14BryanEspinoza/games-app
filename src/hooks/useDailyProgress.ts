import { useCallback, useState } from 'react';
import { getTodayKey } from '@models/daily';
import type { DailyRecord } from '@models/daily';
import type { GameId, Outcome } from '@models/game';
import { readDaily, recordDailyResult } from '@utils/dailyStorage';

export interface UseDailyProgressResult {
  date: string;
  record: DailyRecord;
  recordResult: (gameId: GameId, outcome: Outcome, score?: number) => void;
}

export const useDailyProgress = (): UseDailyProgressResult => {
  const [date] = useState(getTodayKey);
  const [record, setRecord] = useState(() => readDaily(date));

  const recordResult = useCallback(
    (gameId: GameId, outcome: Outcome, score = 0) => {
      setRecord(recordDailyResult(gameId, { outcome, score }, date));
    },
    [date],
  );

  return { date, record, recordResult };
};
