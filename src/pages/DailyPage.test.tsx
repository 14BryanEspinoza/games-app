import { cleanup, render, screen } from '@testing-library/react';
import { MemoryRouter } from 'react-router';
import { afterEach, describe, expect, it } from 'vitest';
import { GAME_CATALOG } from '@models';
import { getTodayKey } from '@models/daily';
import { recordDailyResult } from '@utils/dailyStorage';
import { DailyPage } from '@/pages/DailyPage';

const renderPage = () =>
  render(
    <MemoryRouter>
      <DailyPage />
    </MemoryRouter>,
  );

afterEach(() => {
  cleanup();
  localStorage.clear();
});

describe('DailyPage', () => {
  it('lists every game with a daily link and a pending status', () => {
    renderPage();

    expect(
      screen.getByRole('heading', { level: 1, name: 'Reto diario' }),
    ).toBeInTheDocument();

    for (const game of GAME_CATALOG) {
      expect(
        screen.getByRole('link', { name: `Jugar ${game.title}` }),
      ).toHaveAttribute('href', `${game.path}?daily=1`);
    }

    expect(screen.getAllByText('Pendiente')).toHaveLength(GAME_CATALOG.length);
  });

  it('shows the stored result for the current day', () => {
    recordDailyResult('hangman', { outcome: 'win', score: 100 }, getTodayKey());

    renderPage();

    expect(screen.getByText('Ganaste · 100 puntos')).toBeInTheDocument();
    expect(
      screen.getByRole('link', { name: 'Repetir Ahorcado' }),
    ).toHaveAttribute('href', '/hangman?daily=1');
  });
});
