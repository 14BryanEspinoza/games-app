import { Link } from 'react-router';
import { useDailyProgress } from '@hooks/useDailyProgress';
import type { Outcome } from '@models/game';
import { GAME_CATALOG } from '@models';
import { formatDailyDate } from '@models/daily';

const OUTCOME_LABELS: Record<Outcome, string> = {
  win: 'Ganaste',
  loss: 'Perdiste',
  draw: 'Empate',
};

export const DailyPage = () => {
  const { date, record } = useDailyProgress();

  return (
    <section className="mx-auto max-w-4xl space-y-6">
      <header className="space-y-3 text-center sm:text-left">
        <span className="inline-flex rounded-full border border-primary/40 bg-primary/10 px-3 py-1 text-xs font-semibold tracking-wide text-primary uppercase">
          Reto diario
        </span>

        <h1 className="text-3xl font-extrabold text-text sm:text-4xl">
          Reto diario
        </h1>

        <p className="text-sm text-text-muted sm:text-base">
          {`${formatDailyDate(date)} · El mismo desafío para todos. Se reinicia a medianoche.`}
        </p>
      </header>

      <div className="grid gap-4 sm:grid-cols-2">
        {GAME_CATALOG.map((game) => {
          const result = record.results[game.id];

          return (
            <article
              key={game.id}
              className="glass-panel flex h-full flex-col gap-3 rounded-card p-5"
            >
              <h2 className="text-lg font-bold text-text">{game.title}</h2>

              <p className="flex-1 text-sm text-text-muted">
                {game.description}
              </p>

              <p className="text-xs font-semibold text-text-muted">
                {result
                  ? `${OUTCOME_LABELS[result.outcome]}${
                      result.score > 0 ? ` · ${result.score} puntos` : ''
                    }`
                  : 'Pendiente'}
              </p>

              <Link
                to={`${game.path}?daily=1`}
                className="inline-flex items-center justify-center rounded-full border border-border bg-surface px-4 py-2 text-sm font-semibold text-primary transition-colors hover:border-primary hover:bg-surface-muted"
              >
                {result ? `Repetir ${game.title}` : `Jugar ${game.title}`}
              </Link>
            </article>
          );
        })}
      </div>

      <div className="flex justify-center">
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
