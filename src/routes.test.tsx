import {
  cleanup,
  fireEvent,
  render,
  screen,
  waitFor,
} from '@testing-library/react';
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

  return router;
};

afterEach(() => {
  cleanup();
  vi.restoreAllMocks();
  localStorage.clear();
  document.title = '';
  document.documentElement.removeAttribute('data-theme');
});

describe('routes', () => {
  it('renders the hub with a link per game', async () => {
    renderAt('/');

    expect(
      await screen.findByRole('heading', { level: 1, name: 'Elige tu juego' }),
    ).toBeInTheDocument();

    for (const game of GAME_CATALOG) {
      expect(
        screen.getByRole('link', { name: new RegExp(game.title, 'i') }),
      ).toHaveAttribute('href', game.path);
    }
  });

  it('renders the daily challenge screen for /daily', async () => {
    renderAt('/daily');

    expect(
      await screen.findByRole('heading', { level: 1, name: 'Reto diario' }),
    ).toBeInTheDocument();
    expect(
      screen.getByRole('link', { name: /jugar ahorcado/i }),
    ).toHaveAttribute('href', '/hangman?daily=1');
    expect(document.title).toBe('Reto diario — Games App');
  });

  it('renders the real Hangman screen for /hangman', async () => {
    renderAt('/hangman');

    expect(
      await screen.findByRole('heading', { level: 1, name: 'Ahorcado' }),
    ).toBeInTheDocument();
    expect(
      screen.getByRole('button', { name: 'Nueva palabra' }),
    ).toBeInTheDocument();
    expect(screen.queryByText('En construcción')).not.toBeInTheDocument();
  });

  it('renders the real Maze screen for /maze', async () => {
    renderAt('/maze');

    expect(
      await screen.findByRole('heading', { level: 1, name: 'Laberinto' }),
    ).toBeInTheDocument();
    expect(
      screen.getByRole('button', { name: 'Nuevo laberinto' }),
    ).toBeInTheDocument();
    expect(screen.queryByText('En construcción')).not.toBeInTheDocument();
  });

  for (const game of GAME_CATALOG.filter(
    (entry) => entry.id === 'rps-classic' || entry.id === 'rps-advanced',
  )) {
    it(`renders the real RPS screen for ${game.path}`, async () => {
      renderAt(game.path);

      expect(
        await screen.findByRole('heading', { level: 1, name: game.title }),
      ).toBeInTheDocument();
      expect(
        screen.getByRole('button', { name: 'Piedra' }),
      ).toBeInTheDocument();
      expect(screen.queryByText('En construcción')).not.toBeInTheDocument();
    });
  }

  it('limits the classic screen to three choices', async () => {
    renderAt('/rps/classic');

    await screen.findByRole('heading', {
      level: 1,
      name: 'Piedra, Papel o Tijera',
    });

    expect(screen.getByRole('button', { name: 'Tijera' })).toBeInTheDocument();
    expect(
      screen.queryByRole('button', { name: 'Lagarto' }),
    ).not.toBeInTheDocument();
    expect(
      screen.queryByRole('button', { name: 'Spock' }),
    ).not.toBeInTheDocument();
  });

  it('renders the full choice set on the advanced screen', async () => {
    renderAt('/rps/advanced');

    await screen.findByRole('heading', { level: 1, name: 'Lagarto y Spock' });

    for (const label of ['Piedra', 'Papel', 'Tijera', 'Lagarto', 'Spock']) {
      expect(screen.getByRole('button', { name: label })).toBeInTheDocument();
    }
  });

  it('renders the stats page for /stats', async () => {
    renderAt('/stats');

    expect(
      await screen.findByRole('heading', { level: 1, name: 'Estadísticas' }),
    ).toBeInTheDocument();
    expect(document.title).toBe('Estadísticas — Games App');
    expect(
      screen.getByText('Todavía no jugaste ninguna partida.'),
    ).toBeInTheDocument();
  });

  it('renders the not-found page for an unknown path', async () => {
    renderAt('/no-existe');

    expect(
      await screen.findByRole('heading', {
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

  it('navigates to a lazy route and focuses the main landmark', async () => {
    renderAt('/');

    fireEvent.click(screen.getByRole('link', { name: /laberinto/i }));

    expect(
      await screen.findByRole('heading', { level: 1, name: 'Laberinto' }),
    ).toBeInTheDocument();
    expect(document.activeElement).toBe(screen.getByRole('main'));
  });

  it('leaves daily mode when the same RPS route loses the flag', async () => {
    const router = renderAt('/rps/classic?daily=1');

    expect(await screen.findByText(/Reto diario ·/)).toBeInTheDocument();
    expect(
      screen.queryByRole('group', { name: 'Formato de la partida' }),
    ).not.toBeInTheDocument();

    await router.navigate('/rps/classic');

    await waitFor(() => {
      expect(screen.queryByText(/Reto diario ·/)).not.toBeInTheDocument();
      expect(
        screen.getByRole('button', { name: 'Sin límite' }),
      ).toHaveAttribute('aria-pressed', 'true');
    });
  });
});
