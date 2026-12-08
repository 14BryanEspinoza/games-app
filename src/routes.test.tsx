import { cleanup, fireEvent, render, screen } from '@testing-library/react';
import { createMemoryRouter, RouterProvider } from 'react-router';
import { afterEach, describe, expect, it, vi } from 'vitest';
import { StatsProvider, ThemeProvider } from '@context';
import { GAME_CATALOG } from '@models';
import { routes } from '@/routes';

const renderAt = (path: string) => {
  const router = createMemoryRouter(routes, { initialEntries: [path] });

  render(
    <ThemeProvider>
      <StatsProvider>
        <RouterProvider router={router} />
      </StatsProvider>
    </ThemeProvider>,
  );
};

afterEach(() => {
  cleanup();
  vi.restoreAllMocks();
  localStorage.clear();
  document.title = '';
  document.documentElement.removeAttribute('data-theme');
});

describe('routes', () => {
  it('renders the hub with a link per game', () => {
    renderAt('/');

    expect(
      screen.getByRole('heading', { level: 1, name: 'Elige tu juego' }),
    ).toBeInTheDocument();

    for (const game of GAME_CATALOG) {
      expect(
        screen.getByRole('link', { name: new RegExp(game.title, 'i') }),
      ).toHaveAttribute('href', game.path);
    }
  });

  it('renders the real Hangman screen for /hangman', () => {
    renderAt('/hangman');

    expect(
      screen.getByRole('heading', { level: 1, name: 'Ahorcado' }),
    ).toBeInTheDocument();
    expect(
      screen.getByRole('button', { name: 'Nueva palabra' }),
    ).toBeInTheDocument();
    expect(screen.queryByText('En construcción')).not.toBeInTheDocument();
  });

  it('renders the real Maze screen for /maze', () => {
    renderAt('/maze');

    expect(
      screen.getByRole('heading', { level: 1, name: 'Laberinto' }),
    ).toBeInTheDocument();
    expect(
      screen.getByRole('button', { name: 'Nuevo laberinto' }),
    ).toBeInTheDocument();
    expect(screen.queryByText('En construcción')).not.toBeInTheDocument();
  });

  for (const game of GAME_CATALOG.filter(
    (entry) => entry.id === 'rps-classic' || entry.id === 'rps-advanced',
  )) {
    it(`renders the real RPS screen for ${game.path}`, () => {
      renderAt(game.path);

      expect(
        screen.getByRole('heading', { level: 1, name: game.title }),
      ).toBeInTheDocument();
      expect(
        screen.getByRole('button', { name: 'Piedra' }),
      ).toBeInTheDocument();
      expect(screen.queryByText('En construcción')).not.toBeInTheDocument();
    });
  }

  it('limits the classic screen to three choices', () => {
    renderAt('/rps/classic');

    expect(screen.getByRole('button', { name: 'Tijera' })).toBeInTheDocument();
    expect(
      screen.queryByRole('button', { name: 'Lagarto' }),
    ).not.toBeInTheDocument();
    expect(
      screen.queryByRole('button', { name: 'Spock' }),
    ).not.toBeInTheDocument();
  });

  it('renders the full choice set on the advanced screen', () => {
    renderAt('/rps/advanced');

    for (const label of ['Piedra', 'Papel', 'Tijera', 'Lagarto', 'Spock']) {
      expect(screen.getByRole('button', { name: label })).toBeInTheDocument();
    }
  });

  it('renders the stats page for /stats', () => {
    renderAt('/stats');

    expect(
      screen.getByRole('heading', { level: 1, name: 'Estadísticas' }),
    ).toBeInTheDocument();
    expect(document.title).toBe('Estadísticas — Games App');
    expect(
      screen.getByText('Todavía no jugaste ninguna partida.'),
    ).toBeInTheDocument();
  });

  it('renders the not-found page for an unknown path', () => {
    renderAt('/no-existe');

    expect(
      screen.getByRole('heading', {
        level: 1,
        name: 'Página no encontrada',
      }),
    ).toBeInTheDocument();
    expect(
      screen.getByText('La ruta que buscas no existe.'),
    ).toBeInTheDocument();
    expect(
      screen.getByRole('link', { name: 'Volver al inicio' }),
    ).toHaveAttribute('href', '/');
  });

  it('navigates to the maze screen when its card is clicked', async () => {
    renderAt('/');

    fireEvent.click(screen.getByRole('link', { name: /laberinto/i }));

    expect(
      await screen.findByRole('heading', { level: 1, name: 'Laberinto' }),
    ).toBeInTheDocument();
    expect(document.activeElement).toBe(screen.getByRole('main'));
  });
});
