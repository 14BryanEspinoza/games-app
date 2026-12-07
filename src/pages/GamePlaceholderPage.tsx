import { Link } from 'react-router';
import type { GameId } from '@models/game';
import { getGameEntry } from '@models/gameCatalog';

export const GamePlaceholderPage = ({ gameId }: { gameId: GameId }) => {
  const game = getGameEntry(gameId);

  return (
    <section className="mx-auto max-w-xl space-y-4 text-center">
      <span className="inline-flex rounded-full border border-border bg-surface-muted px-3 py-1 text-xs font-semibold tracking-wide text-accent uppercase">
        En construcción
      </span>

      <h1 className="text-3xl font-extrabold text-balance text-text sm:text-4xl">
        {game.title}
      </h1>

      <p className="text-sm text-text-muted sm:text-base">
        Este juego estará disponible muy pronto.
      </p>

      <Link
        to="/"
        className="inline-flex rounded-full border border-border bg-surface px-4 py-2 text-sm font-semibold text-primary transition-colors hover:border-primary hover:bg-surface-muted"
      >
        Volver al inicio
      </Link>
    </section>
  );
};
