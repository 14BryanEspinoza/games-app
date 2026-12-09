import { act, renderHook } from '@testing-library/react';
import { describe, expect, it, vi } from 'vitest';
import { HANGMAN_WORDS } from '@models/words';
import type { Outcome } from '@models/game';
import { useHangmanGame } from '@hooks/useHangmanGame';

type GameResult = ReturnType<typeof useHangmanGame>;

const renderGame = (
  rng: () => number = () => 0,
  onOutcome?: (outcome: Outcome, score: number) => void,
) => renderHook(() => useHangmanGame({ rng, onOutcome }));

const guessLetter = (result: { current: GameResult }, letter: string) => {
  act(() => {
    result.current.guess(letter);
  });
};

const guessLetters = (
  result: { current: GameResult },
  letters: readonly string[],
) => {
  for (const letter of letters) {
    guessLetter(result, letter);
  }
};

const JAVASCRIPT_LETTERS = ['J', 'A', 'V', 'S', 'C', 'R', 'I', 'P', 'T'];

describe('useHangmanGame', () => {
  it('picks the first word when the rng returns zero', () => {
    const { result } = renderGame();

    expect(result.current.state.word).toBe('JAVASCRIPT');
    expect(result.current.state.score).toBe(0);
    expect(result.current.state.status).toBe('playing');
  });

  it('reveals a hit without spending attempts and lowers attempts on a miss', () => {
    const { result } = renderGame();

    guessLetter(result, 'J');

    expect(result.current.masked).toContain('J');
    expect(result.current.state.mistakes).toBe(0);
    expect(result.current.remainingMistakes).toBe(6);
    expect(result.current.lastGuess).toEqual({ letter: 'J', hit: true });

    guessLetter(result, 'Z');

    expect(result.current.state.mistakes).toBe(1);
    expect(result.current.remainingMistakes).toBe(5);
    expect(result.current.lastGuess).toEqual({ letter: 'Z', hit: false });
  });

  it('ignores a repeated letter', () => {
    const { result } = renderGame();

    guessLetter(result, 'J');
    const guessedAfterFirst = result.current.state.guessed;

    guessLetter(result, 'J');

    expect(result.current.state.mistakes).toBe(0);
    expect(result.current.state.guessed).toBe(guessedAfterFirst);
    expect(result.current.state.guessed).toEqual(['J']);
  });

  it('wins the round after guessing every unique letter', () => {
    const { result } = renderGame();

    guessLetters(result, JAVASCRIPT_LETTERS);

    expect(result.current.state.status).toBe('won');
    expect(result.current.state.score).toBe(100);
    expect(result.current.lastGuess).toEqual({ letter: 'T', hit: true });
    expect(result.current.masked).not.toContain(null);
  });

  it('loses the round after six misses', () => {
    const { result } = renderGame();

    guessLetters(result, ['B', 'D', 'E', 'F', 'G', 'H']);

    expect(result.current.state.mistakes).toBe(6);
    expect(result.current.remainingMistakes).toBe(0);
    expect(result.current.state.status).toBe('lost');
  });

  it('reports a win once with the final score', () => {
    const onOutcome = vi.fn();
    const { result } = renderGame(() => 0, onOutcome);

    guessLetter(result, 'J');

    expect(onOutcome).not.toHaveBeenCalled();

    guessLetters(result, JAVASCRIPT_LETTERS);

    expect(onOutcome).toHaveBeenCalledTimes(1);
    expect(onOutcome).toHaveBeenCalledWith('win', 100);
  });

  it('reports a loss once when the last attempt is spent', () => {
    const onOutcome = vi.fn();
    const { result } = renderGame(() => 0, onOutcome);

    guessLetters(result, ['B', 'D', 'E', 'F', 'G']);

    expect(onOutcome).not.toHaveBeenCalled();

    guessLetter(result, 'H');

    expect(onOutcome).toHaveBeenCalledTimes(1);
    expect(onOutcome).toHaveBeenCalledWith('loss', 0);
  });

  it('does not report again when the callback identity changes after a win', () => {
    const first = vi.fn();
    const second = vi.fn();
    const { result, rerender } = renderHook(
      ({
        onOutcome,
      }: {
        onOutcome: (outcome: Outcome, score: number) => void;
      }) => useHangmanGame({ rng: () => 0, onOutcome }),
      { initialProps: { onOutcome: first } },
    );

    guessLetters(result, JAVASCRIPT_LETTERS);

    expect(first).toHaveBeenCalledTimes(1);
    expect(first).toHaveBeenCalledWith('win', 100);

    rerender({ onOutcome: second });

    expect(first).toHaveBeenCalledTimes(1);
    expect(second).not.toHaveBeenCalled();
  });

  it('starts a new word while keeping the score and clearing the round', () => {
    const rng = vi.fn().mockReturnValueOnce(0).mockReturnValue(0.99);
    const { result } = renderGame(rng);

    guessLetters(result, JAVASCRIPT_LETTERS);

    expect(result.current.state.status).toBe('won');
    expect(result.current.state.score).toBe(100);
    expect(result.current.state.word).toBe('JAVASCRIPT');

    act(() => {
      result.current.newRound();
    });

    const secondWord =
      HANGMAN_WORDS[Math.floor(0.99 * HANGMAN_WORDS.length)].word;

    expect(result.current.state.word).toBe(secondWord);
    expect(result.current.state.word).not.toBe('JAVASCRIPT');
    expect(result.current.state.guessed).toEqual([]);
    expect(result.current.state.mistakes).toBe(0);
    expect(result.current.state.status).toBe('playing');
    expect(result.current.state.score).toBe(100);
    expect(result.current.remainingMistakes).toBe(6);
    expect(result.current.lastGuess).toBeNull();
    expect(result.current.masked).not.toContain('J');
  });
});
