import { useEffect, useReducer, useRef } from 'react';
import type { Outcome } from '@models/game';
import { MAZE_SIZE } from '@models/maze';
import type { Direction, MazeState } from '@models/maze';
import { createMazeState, mazeReducer } from '@reducers/mazeReducer';
import { generateMaze } from '@utils/mazeGenerator';

export interface UseMazeGameOptions {
  size?: number;
  rng?: () => number;
  onOutcome?: (outcome: Outcome) => void;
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
  onOutcome,
}: UseMazeGameOptions = {}): UseMazeGameResult => {
  const [state, dispatch] = useReducer(
    mazeReducer,
    { size, rng },
    ({ size: initialSize, rng: initialRng }: MazeInitializer) =>
      createMazeState(generateMaze(initialSize, initialRng)),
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

    dispatch({ type: 'maze/regenerate', maze: generateMaze(size, rng) });
  };

  return { state, move, regenerate };
};
