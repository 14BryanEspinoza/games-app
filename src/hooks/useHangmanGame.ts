import { useEffect, useReducer, useRef } from 'react';
import type { HangmanState } from '@models/hangman';
import type { Outcome } from '@models/game';
import { HANGMAN_WORDS } from '@models/words';
import type { HangmanWord } from '@models/words';
import {
  createHangmanState,
  hangmanReducer,
  maskedWord,
} from '@reducers/hangmanReducer';
import { pickRandom } from '@utils/randomChoice';

export interface UseHangmanGameOptions {
  rng?: () => number;
  nextWord?: () => HangmanWord;
  onOutcome?: (outcome: Outcome, score: number) => void;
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
  nextWord,
  onOutcome,
}: UseHangmanGameOptions = {}): UseHangmanGameResult => {
  const pickWord = nextWord ?? (() => pickRandom(HANGMAN_WORDS, rng));
  const [state, dispatch] = useReducer(
    hangmanReducer,
    pickWord,
    (pick: () => HangmanWord) => createHangmanState(pick()),
  );
  const previousStatus = useRef(state.status);

  useEffect(() => {
    const previous = previousStatus.current;

    previousStatus.current = state.status;

    if (previous !== 'playing') return;
    if (state.status !== 'won' && state.status !== 'lost') return;

    onOutcome?.(state.status === 'won' ? 'win' : 'loss', state.score);
  }, [state.status, state.score, onOutcome]);

  const guess = (letter: string) => {
    dispatch({ type: 'hangman/guess', letter });
  };

  const newRound = () => {
    dispatch({ type: 'hangman/start', entry: pickWord() });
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
