import { describe, expect, it } from 'vitest';
import type { Maze } from '@models/maze';
import {
  createMazeState,
  mazeReducer,
  type MazeAction,
} from '@reducers/mazeReducer';

const maze: Maze = [
  ['wall', 'wall', 'wall', 'wall', 'wall'],
  ['wall', 'start', 'path', 'wall', 'wall'],
  ['wall', 'wall', 'path', 'wall', 'wall'],
  ['wall', 'wall', 'goal', 'wall', 'wall'],
  ['wall', 'wall', 'wall', 'wall', 'wall'],
];

describe('createMazeState', () => {
  it('starts the player on the start cell', () => {
    expect(createMazeState(maze)).toEqual({
      maze,
      player: { row: 1, col: 1 },
      status: 'playing',
      moves: 0,
    });
  });

  it('falls back to the top-left inner cell when no start exists', () => {
    const mazeWithoutStart: Maze = [
      ['wall', 'wall', 'wall'],
      ['wall', 'path', 'path'],
      ['wall', 'wall', 'wall'],
    ];

    expect(createMazeState(mazeWithoutStart).player).toEqual({
      row: 1,
      col: 1,
    });
  });
});

describe('mazeReducer', () => {
  describe('maze/move', () => {
    it('moves onto an open cell and counts the move', () => {
      const state = createMazeState(maze);

      const next = mazeReducer(state, {
        type: 'maze/move',
        direction: 'right',
      });

      expect(next).not.toBe(state);
      expect(next.player).toEqual({ row: 1, col: 2 });
      expect(next.moves).toBe(1);
      expect(next.status).toBe('playing');
      expect(state.moves).toBe(0);
    });

    it('keeps the same state when the move is blocked', () => {
      const state = createMazeState(maze);

      expect(mazeReducer(state, { type: 'maze/move', direction: 'up' })).toBe(
        state,
      );
      expect(mazeReducer(state, { type: 'maze/move', direction: 'left' })).toBe(
        state,
      );
    });

    it('wins on reaching the goal', () => {
      const state = mazeReducer(
        mazeReducer(createMazeState(maze), {
          type: 'maze/move',
          direction: 'right',
        }),
        { type: 'maze/move', direction: 'down' },
      );

      expect(state.player).toEqual({ row: 2, col: 2 });
      expect(state.status).toBe('playing');

      const won = mazeReducer(state, {
        type: 'maze/move',
        direction: 'down',
      });

      expect(won.player).toEqual({ row: 3, col: 2 });
      expect(won.status).toBe('won');
      expect(won.moves).toBe(3);
    });

    it('ignores moves after winning', () => {
      const state = {
        ...createMazeState(maze),
        player: { row: 3, col: 2 },
        status: 'won' as const,
        moves: 4,
      };

      expect(mazeReducer(state, { type: 'maze/move', direction: 'up' })).toBe(
        state,
      );
    });
  });

  describe('maze/regenerate', () => {
    it('rebuilds the state from a new maze', () => {
      const previous = mazeReducer(createMazeState(maze), {
        type: 'maze/move',
        direction: 'right',
      });

      const next = mazeReducer(previous, {
        type: 'maze/regenerate',
        maze,
      });

      expect(next).toEqual(createMazeState(maze));
      expect(next).not.toBe(previous);
      expect(next.moves).toBe(0);
    });
  });

  it('falls through to the exhaustiveness guard for unknown actions', () => {
    const state = createMazeState(maze);
    const unknown = { type: 'maze/unknown' } as unknown as MazeAction;

    expect(mazeReducer(state, unknown)).toBe(unknown);
  });
});
