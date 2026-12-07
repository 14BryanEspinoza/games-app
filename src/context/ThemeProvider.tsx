import { useEffect, useState, type ReactNode } from 'react';
import { ThemeContext, type Theme } from './themeContext';

const THEME_KEY = 'theme';

const isTheme = (value: string | null | undefined): value is Theme =>
  value === 'light' || value === 'dark';

const readStoredTheme = (): Theme | null => {
  try {
    const stored = localStorage.getItem(THEME_KEY);

    return isTheme(stored) ? stored : null;
  } catch {
    return null;
  }
};

const initialTheme = (): Theme => {
  const attribute = document.documentElement.dataset.theme;

  if (isTheme(attribute)) return attribute;

  return readStoredTheme() ?? 'dark';
};

const persistTheme = (theme: Theme): void => {
  try {
    localStorage.setItem(THEME_KEY, theme);
  } catch {
    // Blocked storage must not crash the provider; the DOM attribute still updates.
  }
};

export const ThemeProvider = ({ children }: { children: ReactNode }) => {
  const [theme, setTheme] = useState<Theme>(initialTheme);

  useEffect(() => {
    document.documentElement.dataset.theme = theme;
  }, [theme]);

  const toggleTheme = () => {
    const next = theme === 'dark' ? 'light' : 'dark';

    setTheme(next);
    persistTheme(next);
  };

  return (
    <ThemeContext.Provider value={{ theme, toggleTheme }}>
      {children}
    </ThemeContext.Provider>
  );
};
