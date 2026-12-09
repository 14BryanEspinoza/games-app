import type { Outcome } from '@models/game';

export type RpsChoice = 'rock' | 'paper' | 'scissors' | 'lizard' | 'spock';
export type RpsMode = 'classic' | 'advanced';
export type RpsFormat = 'endless' | 'best-of-5';

export const RPS_BEST_OF = 5;
export const RPS_BEST_OF_WINS = Math.ceil(RPS_BEST_OF / 2);

export interface RpsRound {
  player: RpsChoice;
  computer: RpsChoice;
  outcome: Outcome;
}

export interface RpsState {
  mode: RpsMode;
  format: RpsFormat;
  playerScore: number;
  computerScore: number;
  currentStreak: number;
  bestStreak: number;
  rounds: RpsRound[];
}

export const RPS_CHOICES: readonly RpsChoice[] = [
  'rock',
  'paper',
  'scissors',
  'lizard',
  'spock',
];

export const RPS_CHOICES_BY_MODE: Record<RpsMode, readonly RpsChoice[]> = {
  classic: RPS_CHOICES.slice(0, 3),
  advanced: RPS_CHOICES,
};
