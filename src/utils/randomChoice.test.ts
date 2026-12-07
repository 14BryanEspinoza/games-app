import { afterEach, describe, expect, it, vi } from 'vitest';
import { createSeededRandom, pickRandom } from '@utils/randomChoice';

afterEach(() => {
  vi.restoreAllMocks();
});

describe('pickRandom', () => {
  it('throws a RangeError for an empty list', () => {
    expect(() => pickRandom([])).toThrow(RangeError);
    expect(() => pickRandom([])).toThrow(/empty list/);
  });

  it('returns the first item when the rng yields 0', () => {
    expect(pickRandom(['a', 'b', 'c'], () => 0)).toBe('a');
  });

  it('returns the last item when the rng yields values at or above 1', () => {
    expect(pickRandom(['a', 'b', 'c'], () => 1)).toBe('c');
    expect(pickRandom(['a', 'b', 'c'], () => 7.5)).toBe('c');
  });

  it('clamps negative rng values to the first item', () => {
    expect(pickRandom(['a', 'b', 'c'], () => -0.5)).toBe('a');
  });

  it('picks a middle item from the generated index', () => {
    expect(pickRandom(['a', 'b', 'c'], () => 0.5)).toBe('b');
  });

  it('uses Math.random by default', () => {
    vi.spyOn(Math, 'random').mockReturnValue(0.99);

    expect(pickRandom(['a', 'b', 'c'])).toBe('c');
  });
});

describe('createSeededRandom', () => {
  it('returns a deterministic sequence for the same seed', () => {
    const first = createSeededRandom(42);
    const second = createSeededRandom(42);
    const firstSequence = Array.from({ length: 8 }, () => first());
    const secondSequence = Array.from({ length: 8 }, () => second());

    expect(firstSequence).toEqual(secondSequence);
  });

  it('produces different sequences for different seeds', () => {
    const first = createSeededRandom(1);
    const second = createSeededRandom(2);

    expect(first()).not.toBe(second());
  });

  it('stays within the [0, 1) range', () => {
    const rng = createSeededRandom(2024);
    const values = Array.from({ length: 100 }, () => rng());

    for (const value of values) {
      expect(value).toBeGreaterThanOrEqual(0);
      expect(value).toBeLessThan(1);
    }
  });

  it('is reusable across separate calls', () => {
    const rng = createSeededRandom(7);

    const first = rng();
    const second = rng();

    expect(first).not.toBe(second);
  });
});
