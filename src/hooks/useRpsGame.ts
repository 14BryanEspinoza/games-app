import { useReducer } from 'react';
import type { Outcome } from '@models/game';
import type {
  RpsChoice,
  RpsFormat,
  RpsMode,
  RpsRound,
  RpsState,
} from '@models/rps';
import { RPS_CHOICES_BY_MODE } from '@models/rps';
import {
  createRpsState,
  isRpsOver,
  resolveRps,
  rpsReducer,
} from '@reducers/rpsReducer';
import { pickRandom } from '@utils/randomChoice';

export interface UseRpsGameOptions {
  mode: RpsMode;
  format?: RpsFormat;
  rng?: () => number;
  onOutcome?: (outcome: Outcome) => void;
}

export interface UseRpsGameResult {
  state: RpsState;
  lastRound: RpsRound | null;
  isOver: boolean;
  play: (choice: RpsChoice) => void;
  reset: () => void;
  setFormat: (format: RpsFormat) => void;
}

interface RpsInitializer {
  mode: RpsMode;
  format: RpsFormat;
}

export const useRpsGame = ({
  mode,
  format = 'endless',
  rng = Math.random,
  onOutcome,
}: UseRpsGameOptions): UseRpsGameResult => {
  const [state, dispatch] = useReducer(
    rpsReducer,
    { mode, format },
    ({ mode: initialMode, format: initialFormat }: RpsInitializer) =>
      createRpsState(initialMode, initialFormat),
  );

  const play = (choice: RpsChoice) => {
    if (isRpsOver(state)) return;

    const computer = pickRandom(RPS_CHOICES_BY_MODE[state.mode], rng);

    dispatch({ type: 'round/play', player: choice, computer });
    onOutcome?.(resolveRps(choice, computer));
  };

  const reset = () => {
    dispatch({ type: 'rps/reset' });
  };

  const setFormat = (nextFormat: RpsFormat) => {
    dispatch({ type: 'rps/format', format: nextFormat });
  };

  return {
    state,
    lastRound: state.rounds.at(-1) ?? null,
    isOver: isRpsOver(state),
    play,
    reset,
    setFormat,
  };
};
