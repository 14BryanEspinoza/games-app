import type { Outcome } from '@models/game';

export type RpsChoice = 'rock' | 'paper' | 'scissors' | 'lizard' | 'spock';
export type RpsMode = 'classic' | 'advanced';

export interface RpsRound {
  player: RpsChoice;
  computer: RpsChoice;
  outcome: Outcome;
}

export interface RpsState {
  mode: RpsMode;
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
