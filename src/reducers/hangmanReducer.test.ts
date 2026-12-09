import { describe, expect, it } from 'vitest';
import { HANGMAN_MAX_MISTAKES } from '@models/hangman';
import type { HangmanState } from '@models/hangman';
import type { HangmanWord } from '@models/words';
import {
  createHangmanState,
  hangmanReducer,
  maskedWord,
  type HangmanAction,
} from '@reducers/hangmanReducer';

const DEFAULT_WORD: HangmanWord = {
  word: 'MODULAR',
  category: 'Programación',
  hint: 'Pieza reutilizable de una interfaz',
};

const makeState = (overrides: Partial<HangmanState> = {}): HangmanState => ({
  ...createHangmanState(DEFAULT_WORD),
  ...overrides,
});

describe('createHangmanState', () => {
  it('normalizes the word to uppercase and starts fresh', () => {
    expect(createHangmanState({ ...DEFAULT_WORD, word: 'modular' })).toEqual({
      word: 'MODULAR',
      category: 'Programación',
      hint: 'Pieza reutilizable de una interfaz',
      guessed: [],
      mistakes: 0,
      maxMistakes: HANGMAN_MAX_MISTAKES,
      status: 'playing',
      score: 0,
    });
  });

  it('keeps the provided score', () => {
    expect(createHangmanState(DEFAULT_WORD, 300).score).toBe(300);
  });

  it('throws a RangeError for an empty word', () => {
    expect(() => createHangmanState({ ...DEFAULT_WORD, word: '' })).toThrow(
      RangeError,
    );
    expect(() => createHangmanState({ ...DEFAULT_WORD, word: '   ' })).toThrow(
      RangeError,
    );
  });
});

describe('maskedWord', () => {
  it('hides unguessed characters', () => {
    expect(maskedWord(makeState({ word: 'ABA' }))).toEqual([null, null, null]);
  });

  it('reveals guessed characters in every position', () => {
    const state = makeState({ word: 'ABA', guessed: ['A'] });

    expect(maskedWord(state)).toEqual(['A', null, 'A']);
  });

  it('reveals the whole word when every character was guessed', () => {
    const state = makeState({ word: 'ABA', guessed: ['A', 'B'] });

    expect(maskedWord(state)).toEqual(['A', 'B', 'A']);
  });
});

describe('hangmanReducer', () => {
  describe('hangman/guess', () => {
    it('normalizes the letter and records a hit without mistakes', () => {
      const state = makeState();

      const next = hangmanReducer(state, {
        type: 'hangman/guess',
        letter: 'm',
      });

      expect(next).not.toBe(state);
      expect(next.guessed).toEqual(['M']);
      expect(next.mistakes).toBe(0);
      expect(next.status).toBe('playing');
      expect(state.guessed).toEqual([]);
    });

    it('records a miss and increments the mistake counter', () => {
      const state = makeState();

      const next = hangmanReducer(state, {
        type: 'hangman/guess',
        letter: 'Z',
      });

      expect(next.guessed).toEqual(['Z']);
      expect(next.mistakes).toBe(1);
      expect(next.status).toBe('playing');
    });

    it('ignores a repeated guess', () => {
      const state = makeState({ guessed: ['M'] });

      expect(
        hangmanReducer(state, { type: 'hangman/guess', letter: 'm' }),
      ).toBe(state);
    });

    it('ignores characters outside the alphabet', () => {
      const state = makeState();

      for (const letter of ['1', '-', '', 'Ü']) {
        expect(hangmanReducer(state, { type: 'hangman/guess', letter })).toBe(
          state,
        );
      }
    });

    it('accepts the Spanish Ñ', () => {
      const state = makeState({ word: 'AÑO' });

      const next = hangmanReducer(state, {
        type: 'hangman/guess',
        letter: 'ñ',
      });

      expect(next.guessed).toEqual(['Ñ']);
      expect(next.status).toBe('playing');
    });

    it('wins when the last character is guessed and awards 100 points', () => {
      const state = makeState({
        word: 'ABA',
        guessed: ['A'],
        score: 200,
      });

      const next = hangmanReducer(state, {
        type: 'hangman/guess',
        letter: 'B',
      });

      expect(next.status).toBe('won');
      expect(next.score).toBe(300);
      expect(next.guessed).toEqual(['A', 'B']);
    });

    it('does not win while characters remain hidden', () => {
      const state = makeState({ word: 'ABC', guessed: ['A'] });

      const next = hangmanReducer(state, {
        type: 'hangman/guess',
        letter: 'B',
      });

      expect(next.status).toBe('playing');
      expect(next.score).toBe(0);
    });

    it('loses when reaching the mistake limit', () => {
      const state = makeState({
        mistakes: HANGMAN_MAX_MISTAKES - 1,
        guessed: ['B'],
      });

      const next = hangmanReducer(state, {
        type: 'hangman/guess',
        letter: 'Z',
      });

      expect(next.mistakes).toBe(HANGMAN_MAX_MISTAKES);
      expect(next.status).toBe('lost');
    });

    it('ignores guesses after the game is over', () => {
      const won = makeState({ status: 'won' });
      const lost = makeState({ status: 'lost' });

      expect(hangmanReducer(won, { type: 'hangman/guess', letter: 'A' })).toBe(
        won,
      );
      expect(hangmanReducer(lost, { type: 'hangman/guess', letter: 'A' })).toBe(
        lost,
      );
    });
  });

  describe('hangman/start', () => {
    it('starts a new word while keeping the accumulated score', () => {
      const state = makeState({
        guessed: ['M', 'Z'],
        mistakes: 2,
        status: 'won',
        score: 400,
      });

      const next = hangmanReducer(state, {
        type: 'hangman/start',
        entry: {
          word: 'jquery',
          category: 'Tecnología',
          hint: 'Librería clásica del DOM',
        },
      });

      expect(next).toEqual({
        word: 'JQUERY',
        category: 'Tecnología',
        hint: 'Librería clásica del DOM',
        guessed: [],
        mistakes: 0,
        maxMistakes: HANGMAN_MAX_MISTAKES,
        status: 'playing',
        score: 400,
      });
      expect(next).not.toBe(state);
    });

    it('throws a RangeError when asked to start with an empty word', () => {
      const state = makeState();

      expect(() =>
        hangmanReducer(state, {
          type: 'hangman/start',
          entry: { ...DEFAULT_WORD, word: '' },
        }),
      ).toThrow(RangeError);
    });
  });

  it('falls through to the exhaustiveness guard for unknown actions', () => {
    const state = makeState();
    const unknown = { type: 'hangman/unknown' } as unknown as HangmanAction;

    expect(hangmanReducer(state, unknown)).toBe(unknown);
  });
});
