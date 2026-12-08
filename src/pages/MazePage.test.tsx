import {
  cleanup,
  fireEvent,
  render,
  screen,
  within,
} from '@testing-library/react';
import { MemoryRouter } from 'react-router';
import { afterEach, describe, expect, it, vi } from 'vitest';
import { StatsProvider } from '@context';
import { loadStats } from '@utils/storage';
import { MazePage } from '@/pages/MazePage';

const { FIXED_MAZE } = vi.hoisted(() => ({
  FIXED_MAZE: [
    ['wall', 'wall', 'wall', 'wall', 'wall'],
    ['wall', 'start', 'path', 'path', 'wall'],
    ['wall', 'wall', 'wall', 'path', 'wall'],
    ['wall', 'wall', 'wall', 'goal', 'wall'],
    ['wall', 'wall', 'wall', 'wall', 'wall'],
  ] as const,
}));

vi.mock('@utils/mazeGenerator', () => ({
  generateMaze: () => FIXED_MAZE,
}));

const renderPage = () =>
  render(
    <MemoryRouter>
      <StatsProvider>
        <MazePage />
      </StatsProvider>
    </MemoryRouter>,
  );

const getStatus = () => screen.getByRole('status');

const getControls = () =>
  screen.getByRole('group', { name: 'Controles del laberinto' });

const clickMove = (name: string) => {
  fireEvent.click(within(getControls()).getByRole('button', { name }));
};

const clickMoves = (names: readonly string[]) => {
  for (const name of names) {
    clickMove(name);
  }
};

afterEach(() => {
  cleanup();
  vi.restoreAllMocks();
  localStorage.clear();
  document.documentElement.removeAttribute('data-theme');
});

describe('MazePage', () => {
  it('starts at the maze start cell', () => {
    renderPage();

    expect(getStatus()).toHaveTextContent(
      'Movimientos: 0. Posición: fila 2, columna 2.',
    );
  });

  it('ignores a move into a wall', () => {
    renderPage();

    clickMove('Mover arriba');

    expect(getStatus()).toHaveTextContent(
      'Movimientos: 0. Posición: fila 2, columna 2.',
    );
  });

  it('moves with the D-pad and counts the move', () => {
    renderPage();

    clickMove('Mover derecha');

    expect(getStatus()).toHaveTextContent(
      'Movimientos: 1. Posición: fila 2, columna 3.',
    );
  });

  it('moves with the arrow keys', () => {
    renderPage();

    clickMove('Mover derecha');

    fireEvent.keyDown(window, { key: 'ArrowRight' });

    expect(getStatus()).toHaveTextContent(
      'Movimientos: 2. Posición: fila 2, columna 4.',
    );

    fireEvent.keyDown(window, { key: 'ArrowDown' });

    expect(getStatus()).toHaveTextContent(
      'Movimientos: 3. Posición: fila 3, columna 4.',
    );
  });

  it('wins on reaching the goal and disables the controls', () => {
    renderPage();

    clickMoves([
      'Mover derecha',
      'Mover derecha',
      'Mover abajo',
      'Mover abajo',
    ]);

    expect(getStatus()).toHaveTextContent(
      '¡Ganaste! Llegaste a la meta en 4 movimientos.',
    );

    const persisted = loadStats();

    if (persisted.status !== 'ok') {
      throw new Error('Expected persisted stats');
    }

    expect(persisted.stats.games.maze).toEqual({
      played: 1,
      wins: 1,
      losses: 0,
      draws: 0,
      bestStreak: 1,
      currentStreak: 1,
      bestScore: 0,
    });

    for (const button of within(getControls()).getAllByRole('button')) {
      expect(button).toBeDisabled();
    }
  });

  it('resets the round with a new maze', () => {
    renderPage();

    clickMove('Mover derecha');

    fireEvent.click(screen.getByRole('button', { name: 'Nuevo laberinto' }));

    expect(getStatus()).toHaveTextContent(
      'Movimientos: 0. Posición: fila 2, columna 2.',
    );

    const persisted = loadStats();

    if (persisted.status !== 'ok') {
      throw new Error('Expected persisted stats');
    }

    expect(persisted.stats.games.maze).toMatchObject({
      played: 1,
      wins: 0,
      losses: 1,
    });
  });

  it('links back to the hub', () => {
    renderPage();

    expect(
      screen.getByRole('link', { name: 'Volver al inicio' }),
    ).toHaveAttribute('href', '/');
  });
});
