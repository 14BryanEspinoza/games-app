import { cleanup, render, screen } from '@testing-library/react';
import { afterEach, describe, expect, it } from 'vitest';
import App from '@/App';

afterEach(() => {
  cleanup();
  localStorage.clear();
  document.documentElement.removeAttribute('data-theme');
});

describe('App', () => {
  it('renders the game hub heading', () => {
    render(<App />);

    expect(
      screen.getByRole('heading', { level: 1, name: 'Elige tu juego' }),
    ).toBeInTheDocument();
  });
});
