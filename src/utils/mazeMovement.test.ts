import { describe, expect, it } from 'vitest';
import type { Maze } from '@models/maze';
import { isGoal, movePosition } from '@utils/mazeMovement';

const maze: Maze = [
  ['wall', 'wall', 'wall', 'wall', 'wall'],
  ['wall', 'start', 'path', 'wall', 'wall'],
  ['wall', 'wall', 'path', 'wall', 'wall'],
  ['wall', 'wall', 'goal', 'wall', 'wall'],
  ['wall', 'wall', 'wall', 'wall', 'wall'],
];

describe('movePosition', () => {
  it('moves onto a passable cell', () => {
    expect(movePosition(maze, { row: 1, col: 1 }, 'right')).toEqual({
      row: 1,
      col: 2,
    });
    expect(movePosition(maze, { row: 1, col: 2 }, 'down')).toEqual({
      row: 2,
      col: 2,
    });
  });

  it('allows stepping into the goal cell', () => {
    expect(movePosition(maze, { row: 2, col: 2 }, 'down')).toEqual({
      row: 3,
      col: 2,
    });
  });

  it('returns the same position when blocked by a wall', () => {
    const position = { row: 1, col: 1 };

    expect(movePosition(maze, position, 'up')).toBe(position);
    expect(movePosition(maze, position, 'left')).toBe(position);
    expect(movePosition(maze, position, 'down')).toBe(position);
  });

  it('returns the same position when leaving the grid', () => {
    const position = { row: 0, col: 2 };
    const goalPosition = { row: 3, col: 2 };

    expect(movePosition(maze, position, 'up')).toBe(position);
    expect(movePosition(maze, position, 'left')).toBe(position);
    expect(movePosition(maze, goalPosition, 'right')).toBe(goalPosition);
    expect(movePosition(maze, goalPosition, 'down')).toBe(goalPosition);
  });

  it('handles an empty maze without moving', () => {
    const position = { row: 0, col: 0 };

    expect(movePosition([], position, 'down')).toBe(position);
    expect(movePosition([[]], position, 'right')).toBe(position);
  });
});

describe('isGoal', () => {
  it('detects the goal cell', () => {
    expect(isGoal(maze, { row: 3, col: 2 })).toBe(true);
  });

  it('rejects path and start cells', () => {
    expect(isGoal(maze, { row: 1, col: 1 })).toBe(false);
    expect(isGoal(maze, { row: 2, col: 2 })).toBe(false);
  });

  it('returns false for out-of-bounds positions', () => {
    expect(isGoal(maze, { row: -1, col: 0 })).toBe(false);
    expect(isGoal(maze, { row: 0, col: -1 })).toBe(false);
    expect(isGoal(maze, { row: 9, col: 0 })).toBe(false);
    expect(isGoal(maze, { row: 0, col: 9 })).toBe(false);
  });
});
