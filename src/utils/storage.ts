import { arcadeStatsSchema, storedStatsSchema } from '@models/schema';
import type { ArcadeStats, StoredStats } from '@models/score';

export const STATS_STORAGE_KEY = 'games-app/stats:v1';

export type StatsDecodeResult =
  { ok: true; stats: ArcadeStats } | { ok: false; reason: 'invalid-payload' };

export type StatsLoadResult =
  | { status: 'empty' }
  | { status: 'ok'; stats: ArcadeStats }
  | { status: 'corrupt' }
  | { status: 'unavailable' };

export const decodeStats = (raw: string): StatsDecodeResult => {
  try {
    const parsed: unknown = JSON.parse(raw);
    const stored = storedStatsSchema.safeParse(parsed);

    if (stored.success) {
      return { ok: true, stats: stored.data.stats };
    }

    const legacy = arcadeStatsSchema.safeParse(parsed);

    if (legacy.success) {
      return { ok: true, stats: legacy.data };
    }

    return { ok: false, reason: 'invalid-payload' };
  } catch {
    return { ok: false, reason: 'invalid-payload' };
  }
};

export const encodeStats = (stats: ArcadeStats): string => {
  const payload: StoredStats = { version: 1, stats };

  return JSON.stringify(payload, null, 2);
};

export const loadStats = (): StatsLoadResult => {
  let raw: string | null;

  try {
    raw = localStorage.getItem(STATS_STORAGE_KEY);
  } catch {
    return { status: 'unavailable' };
  }

  if (raw === null) return { status: 'empty' };

  const decoded = decodeStats(raw);

  return decoded.ok
    ? { status: 'ok', stats: decoded.stats }
    : { status: 'corrupt' };
};

export const saveStats = (stats: ArcadeStats): boolean => {
  try {
    localStorage.setItem(STATS_STORAGE_KEY, encodeStats(stats));

    return true;
  } catch {
    return false;
  }
};

export const clearStats = (): void => {
  try {
    localStorage.removeItem(STATS_STORAGE_KEY);
  } catch {
    // Storage can be unavailable; clearing is best-effort.
  }
};
