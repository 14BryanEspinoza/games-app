export type Outcome = 'win' | 'loss' | 'draw';

export type GameId = 'rps-classic' | 'rps-advanced' | 'hangman' | 'maze';

export const GAME_IDS: readonly GameId[] = [
  'rps-classic',
  'rps-advanced',
  'hangman',
  'maze',
];
