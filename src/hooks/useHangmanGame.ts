import { useReducer } from 'react';
import { HANGMAN_WORDS } from '@models/words';
import {
  createHangmanState,
  hangmanReducer,
  maskedWord,
} from '@reducers/hangmanReducer';
import { pickRandom } from '@utils/randomChoice';
import type { HangmanState } from '@models/hangman';

export interface UseHangmanGameOptions {
  rng?: () => number;
}

export interface HangmanLastGuess {
  letter: string;
  hit: boolean;
}

export interface UseHangmanGameResult {
  state: HangmanState;
  masked: readonly (string | null)[];
  lastGuess: HangmanLastGuess | null;
  remainingMistakes: number;
  guess: (letter: string) => void;
  newRound: () => void;
}

export const useHangmanGame = ({
  rng = Math.random,
}: UseHangmanGameOptions = {}): UseHangmanGameResult => {
  const [state, dispatch] = useReducer(hangmanReducer, rng, (initialRng) =>
    createHangmanState(pickRandom(HANGMAN_WORDS, initialRng)),
  );

  const guess = (letter: string) => {
    dispatch({ type: 'hangman/guess', letter });
  };

  const newRound = () => {
    dispatch({ type: 'hangman/start', word: pickRandom(HANGMAN_WORDS, rng) });
  };

  const lastLetter = state.guessed.at(-1);

  return {
    state,
    masked: maskedWord(state),
    lastGuess:
      lastLetter === undefined
        ? null
        : { letter: lastLetter, hit: state.word.includes(lastLetter) },
    remainingMistakes: state.maxMistakes - state.mistakes,
    guess,
    newRound,
  };
};
