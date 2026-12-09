import { describe, expect, it } from 'vitest';
import { HANGMAN_ALPHABET } from '@models/hangman';
import { HANGMAN_WORDS } from '@models/words';

describe('HANGMAN_WORDS', () => {
  it('offers a broad word bank', () => {
    expect(HANGMAN_WORDS.length).toBeGreaterThanOrEqual(50);
  });

  it('never repeats a word', () => {
    const words = HANGMAN_WORDS.map((entry) => entry.word);

    expect(new Set(words).size).toBe(words.length);
  });

  it('keeps every word inside the guessable alphabet', () => {
    for (const entry of HANGMAN_WORDS) {
      expect(entry.category.trim()).not.toBe('');
      expect(entry.hint.trim()).not.toBe('');

      for (const character of entry.word) {
        expect(HANGMAN_ALPHABET).toContain(character);
      }
    }
  });
});
