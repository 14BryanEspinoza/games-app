export type HangmanStatus = 'playing' | 'won' | 'lost';

export interface HangmanState {
  word: string;
  category: string;
  hint: string;
  guessed: readonly string[];
  mistakes: number;
  maxMistakes: number;
  status: HangmanStatus;
  score: number;
}

export const HANGMAN_MAX_MISTAKES = 6;

export const HANGMAN_ALPHABET: readonly string[] =
  'ABCDEFGHIJKLMNÑOPQRSTUVWXYZ'.split('');
