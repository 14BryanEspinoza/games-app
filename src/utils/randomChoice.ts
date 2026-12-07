export const pickRandom = <T>(
  items: readonly T[],
  rng: () => number = Math.random,
): T => {
  if (items.length === 0) {
    throw new RangeError('Cannot pick a random item from an empty list');
  }

  const index = Math.min(
    items.length - 1,
    Math.max(0, Math.floor(rng() * items.length)),
  );

  return items[index];
};

export const createSeededRandom = (seed: number): (() => number) => {
  let state = seed >>> 0;

  return () => {
    state = (state + 0x6d2b79f5) >>> 0;

    let value = state;

    value = Math.imul(value ^ (value >>> 15), value | 1);
    value ^= value + Math.imul(value ^ (value >>> 7), value | 61);

    return ((value ^ (value >>> 14)) >>> 0) / 4294967296;
  };
};
