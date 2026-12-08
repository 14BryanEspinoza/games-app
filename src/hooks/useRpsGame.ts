import { useReducer } from 'react';
import type { Outcome } from '@models/game';
import type { RpsChoice, RpsMode, RpsRound, RpsState } from '@models/rps';
import { RPS_CHOICES_BY_MODE } from '@models/rps';
import { createRpsState, resolveRps, rpsReducer } from '@reducers/rpsReducer';
import { pickRandom } from '@utils/randomChoice';

export interface UseRpsGameOptions {
  mode: RpsMode;
  rng?: () => number;
  onOutcome?: (outcome: Outcome) => void;
}

export interface UseRpsGameResult {
  state: RpsState;
  lastRound: RpsRound | null;
  play: (choice: RpsChoice) => void;
  reset: () => void;
}

export const useRpsGame = ({
  mode,
  rng = Math.random,
  onOutcome,
}: UseRpsGameOptions): UseRpsGameResult => {
  const [state, dispatch] = useReducer(rpsReducer, mode, createRpsState);

  const play = (choice: RpsChoice) => {
    const computer = pickRandom(RPS_CHOICES_BY_MODE[state.mode], rng);

    dispatch({ type: 'round/play', player: choice, computer });
    onOutcome?.(resolveRps(choice, computer));
  };

  const reset = () => {
    dispatch({ type: 'rps/reset' });
  };

  return {
    state,
    lastRound: state.rounds.at(-1) ?? null,
    play,
    reset,
  };
};
