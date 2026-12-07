import type { Direction, Maze, MazeState, Position } from '@models/maze';
import { isGoal, movePosition } from '@utils/mazeMovement';

const FALLBACK_START: Position = { row: 1, col: 1 };

const findStart = (maze: Maze): Position => {
  const row = maze.findIndex((cells) => cells.includes('start'));

  if (row === -1) return FALLBACK_START;

  return { row, col: maze[row].indexOf('start') };
};

export const createMazeState = (maze: Maze): MazeState => ({
  maze,
  player: findStart(maze),
  status: 'playing',
  moves: 0,
});

export type MazeAction =
  | { type: 'maze/move'; direction: Direction }
  | { type: 'maze/regenerate'; maze: Maze };

export const mazeReducer = (
  state: MazeState,
  action: MazeAction,
): MazeState => {
  switch (action.type) {
    case 'maze/move': {
      if (state.status === 'won') return state;

      const player = movePosition(state.maze, state.player, action.direction);

      if (player.row === state.player.row && player.col === state.player.col) {
        return state;
      }

      return {
        ...state,
        player,
        moves: state.moves + 1,
        status: isGoal(state.maze, player) ? 'won' : 'playing',
      };
    }

    case 'maze/regenerate':
      return createMazeState(action.maze);

    default: {
      const exhaustive: never = action;

      return exhaustive;
    }
  }
};
