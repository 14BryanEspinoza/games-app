import { afterEach, describe, expect, it } from 'vitest';
import { getDailyKey, getDailySeed } from '@models/daily';
import { createDailyRandom } from '@utils/daily';
import {
  DAILY_STORAGE_KEY,
  readDaily,
  recordDailyResult,
} from '@utils/dailyStorage';

afterEach(() => {
  localStorage.clear();
});

describe('daily seed', () => {
  it('formats the local date as an ISO day', () => {
    expect(getDailyKey(new Date(2026, 0, 5))).toBe('2026-01-05');
    expect(getDailyKey(new Date(2026, 11, 31))).toBe('2026-12-31');
  });

  it('derives a numeric seed from the day', () => {
    expect(getDailySeed(new Date(2026, 0, 5))).toBe(20260105);
  });

  it('produces the same sequence for the same day', () => {
    const date = new Date(2026, 4, 20);
    const first = createDailyRandom(date);
    const second = createDailyRandom(date);

    expect(first()).toBe(second());
    expect(first()).toBe(second());
  });

  it('produces different sequences for different days', () => {
    const first = createDailyRandom(new Date(2026, 4, 20));
    const second = createDailyRandom(new Date(2026, 4, 21));

    expect(first()).not.toBe(second());
  });
});

describe('daily storage', () => {
  it('starts empty for a day without results', () => {
    expect(readDaily('2026-05-20')).toEqual({
      date: '2026-05-20',
      results: {},
    });
  });

  it('merges results for the same day', () => {
    recordDailyResult('hangman', { outcome: 'win', score: 100 }, '2026-05-20');
    recordDailyResult('maze', { outcome: 'win', score: 0 }, '2026-05-20');

    expect(readDaily('2026-05-20').results).toEqual({
      hangman: { outcome: 'win', score: 100 },
      maze: { outcome: 'win', score: 0 },
    });
  });

  it('starts over on a new day', () => {
    recordDailyResult('hangman', { outcome: 'win', score: 100 }, '2026-05-20');

    expect(readDaily('2026-05-21')).toEqual({
      date: '2026-05-21',
      results: {},
    });
  });

  it('ignores a corrupt payload', () => {
    localStorage.setItem(DAILY_STORAGE_KEY, '{not-json');

    expect(readDaily('2026-05-20')).toEqual({
      date: '2026-05-20',
      results: {},
    });
  });
});
