import { useState } from 'react';
import { Link } from 'react-router';
import { ResetGameButton } from '@components/Molecules/ResetGameButton';
import { StatsTable } from '@components/Organisms/StatsTable';
import { useStats } from '@context';
import { GAME_CATALOG } from '@models/gameCatalog';

const WARNINGS = {
  corrupt: 'No pudimos leer las estadísticas guardadas; empezamos de cero.',
  unavailable:
    'Tu navegador bloquea el almacenamiento local; las estadísticas no se guardarán.',
} as const;

export const StatsPage = () => {
  const { stats, status, reset, resetGame } = useStats();
  const [confirming, setConfirming] = useState(false);

  const hasGames = GAME_CATALOG.some((game) => stats.games[game.id].played > 0);
  const warning =
    status === 'corrupt' || status === 'unavailable' ? WARNINGS[status] : null;

  const confirmReset = () => {
    reset();
    setConfirming(false);
  };

  return (
    <section className="mx-auto max-w-4xl space-y-6">
      <header className="space-y-3">
        <h1 className="text-3xl font-extrabold text-text sm:text-4xl">
          Estadísticas
        </h1>

        <p className="text-sm text-text-muted sm:text-base">
          Tu historial en este navegador. Se guarda localmente.
        </p>
      </header>

      {warning && (
        <p
          role="status"
          className="rounded-card border border-warning/40 bg-warning/10 px-4 py-3 text-sm text-warning"
        >
          {warning}
        </p>
      )}

      {hasGames ? (
        <StatsTable stats={stats} />
      ) : (
        <p className="rounded-card border border-border bg-surface-muted/70 px-4 py-6 text-center text-sm text-text-muted">
          Todavía no jugaste ninguna partida.
        </p>
      )}

      {hasGames && (
        <section className="space-y-3">
          <h2 className="text-lg font-bold text-text">Reiniciar un juego</h2>

          <div className="grid gap-2 sm:grid-cols-2">
            {GAME_CATALOG.map((game) => (
              <ResetGameButton
                key={game.id}
                gameTitle={game.title}
                onReset={() => resetGame(game.id)}
              />
            ))}
          </div>
        </section>
      )}

      <div className="flex flex-col items-center gap-3 sm:flex-row sm:justify-between">
        {confirming ? (
          <div
            role="group"
            aria-label="Confirmar borrado"
            className="flex flex-col items-center gap-2 sm:flex-row"
          >
            <p className="text-sm text-text-muted">
              ¿Borrar todas las estadísticas?
            </p>

            <button
              type="button"
              onClick={confirmReset}
              className="inline-flex rounded-full border border-border bg-surface px-4 py-2 text-sm font-semibold text-primary transition-colors hover:border-primary hover:bg-surface-muted"
            >
              Confirmar
            </button>

            <button
              type="button"
              onClick={() => setConfirming(false)}
              className="inline-flex rounded-full border border-border bg-surface px-4 py-2 text-sm font-semibold text-text-muted transition-colors hover:border-primary hover:bg-surface-muted"
            >
              Cancelar
            </button>
          </div>
        ) : (
          <button
            type="button"
            onClick={() => setConfirming(true)}
            className="inline-flex rounded-full border border-border bg-surface px-4 py-2 text-sm font-semibold text-primary transition-colors hover:border-primary hover:bg-surface-muted"
          >
            Borrar estadísticas
          </button>
        )}

        <Link
          to="/"
          className="inline-flex rounded-full border border-border bg-surface px-4 py-2 text-sm font-semibold text-primary transition-colors hover:border-primary hover:bg-surface-muted"
        >
          Volver al inicio
        </Link>
      </div>
    </section>
  );
};
