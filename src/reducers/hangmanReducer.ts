import { HANGMAN_ALPHABET, HANGMAN_MAX_MISTAKES } from '@models/hangman';
import type { HangmanState, HangmanStatus } from '@models/hangman';
import type { HangmanWord } from '@models/words';

export const createHangmanState = (
  entry: HangmanWord,
  score = 0,
): HangmanState => {
  const normalized = entry.word.trim().toUpperCase();

  if (normalized === '') {
    throw new RangeError('Hangman word must not be empty');
  }

  return {
    word: normalized,
    category: entry.category,
    hint: entry.hint,
    guessed: [],
    mistakes: 0,
    maxMistakes: HANGMAN_MAX_MISTAKES,
    status: 'playing',
    score,
  };
};

export const maskedWord = (state: HangmanState): readonly (string | null)[] =>
  state.word
    .split('')
    .map((character) => (state.guessed.includes(character) ? character : null));

export type HangmanAction =
  | { type: 'hangman/guess'; letter: string }
  | { type: 'hangman/start'; entry: HangmanWord };

export const hangmanReducer = (
  state: HangmanState,
  action: HangmanAction,
): HangmanState => {
  switch (action.type) {
    case 'hangman/guess': {
      if (state.status !== 'playing') return state;

      const letter = action.letter.toUpperCase();

      if (!HANGMAN_ALPHABET.includes(letter)) return state;
      if (state.guessed.includes(letter)) return state;

      const guessed = [...state.guessed, letter];

      if (!state.word.includes(letter)) {
        const mistakes = state.mistakes + 1;
        const status: HangmanStatus =
          mistakes >= state.maxMistakes ? 'lost' : 'playing';

        return { ...state, guessed, mistakes, status };
      }

      const solved = state.word
        .split('')
        .every((character) => guessed.includes(character));

      if (!solved) return { ...state, guessed };

      return { ...state, guessed, status: 'won', score: state.score + 100 };
    }

    case 'hangman/start':
      return createHangmanState(action.entry, state.score);

    default: {
      const exhaustive: never = action;

      return exhaustive;
    }
  }
};
