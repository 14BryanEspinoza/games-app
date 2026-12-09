import { Suspense, useEffect, useRef } from 'react';
import { Link, NavLink, Outlet, useLocation } from 'react-router';
import { ThemeToggle } from '@components/Atoms/ThemeToggle';
import { useDocumentMeta } from '@hooks/useDocumentMeta';

export const AppLayout = () => {
  const location = useLocation();
  const mainRef = useRef<HTMLElement>(null);
  const isInitialRender = useRef(true);

  useEffect(() => {
    if (isInitialRender.current) {
      isInitialRender.current = false;
      return;
    }

    mainRef.current?.focus();
  }, [location.pathname]);

  useDocumentMeta(location.pathname);

  return (
    <div className="flex min-h-dvh flex-col bg-bg text-text">
      <a
        href="#contenido"
        className="sr-only focus:not-sr-only focus:absolute focus:top-4 focus:left-4 focus:z-50 focus:rounded-card focus:bg-primary focus:px-4 focus:py-2 focus:font-semibold focus:text-bg"
      >
        Saltar al contenido
      </a>

      <header className="border-b border-border bg-surface/80 backdrop-blur">
        <div className="mx-auto flex w-full max-w-5xl items-center justify-between gap-4 p-4 sm:px-6">
          <Link
            to="/"
            className="text-lg font-extrabold tracking-tight text-primary"
          >
            Games App
          </Link>

          <nav
            aria-label="Navegación principal"
            className="flex items-center gap-2"
          >
            <NavLink
              to="/"
              end
              className={({ isActive }) =>
                `rounded-full px-3 py-1.5 text-sm font-medium transition-colors ${
                  isActive
                    ? 'bg-surface-muted text-primary'
                    : 'text-text-muted hover:text-text'
                }`
              }
            >
              Inicio
            </NavLink>

            <NavLink
              to="/daily"
              className={({ isActive }) =>
                `rounded-full px-3 py-1.5 text-sm font-medium transition-colors ${
                  isActive
                    ? 'bg-surface-muted text-primary'
                    : 'text-text-muted hover:text-text'
                }`
              }
            >
              Reto diario
            </NavLink>

            <NavLink
              to="/stats"
              className={({ isActive }) =>
                `rounded-full px-3 py-1.5 text-sm font-medium transition-colors ${
                  isActive
                    ? 'bg-surface-muted text-primary'
                    : 'text-text-muted hover:text-text'
                }`
              }
            >
              Estadísticas
            </NavLink>

            <ThemeToggle />
          </nav>
        </div>
      </header>

      <main
        id="contenido"
        ref={mainRef}
        tabIndex={-1}
        className="mx-auto w-full max-w-5xl flex-1 px-4 py-10 focus:outline-none sm:px-6"
      >
        <Suspense
          fallback={
            <p role="status" className="text-sm text-text-muted">
              Cargando…
            </p>
          }
        >
          <Outlet />
        </Suspense>
      </main>

      <footer className="border-t border-border px-4 py-6 text-center text-xs text-text-muted">
        © 2026 Bryan Espinoza
      </footer>
    </div>
  );
};
