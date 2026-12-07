import { cleanup, fireEvent, render, screen } from '@testing-library/react';
import { afterEach, beforeEach, describe, expect, it } from 'vitest';
import { ThemeProvider, useTheme } from '@context';

const ThemeProbe = () => {
  const { theme, toggleTheme } = useTheme();

  return (
    <div>
      <span>{`tema: ${theme}`}</span>
      <button type="button" onClick={toggleTheme}>
        Cambiar tema
      </button>
    </div>
  );
};

const resetTheme = () => {
  localStorage.clear();
  document.documentElement.removeAttribute('data-theme');
};

beforeEach(resetTheme);
afterEach(() => {
  cleanup();
  resetTheme();
});

describe('ThemeProvider', () => {
  it('defaults to dark without stored preferences', () => {
    render(
      <ThemeProvider>
        <ThemeProbe />
      </ThemeProvider>,
    );

    expect(screen.getByText('tema: dark')).toBeInTheDocument();
    expect(document.documentElement.dataset.theme).toBe('dark');
    expect(localStorage.getItem('theme')).toBeNull();
  });

  it('toggles the theme and persists it', () => {
    render(
      <ThemeProvider>
        <ThemeProbe />
      </ThemeProvider>,
    );

    fireEvent.click(screen.getByRole('button', { name: /cambiar tema/i }));

    expect(screen.getByText('tema: light')).toBeInTheDocument();
    expect(document.documentElement.dataset.theme).toBe('light');
    expect(localStorage.getItem('theme')).toBe('light');
  });

  it('honors a pre-set data-theme attribute', () => {
    document.documentElement.dataset.theme = 'light';

    render(
      <ThemeProvider>
        <ThemeProbe />
      </ThemeProvider>,
    );

    expect(screen.getByText('tema: light')).toBeInTheDocument();
    expect(document.documentElement.dataset.theme).toBe('light');
  });
});
