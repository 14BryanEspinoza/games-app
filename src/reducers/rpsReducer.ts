import type { Outcome } from '@models/game';
import { RPS_CHOICES_BY_MODE } from '@models/rps';
import type { RpsChoice, RpsMode, RpsRound, RpsState } from '@models/rps';

const WINS_AGAINST: Record<RpsChoice, readonly RpsChoice[]> = {
  rock: ['scissors', 'lizard'],
  paper: ['rock', 'spock'],
  scissors: ['paper', 'lizard'],
  lizard: ['paper', 'spock'],
  spock: ['rock', 'scissors'],
};

export const resolveRps = (player: RpsChoice, computer: RpsChoice): Outcome => {
  if (player === computer) return 'draw';

  return WINS_AGAINST[player].includes(computer) ? 'win' : 'loss';
};

export const createRpsState = (mode: RpsMode): RpsState => ({
  mode,
  playerScore: 0,
  computerScore: 0,
  currentStreak: 0,
  bestStreak: 0,
  rounds: [],
});

export type RpsAction =
  | { type: 'round/play'; player: RpsChoice; computer: RpsChoice }
  | { type: 'rps/reset' };

const isEmpty = (state: RpsState): boolean =>
  state.playerScore === 0 &&
  state.computerScore === 0 &&
  state.currentStreak === 0 &&
  state.bestStreak === 0 &&
  state.rounds.length === 0;

export const rpsReducer = (state: RpsState, action: RpsAction): RpsState => {
  switch (action.type) {
    case 'round/play': {
      const allowed = RPS_CHOICES_BY_MODE[state.mode];

      if (
        !allowed.includes(action.player) ||
        !allowed.includes(action.computer)
      ) {
        return state;
      }

      const outcome = resolveRps(action.player, action.computer);
      const round: RpsRound = {
        player: action.player,
        computer: action.computer,
        outcome,
      };
      const currentStreak = outcome === 'win' ? state.currentStreak + 1 : 0;

      return {
        ...state,
        playerScore: state.playerScore + (outcome === 'win' ? 1 : 0),
        computerScore: state.computerScore + (outcome === 'loss' ? 1 : 0),
        currentStreak,
        bestStreak: Math.max(state.bestStreak, currentStreak),
        rounds: [...state.rounds, round],
      };
    }

    case 'rps/reset':
      return isEmpty(state) ? state : createRpsState(state.mode);

    default: {
      const exhaustive: never = action;

      return exhaustive;
    }
  }
};
