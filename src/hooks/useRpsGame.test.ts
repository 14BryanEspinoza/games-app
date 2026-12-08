import { act, renderHook } from '@testing-library/react';
import { describe, expect, it, vi } from 'vitest';
import type { Outcome } from '@models/game';
import type { RpsChoice, RpsMode } from '@models/rps';
import { useRpsGame } from '@hooks/useRpsGame';

const renderGame = (
  mode: RpsMode,
  rng: () => number,
  onOutcome?: (outcome: Outcome) => void,
) => renderHook(() => useRpsGame({ mode, rng, onOutcome }));

const play = (
  result: ReturnType<typeof renderGame>['result'],
  choice: RpsChoice,
) => {
  act(() => {
    result.current.play(choice);
  });
};

const reset = (result: ReturnType<typeof renderGame>['result']) => {
  act(() => {
    result.current.reset();
  });
};

describe('useRpsGame', () => {
  it('records a draw without changing the scores or the streak', () => {
    const { result } = renderGame('classic', () => 0);

    play(result, 'rock');

    expect(result.current.state.playerScore).toBe(0);
    expect(result.current.state.computerScore).toBe(0);
    expect(result.current.state.currentStreak).toBe(0);
    expect(result.current.lastRound?.outcome).toBe('draw');
    expect(result.current.lastRound?.computer).toBe('rock');
  });

  it('records a win and starts the streak', () => {
    const { result } = renderGame('classic', () => 0);

    play(result, 'paper');

    expect(result.current.state.playerScore).toBe(1);
    expect(result.current.state.currentStreak).toBe(1);
    expect(result.current.state.bestStreak).toBe(1);
    expect(result.current.lastRound?.outcome).toBe('win');
  });

  it('records a loss for the player', () => {
    const { result } = renderGame('classic', () => 0);

    play(result, 'scissors');

    expect(result.current.state.computerScore).toBe(1);
    expect(result.current.state.playerScore).toBe(0);
    expect(result.current.state.currentStreak).toBe(0);
    expect(result.current.lastRound?.outcome).toBe('loss');
  });

  it('grows consecutive wins and resets the streak on a loss', () => {
    const { result } = renderGame('classic', () => 0);

    play(result, 'paper');
    play(result, 'paper');
    play(result, 'paper');

    expect(result.current.state.currentStreak).toBe(3);
    expect(result.current.state.bestStreak).toBe(3);

    play(result, 'scissors');

    expect(result.current.state.currentStreak).toBe(0);
    expect(result.current.state.bestStreak).toBe(3);
    expect(result.current.state.playerScore).toBe(3);
    expect(result.current.state.computerScore).toBe(1);
  });

  it('clears every counter on reset', () => {
    const { result } = renderGame('classic', () => 0);

    play(result, 'paper');

    reset(result);

    expect(result.current.state.playerScore).toBe(0);
    expect(result.current.state.computerScore).toBe(0);
    expect(result.current.state.currentStreak).toBe(0);
    expect(result.current.state.bestStreak).toBe(0);
    expect(result.current.state.rounds).toEqual([]);
    expect(result.current.lastRound).toBeNull();
  });

  it('never picks lizard or spock in classic mode', () => {
    const { result } = renderGame('classic', () => 0.99);

    play(result, 'rock');

    expect(result.current.lastRound?.computer).toBe('scissors');
  });

  it('can pick spock in advanced mode', () => {
    const { result } = renderGame('advanced', () => 0.99);

    play(result, 'rock');

    expect(result.current.lastRound?.computer).toBe('spock');
  });

  it('reports win, loss and draw through onOutcome', () => {
    const onOutcome = vi.fn();
    const { result } = renderGame('classic', () => 0, onOutcome);

    play(result, 'paper');
    play(result, 'scissors');
    play(result, 'rock');

    expect(onOutcome.mock.calls).toEqual([['win'], ['loss'], ['draw']]);
    expect(result.current.lastRound?.outcome).toBe('draw');
  });
});
