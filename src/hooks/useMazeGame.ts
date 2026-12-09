import { useEffect, useReducer, useRef } from 'react';
import type { Outcome } from '@models/game';
import { MAZE_SIZE } from '@models/maze';
import type { Direction, Maze, MazeState } from '@models/maze';
import { createMazeState, mazeReducer } from '@reducers/mazeReducer';
import { generateMaze } from '@utils/mazeGenerator';

export interface UseMazeGameOptions {
  size?: number;
  rng?: () => number;
  createMaze?: () => Maze;
  onOutcome?: (outcome: Outcome) => void;
}

export interface UseMazeGameResult {
  state: MazeState;
  move: (direction: Direction) => void;
  regenerate: () => void;
}

export const useMazeGame = ({
  size = MAZE_SIZE,
  rng = Math.random,
  createMaze,
  onOutcome,
}: UseMazeGameOptions = {}): UseMazeGameResult => {
  const buildMaze = createMaze ?? (() => generateMaze(size, rng));
  const [state, dispatch] = useReducer(
    mazeReducer,
    buildMaze,
    (factory: () => Maze) => createMazeState(factory()),
  );
  const previousStatus = useRef(state.status);

  useEffect(() => {
    const previous = previousStatus.current;

    previousStatus.current = state.status;

    if (previous === 'playing' && state.status === 'won') {
      onOutcome?.('win');
    }
  }, [state.status, onOutcome]);

  const move = (direction: Direction) => {
    dispatch({ type: 'maze/move', direction });
  };

  const regenerate = () => {
    if (state.status === 'playing' && state.moves > 0) {
      onOutcome?.('loss');
    }

    dispatch({ type: 'maze/regenerate', maze: buildMaze() });
  };

  return { state, move, regenerate };
};
