import type { GameId } from '@models/game';

export interface GameCatalogEntry {
  id: GameId;
  title: string;
  description: string;
  path: string;
}

export const GAME_CATALOG: readonly GameCatalogEntry[] = [
  {
    id: 'rps-classic',
    title: 'Piedra, Papel o Tijera',
    description: 'El duelo clásico de tres opciones contra la máquina.',
    path: '/rps/classic',
  },
  {
    id: 'rps-advanced',
    title: 'Lagarto y Spock',
    description:
      'La versión extendida de cinco opciones, con más combinaciones.',
    path: '/rps/advanced',
  },
  {
    id: 'hangman',
    title: 'Ahorcado',
    description:
      'Adivina la palabra letra por letra antes de quedarte sin intentos.',
    path: '/hangman',
  },
  {
    id: 'maze',
    title: 'Laberinto',
    description:
      'Encuentra la salida en un laberinto generado para cada partida.',
    path: '/maze',
  },
];

export const getGameEntry = (id: GameId): GameCatalogEntry => {
  const entry = GAME_CATALOG.find((game) => game.id === id);

  if (!entry) {
    throw new RangeError(`Unknown game id: ${id}`);
  }

  return entry;
};
