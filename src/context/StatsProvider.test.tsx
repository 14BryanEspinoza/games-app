import { cleanup, fireEvent, render, screen } from '@testing-library/react';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { StatsProvider, useStats } from '@context';
import type { ArcadeStats, GameStats } from '@models/score';
import { createStatsState } from '@reducers/statsReducer';
import { encodeStats, loadStats, STATS_STORAGE_KEY } from '@utils/storage';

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

const seedStats = (): ArcadeStats => ({
  games: {
    'rps-classic': makeStats({ played: 2, wins: 1, losses: 1, bestStreak: 1 }),
    'rps-advanced': makeStats(),
    hangman: makeStats({ played: 1, losses: 1, bestScore: 60 }),
    maze: makeStats(),
  },
});

const StatsProbe = () => {
  const { stats, status, record, reset } = useStats();

  return (
    <div>
      <span>{`estado: ${status}`}</span>
      <span>{`jugadas: ${stats.games.hangman.played}`}</span>
      <span>{`derrotas: ${stats.games.hangman.losses}`}</span>
      <span>{`mejor puntaje: ${stats.games.hangman.bestScore}`}</span>

      <button type="button" onClick={() => record('hangman', 'win', 120)}>
        Registrar victoria
      </button>
      <button type="button" onClick={() => record('hangman', 'loss', 40)}>
        Registrar derrota
      </button>
      <button type="button" onClick={reset}>
        Reiniciar
      </button>
    </div>
  );
};

const renderProvider = () =>
  render(
    <StatsProvider>
      <StatsProbe />
    </StatsProvider>,
  );

beforeEach(() => {
  localStorage.clear();
});

afterEach(() => {
  cleanup();
  vi.restoreAllMocks();
  localStorage.clear();
  document.documentElement.removeAttribute('data-theme');
});

describe('StatsProvider', () => {
  it('starts empty when nothing is stored', () => {
    renderProvider();

    expect(screen.getByText('estado: empty')).toBeInTheDocument();
    expect(screen.getByText('jugadas: 0')).toBeInTheDocument();
    expect(screen.getByText('mejor puntaje: 0')).toBeInTheDocument();
  });

  it('loads an existing payload', () => {
    localStorage.setItem(STATS_STORAGE_KEY, encodeStats(seedStats()));

    renderProvider();

    expect(screen.getByText('estado: ok')).toBeInTheDocument();
    expect(screen.getByText('jugadas: 1')).toBeInTheDocument();
    expect(screen.getByText('derrotas: 1')).toBeInTheDocument();
    expect(screen.getByText('mejor puntaje: 60')).toBeInTheDocument();
  });

  it('persists every record under the stats key', () => {
    renderProvider();

    fireEvent.click(screen.getByRole('button', { name: 'Registrar victoria' }));
    fireEvent.click(screen.getByRole('button', { name: 'Registrar derrota' }));

    expect(screen.getByText('jugadas: 2')).toBeInTheDocument();
    expect(screen.getByText('derrotas: 1')).toBeInTheDocument();
    expect(screen.getByText('mejor puntaje: 120')).toBeInTheDocument();

    const persisted = loadStats();

    if (persisted.status !== 'ok') {
      throw new Error('Expected persisted stats');
    }

    expect(persisted.stats.games.hangman).toEqual({
      played: 2,
      wins: 1,
      losses: 1,
      draws: 0,
      bestStreak: 1,
      currentStreak: 0,
      bestScore: 120,
    });
  });

  it('resets the store and the persisted payload', () => {
    localStorage.setItem(STATS_STORAGE_KEY, encodeStats(seedStats()));

    renderProvider();

    fireEvent.click(screen.getByRole('button', { name: 'Reiniciar' }));

    expect(screen.getByText('jugadas: 0')).toBeInTheDocument();
    expect(screen.getByText('derrotas: 0')).toBeInTheDocument();
    expect(screen.getByText('mejor puntaje: 0')).toBeInTheDocument();
    expect(loadStats()).toEqual({ status: 'ok', stats: createStatsState() });
  });

  it('starts empty with the corrupt status for invalid storage', () => {
    localStorage.setItem(STATS_STORAGE_KEY, '{not-json');

    renderProvider();

    expect(screen.getByText('estado: corrupt')).toBeInTheDocument();
    expect(screen.getByText('jugadas: 0')).toBeInTheDocument();
  });

  it('renders with the unavailable status and skips saving when storage throws', () => {
    const getItem = vi
      .spyOn(Storage.prototype, 'getItem')
      .mockImplementation(() => {
        throw new Error('access denied');
      });
    const setItem = vi
      .spyOn(Storage.prototype, 'setItem')
      .mockImplementation(() => {
        throw new Error('access denied');
      });

    renderProvider();

    expect(getItem).toHaveBeenCalled();
    expect(screen.getByText('estado: unavailable')).toBeInTheDocument();
    expect(screen.getByText('jugadas: 0')).toBeInTheDocument();
    expect(setItem).not.toHaveBeenCalled();
  });

  it('throws when useStats is used outside the provider', () => {
    vi.spyOn(console, 'error').mockImplementation(() => {});

    const Orphan = () => {
      useStats();

      return null;
    };

    expect(() => render(<Orphan />)).toThrow(
      'useStats must be used within a StatsProvider',
    );
  });
});
