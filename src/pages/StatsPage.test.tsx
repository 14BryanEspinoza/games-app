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
import type { ArcadeStats, GameStats } from '@models/score';
import { createStatsState } from '@reducers/statsReducer';
import { encodeStats, loadStats, STATS_STORAGE_KEY } from '@utils/storage';
import { StatsPage } from '@/pages/StatsPage';

const makeStats = (overrides: Partial<GameStats> = {}): GameStats => ({
  played: 0,
  wins: 0,
  losses: 0,
  draws: 0,
  bestStreak: 0,
  currentStreak: 0,
  bestScore: 0,
  ...overrides,
});

const sampleStats = (): ArcadeStats => ({
  games: {
    'rps-classic': makeStats({
      played: 4,
      wins: 3,
      losses: 1,
      bestStreak: 2,
      currentStreak: 1,
    }),
    'rps-advanced': makeStats(),
    hangman: makeStats({
      played: 2,
      wins: 1,
      losses: 1,
      bestStreak: 1,
      bestScore: 200,
    }),
    maze: makeStats({ played: 3, wins: 1, losses: 1, draws: 1, bestStreak: 1 }),
  },
});

const seedSample = () => {
  localStorage.setItem(STATS_STORAGE_KEY, encodeStats(sampleStats()));
};

const renderPage = () =>
  render(
    <MemoryRouter>
      <StatsProvider>
        <StatsPage />
      </StatsProvider>
    </MemoryRouter>,
  );

const cellsOf = (rowName: RegExp): (string | null)[] =>
  within(screen.getByRole('row', { name: rowName }))
    .getAllByRole('cell')
    .map((cell) => cell.textContent);

afterEach(() => {
  cleanup();
  vi.restoreAllMocks();
  localStorage.clear();
  document.title = '';
  document.documentElement.removeAttribute('data-theme');
});

describe('StatsPage', () => {
  it('shows the empty state when no game was played', () => {
    renderPage();

    expect(
      screen.getByRole('heading', { level: 1, name: 'Estadísticas' }),
    ).toBeInTheDocument();
    expect(
      screen.getByText('Todavía no jugaste ninguna partida.'),
    ).toBeInTheDocument();
    expect(screen.queryByRole('table')).not.toBeInTheDocument();
  });

  it('renders the seeded numbers and win rates', () => {
    seedSample();

    renderPage();

    expect(
      screen.getByRole('table', { name: 'Estadísticas por juego' }),
    ).toBeInTheDocument();
    expect(
      screen.getByRole('region', { name: 'Estadísticas por juego' }),
    ).toHaveAttribute('tabindex', '0');
    expect(
      within(
        screen.getByRole('row', { name: /Piedra, Papel o Tijera/ }),
      ).getByRole('rowheader'),
    ).toHaveTextContent('Piedra, Papel o Tijera');

    expect(cellsOf(/Piedra, Papel o Tijera/)).toEqual([
      '4',
      '3',
      '1',
      '0',
      '75%',
      '2',
      '1',
      '—',
    ]);
    expect(cellsOf(/Ahorcado/)).toEqual([
      '2',
      '1',
      '1',
      '0',
      '50%',
      '1',
      '0',
      '200',
    ]);
    expect(cellsOf(/Lagarto y Spock/)).toEqual([
      '0',
      '0',
      '0',
      '0',
      '—',
      '0',
      '0',
      '—',
    ]);
  });

  it('requires confirmation before resetting the statistics', () => {
    seedSample();

    renderPage();

    fireEvent.click(
      screen.getByRole('button', { name: 'Borrar estadísticas' }),
    );
    expect(
      screen.getByRole('group', { name: 'Confirmar borrado' }),
    ).toBeInTheDocument();
    expect(
      screen.getByText('¿Borrar todas las estadísticas?'),
    ).toBeInTheDocument();
    expect(screen.getByRole('table')).toBeInTheDocument();

    fireEvent.click(screen.getByRole('button', { name: 'Cancelar' }));

    expect(
      screen.queryByText('¿Borrar todas las estadísticas?'),
    ).not.toBeInTheDocument();
    expect(screen.getByRole('table')).toBeInTheDocument();

    fireEvent.click(
      screen.getByRole('button', { name: 'Borrar estadísticas' }),
    );
    fireEvent.click(screen.getByRole('button', { name: 'Confirmar' }));

    expect(
      screen.getByText('Todavía no jugaste ninguna partida.'),
    ).toBeInTheDocument();
    expect(loadStats()).toEqual({ status: 'ok', stats: createStatsState() });
  });

  it('warns about a corrupt payload and starts from zero', () => {
    localStorage.setItem(STATS_STORAGE_KEY, '{not-json');

    renderPage();

    expect(screen.getByRole('status')).toHaveTextContent(
      'No pudimos leer las estadísticas guardadas; empezamos de cero.',
    );
    expect(
      screen.getByText('Todavía no jugaste ninguna partida.'),
    ).toBeInTheDocument();
  });

  it('resets a single game without touching the others', () => {
    seedSample();

    renderPage();

    fireEvent.click(screen.getByRole('button', { name: 'Reiniciar Ahorcado' }));

    expect(
      screen.getByRole('group', { name: 'Confirmar reinicio de Ahorcado' }),
    ).toBeInTheDocument();

    fireEvent.click(screen.getByRole('button', { name: 'Confirmar' }));

    expect(cellsOf(/Ahorcado/)).toEqual([
      '0',
      '0',
      '0',
      '0',
      '—',
      '0',
      '0',
      '—',
    ]);
    expect(cellsOf(/Piedra, Papel o Tijera/)).toEqual([
      '4',
      '3',
      '1',
      '0',
      '75%',
      '2',
      '1',
      '—',
    ]);

    const persisted = loadStats();

    if (persisted.status !== 'ok') {
      throw new Error('Expected persisted stats');
    }

    expect(persisted.stats.games.hangman.played).toBe(0);
    expect(persisted.stats.games['rps-classic'].played).toBe(4);
  });
});
