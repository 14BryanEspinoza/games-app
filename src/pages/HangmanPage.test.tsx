import {
  cleanup,
  fireEvent,
  render,
  screen,
  within,
} from '@testing-library/react';
import { MemoryRouter } from 'react-router';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { StatsProvider } from '@context';
import { loadStats } from '@utils/storage';
import { HangmanPage } from '@/pages/HangmanPage';

const renderPage = () =>
  render(
    <MemoryRouter>
      <StatsProvider>
        <HangmanPage />
      </StatsProvider>
    </MemoryRouter>,
  );

const getKeyboard = () => screen.getByRole('group', { name: 'Letras' });

const clickLetter = (letter: string) => {
  fireEvent.click(within(getKeyboard()).getByRole('button', { name: letter }));
};

const clickLetters = (letters: readonly string[]) => {
  for (const letter of letters) {
    clickLetter(letter);
  }
};

const JAVASCRIPT_LETTERS = ['J', 'A', 'V', 'S', 'C', 'R', 'I', 'P', 'T'];

beforeEach(() => {
  vi.spyOn(Math, 'random').mockReturnValue(0);
});

afterEach(() => {
  cleanup();
  vi.restoreAllMocks();
  localStorage.clear();
  document.documentElement.removeAttribute('data-theme');
});

describe('HangmanPage', () => {
  it('renders one key per letter of the Spanish alphabet', () => {
    renderPage();

    expect(within(getKeyboard()).getAllByRole('button')).toHaveLength(27);
    expect(
      within(getKeyboard()).getByRole('button', { name: 'Ñ' }),
    ).toBeInTheDocument();
  });

  it('starts with every tile masked', () => {
    renderPage();

    expect(
      screen.getByRole('img', { name: /palabra secreta/i }),
    ).toHaveAccessibleName('Palabra secreta: _ _ _ _ _ _ _ _ _ _');
    expect(screen.getByText('Mejor: 0')).toBeInTheDocument();
    expect(
      screen.getByText(
        'Categoría: Programación · Pista: Lenguaje que corre en el navegador',
      ),
    ).toBeInTheDocument();
  });

  it('reveals a hit and disables its key', () => {
    renderPage();

    clickLetter('J');

    expect(
      screen.getByRole('img', { name: /palabra secreta/i }),
    ).toHaveAccessibleName('Palabra secreta: J _ _ _ _ _ _ _ _ _');
    expect(
      within(getKeyboard()).getByRole('button', { name: 'J' }),
    ).toBeDisabled();
  });

  it('reports a miss with the remaining attempts', () => {
    renderPage();

    clickLetter('Z');

    const feedback = screen.getByText(/no está/);

    expect(feedback).toHaveTextContent('Z');
    expect(feedback).toHaveTextContent('5 intentos');
  });

  it('wins the round and shows the accumulated score', () => {
    renderPage();

    clickLetters(JAVASCRIPT_LETTERS);

    expect(screen.getByText(/¡Ganaste!/)).toHaveTextContent(
      'La palabra era JAVASCRIPT.',
    );
    expect(screen.getByLabelText('Puntaje')).toHaveTextContent('100');
    expect(screen.getByText('Mejor: 100')).toBeInTheDocument();

    const persisted = loadStats();

    if (persisted.status !== 'ok') {
      throw new Error('Expected persisted stats');
    }

    expect(persisted.stats.games.hangman).toEqual({
      played: 1,
      wins: 1,
      losses: 0,
      draws: 0,
      bestStreak: 1,
      currentStreak: 1,
      bestScore: 100,
    });

    for (const button of within(getKeyboard()).getAllByRole('button')) {
      expect(button).toBeDisabled();
    }
  });

  it('resets the board with a new word and keeps the score', () => {
    renderPage();

    clickLetters(JAVASCRIPT_LETTERS);
    fireEvent.click(screen.getByRole('button', { name: /nueva palabra/i }));

    expect(
      screen.getByRole('img', { name: /palabra secreta/i }),
    ).toHaveAccessibleName('Palabra secreta: _ _ _ _ _ _ _ _ _ _');
    expect(
      screen.getByText('Adivina la palabra. Te quedan 6 intentos.'),
    ).toBeInTheDocument();
    expect(screen.getByLabelText('Puntaje')).toHaveTextContent('100');
    expect(
      within(getKeyboard()).getByRole('button', { name: 'J' }),
    ).toBeEnabled();
  });

  it('links back to the hub', () => {
    renderPage();

    expect(
      screen.getByRole('link', { name: 'Volver al inicio' }),
    ).toHaveAttribute('href', '/');
  });
});
