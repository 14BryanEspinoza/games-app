import { cleanup, fireEvent, render, screen } from '@testing-library/react';
import { createMemoryRouter, RouterProvider } from 'react-router';
import { afterEach, describe, expect, it } from 'vitest';
import { ThemeProvider } from '@context';
import { GAME_CATALOG } from '@models';
import { routes } from '@/routes';

const renderAt = (path: string) => {
  const router = createMemoryRouter(routes, { initialEntries: [path] });

  render(
    <ThemeProvider>
      <RouterProvider router={router} />
    </ThemeProvider>,
  );
};

afterEach(() => {
  cleanup();
  localStorage.clear();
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

  for (const game of GAME_CATALOG) {
    it(`renders the placeholder for ${game.path}`, () => {
      renderAt(game.path);

      expect(
        screen.getByRole('heading', { level: 1, name: game.title }),
      ).toBeInTheDocument();
      expect(screen.getByText('En construcción')).toBeInTheDocument();
      expect(
        screen.getByText('Este juego estará disponible muy pronto.'),
      ).toBeInTheDocument();
    });
  }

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

  it('navigates to a game placeholder when a card is clicked', async () => {
    renderAt('/');

    fireEvent.click(screen.getByRole('link', { name: /laberinto/i }));

    expect(
      await screen.findByRole('heading', { level: 1, name: 'Laberinto' }),
    ).toBeInTheDocument();
  });
});
