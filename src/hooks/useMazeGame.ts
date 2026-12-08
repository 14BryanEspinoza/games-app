import { useReducer } from 'react';
import { MAZE_SIZE } from '@models/maze';
import type { Direction, MazeState } from '@models/maze';
import { createMazeState, mazeReducer } from '@reducers/mazeReducer';
import { generateMaze } from '@utils/mazeGenerator';

export interface UseMazeGameOptions {
  size?: number;
  rng?: () => number;
}

export interface UseMazeGameResult {
  state: MazeState;
  move: (direction: Direction) => void;
  regenerate: () => void;
}

interface MazeInitializer {
  size: number;
  rng: () => number;
}

export const useMazeGame = ({
  size = MAZE_SIZE,
  rng = Math.random,
}: UseMazeGameOptions = {}): UseMazeGameResult => {
  const [state, dispatch] = useReducer(
    mazeReducer,
    { size, rng },
    ({ size: initialSize, rng: initialRng }: MazeInitializer) =>
      createMazeState(generateMaze(initialSize, initialRng)),
  );

  const move = (direction: Direction) => {
    dispatch({ type: 'maze/move', direction });
  };

  const regenerate = () => {
    dispatch({ type: 'maze/regenerate', maze: generateMaze(size, rng) });
  };

  return { state, move, regenerate };
};
