import type { GameId, Outcome } from '@models/game';

export const DAILY_GAME_IDS: readonly GameId[] = [
  'rps-classic',
  'rps-advanced',
  'hangman',
  'maze',
];

export interface DailyResult {
  outcome: Outcome;
  score: number;
}

export interface DailyRecord {
  date: string;
  results: Partial<Record<GameId, DailyResult>>;
}

export const getDailyKey = (date: Date = new Date()): string => {
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, '0');
  const day = String(date.getDate()).padStart(2, '0');

  return `${year}-${month}-${day}`;
};

export const getTodayKey = (): string => getDailyKey();

export const getDailySeed = (date: Date = new Date()): number =>
  Number(getDailyKey(date).replaceAll('-', ''));

export const emptyDailyRecord = (date: string): DailyRecord => ({
  date,
  results: {},
});

export const formatDailyDate = (date: string): string => {
  const parsed = new Date(`${date}T00:00:00`);

  return parsed.toLocaleDateString('es-NI', {
    weekday: 'long',
    day: 'numeric',
    month: 'long',
  });
};
