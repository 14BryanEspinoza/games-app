import { emptyDailyRecord, getTodayKey } from '@models/daily';
import type { DailyRecord, DailyResult } from '@models/daily';
import type { GameId } from '@models/game';
import { storedDailySchema } from '@models/schema';

export const DAILY_STORAGE_KEY = 'games-app/daily:v1';

export const readDaily = (dateKey: string = getTodayKey()): DailyRecord => {
  try {
    const raw = localStorage.getItem(DAILY_STORAGE_KEY);

    if (raw === null) return emptyDailyRecord(dateKey);

    const parsed = storedDailySchema.safeParse(JSON.parse(raw));

    if (!parsed.success || parsed.data.record.date !== dateKey) {
      return emptyDailyRecord(dateKey);
    }

    return parsed.data.record;
  } catch {
    return emptyDailyRecord(dateKey);
  }
};

export const saveDaily = (record: DailyRecord): boolean => {
  try {
    localStorage.setItem(
      DAILY_STORAGE_KEY,
      JSON.stringify({ version: 1, record }),
    );

    return true;
  } catch {
    return false;
  }
};

export const recordDailyResult = (
  gameId: GameId,
  result: DailyResult,
  dateKey: string = getTodayKey(),
): DailyRecord => {
  const current = readDaily(dateKey);
  const next: DailyRecord = {
    ...current,
    results: { ...current.results, [gameId]: result },
  };

  saveDaily(next);

  return next;
};
