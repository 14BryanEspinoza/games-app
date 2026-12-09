import { cleanup, fireEvent, render, screen } from '@testing-library/react';
import { MemoryRouter } from 'react-router';
import { afterEach, describe, expect, it, vi } from 'vitest';
import { StatsProvider } from '@context';
import type { RpsMode } from '@models/rps';
import { loadStats } from '@utils/storage';
import { RpsPage } from '@/pages/RpsPage';

const renderPage = (mode: RpsMode) =>
  render(
    <MemoryRouter>
      <StatsProvider>
        <RpsPage mode={mode} />
      </StatsProvider>
    </MemoryRouter>,
  );

afterEach(() => {
  cleanup();
  vi.restoreAllMocks();
  localStorage.clear();
  document.documentElement.removeAttribute('data-theme');
});

describe('RpsPage', () => {
  it('renders only the three classic choices', () => {
    renderPage('classic');

    expect(screen.getByRole('button', { name: 'Piedra' })).toBeInTheDocument();
    expect(screen.getByRole('button', { name: 'Papel' })).toBeInTheDocument();
    expect(screen.getByRole('button', { name: 'Tijera' })).toBeInTheDocument();
    expect(
      screen.queryByRole('button', { name: 'Lagarto' }),
    ).not.toBeInTheDocument();
    expect(
      screen.queryByRole('button', { name: 'Spock' }),
    ).not.toBeInTheDocument();
  });

  it('renders the five advanced choices', () => {
    renderPage('advanced');

    for (const label of ['Piedra', 'Papel', 'Tijera', 'Lagarto', 'Spock']) {
      expect(screen.getByRole('button', { name: label })).toBeInTheDocument();
    }
  });

  it('updates the score and the result after a win', () => {
    vi.spyOn(Math, 'random').mockReturnValue(0);

    renderPage('classic');

    fireEvent.click(screen.getByRole('button', { name: 'Papel' }));

    expect(screen.getByLabelText('Puntaje tú')).toHaveTextContent('1');
    expect(screen.getByText('Ganaste la ronda')).toBeInTheDocument();

    const persisted = loadStats();

    if (persisted.status !== 'ok') {
      throw new Error('Expected persisted stats');
    }

    expect(persisted.stats.games['rps-classic']).toEqual({
      played: 1,
      wins: 1,
      losses: 0,
      draws: 0,
      bestStreak: 1,
      currentStreak: 1,
      bestScore: 0,
    });
  });

  it('resets the scoreboard with the reset button', () => {
    vi.spyOn(Math, 'random').mockReturnValue(0);

    renderPage('classic');

    fireEvent.click(screen.getByRole('button', { name: 'Papel' }));
    fireEvent.click(
      screen.getByRole('button', { name: /reiniciar marcador/i }),
    );

    expect(screen.getByLabelText('Puntaje tú')).toHaveTextContent('0');
    expect(
      screen.getByText('Elige una opción para jugar.'),
    ).toBeInTheDocument();
  });

  it('links back to the hub', () => {
    renderPage('classic');

    expect(
      screen.getByRole('link', { name: 'Volver al inicio' }),
    ).toHaveAttribute('href', '/');
  });

  it('ends a best-of-5 match after three wins and disables the choices', () => {
    vi.spyOn(Math, 'random').mockReturnValue(0);

    renderPage('classic');

    fireEvent.click(screen.getByRole('button', { name: 'Mejor de 5' }));

    for (let round = 0; round < 3; round += 1) {
      fireEvent.click(screen.getByRole('button', { name: 'Papel' }));
    }

    expect(screen.getByText(/Ganaste la partida/)).toHaveTextContent('3–0');
    expect(screen.getByRole('button', { name: 'Papel' })).toBeDisabled();

    fireEvent.click(
      screen.getByRole('button', { name: /reiniciar marcador/i }),
    );

    expect(screen.getByLabelText('Puntaje tú')).toHaveTextContent('0');
    expect(screen.getByRole('button', { name: 'Papel' })).toBeEnabled();
  });
});
