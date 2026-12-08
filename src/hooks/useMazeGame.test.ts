import { act, renderHook } from '@testing-library/react';
import { describe, expect, it, vi } from 'vitest';
import type { Outcome } from '@models/game';
import type { Direction, Maze, Position } from '@models/maze';
import { useMazeGame } from '@hooks/useMazeGame';
import { generateMaze } from '@utils/mazeGenerator';
import { movePosition } from '@utils/mazeMovement';
import { createSeededRandom } from '@utils/randomChoice';

const SIZE = 5;
const SEED = 7;
const START: Position = { row: 1, col: 1 };
const GOAL: Position = { row: SIZE - 2, col: SIZE - 2 };
const DIRECTIONS: readonly Direction[] = ['up', 'down', 'left', 'right'];

type GameResult = ReturnType<typeof useMazeGame>;

const buildMaze = (): Maze => generateMaze(SIZE, createSeededRandom(SEED));

const renderGame = (onOutcome?: (outcome: Outcome) => void) =>
  renderHook(() =>
    useMazeGame({
      size: SIZE,
      rng: createSeededRandom(SEED),
      onOutcome,
    }),
  );

const move = (result: { current: GameResult }, direction: Direction) => {
  act(() => {
    result.current.move(direction);
  });
};

const cellKey = (position: Position): string =>
  `${position.row}:${position.col}`;

const findOpenDirection = (maze: Maze, position: Position): Direction => {
  const direction = DIRECTIONS.find(
    (candidate) => movePosition(maze, position, candidate) !== position,
  );

  if (!direction) {
    throw new Error('Expected at least one open direction');
  }

  return direction;
};

const findPath = (maze: Maze, from: Position, to: Position): Direction[] => {
  const queue: Position[] = [from];
  const cameFrom = new Map<
    string,
    { position: Position; direction: Direction } | null
  >();
  cameFrom.set(cellKey(from), null);

  while (queue.length > 0) {
    const current = queue.shift();

    if (current === undefined) break;

    if (current.row === to.row && current.col === to.col) break;

    for (const direction of DIRECTIONS) {
      const next = movePosition(maze, current, direction);
      const key = cellKey(next);

      if (cameFrom.has(key)) continue;

      cameFrom.set(key, { position: current, direction });
      queue.push(next);
    }
  }

  const path: Direction[] = [];
  let cursor: Position | undefined = to;

  while (cursor) {
    const step = cameFrom.get(cellKey(cursor));

    if (!step) break;

    path.unshift(step.direction);
    cursor = step.position;
  }

  return path;
};

describe('useMazeGame', () => {
  it('starts at the maze start cell without moves', () => {
    const { result } = renderGame();

    expect(result.current.state.maze).toEqual(buildMaze());
    expect(result.current.state.player).toEqual(START);
    expect(result.current.state.moves).toBe(0);
    expect(result.current.state.status).toBe('playing');
  });

  it('blocks moves into walls without counting them', () => {
    const { result } = renderGame();

    move(result, 'up');
    move(result, 'left');

    expect(result.current.state.player).toEqual(START);
    expect(result.current.state.moves).toBe(0);
  });

  it('advances through an open direction and counts the move', () => {
    const { result } = renderGame();
    const maze = buildMaze();
    const direction = findOpenDirection(maze, START);

    move(result, direction);

    expect(result.current.state.player).toEqual(
      movePosition(maze, START, direction),
    );
    expect(result.current.state.player).not.toEqual(START);
    expect(result.current.state.moves).toBe(1);
  });

  it('reaches the goal along a shortest path and ignores further moves', () => {
    const { result } = renderGame();
    const path = findPath(buildMaze(), START, GOAL);

    expect(path.length).toBeGreaterThan(0);

    for (const direction of path) {
      move(result, direction);
    }

    expect(result.current.state.player).toEqual(GOAL);
    expect(result.current.state.status).toBe('won');
    expect(result.current.state.moves).toBe(path.length);

    move(result, 'up');

    expect(result.current.state.player).toEqual(GOAL);
    expect(result.current.state.moves).toBe(path.length);
  });

  it('regenerates the maze and resets the round', () => {
    const { result } = renderGame();
    const initialMaze = buildMaze();
    const path = findPath(initialMaze, START, GOAL);

    for (const direction of path) {
      move(result, direction);
    }

    expect(result.current.state.status).toBe('won');

    act(() => {
      result.current.regenerate();
    });

    expect(result.current.state.player).toEqual(START);
    expect(result.current.state.moves).toBe(0);
    expect(result.current.state.status).toBe('playing');
    expect(result.current.state.maze).toEqual(initialMaze);
  });

  it('reports a win once when reaching the goal', () => {
    const onOutcome = vi.fn();
    const { result } = renderGame(onOutcome);
    const path = findPath(buildMaze(), START, GOAL);

    for (const direction of path) {
      move(result, direction);
    }

    expect(result.current.state.status).toBe('won');
    expect(onOutcome).toHaveBeenCalledTimes(1);
    expect(onOutcome).toHaveBeenCalledWith('win');

    move(result, 'up');

    expect(onOutcome).toHaveBeenCalledTimes(1);
  });

  it('reports a loss when regenerating after a move', () => {
    const onOutcome = vi.fn();
    const { result } = renderGame(onOutcome);
    const direction = findOpenDirection(buildMaze(), START);

    move(result, direction);

    expect(onOutcome).not.toHaveBeenCalled();

    act(() => {
      result.current.regenerate();
    });

    expect(onOutcome).toHaveBeenCalledTimes(1);
    expect(onOutcome).toHaveBeenCalledWith('loss');
  });

  it('reports nothing for a wall bump or an immediate regenerate', () => {
    const onOutcome = vi.fn();
    const { result } = renderGame(onOutcome);

    move(result, 'up');
    move(result, 'left');

    act(() => {
      result.current.regenerate();
    });

    expect(onOutcome).not.toHaveBeenCalled();
  });
});
