import { FaUndo } from 'react-icons/fa';
import { Link } from 'react-router';
import { RpsChoiceGrid, RpsRoundResult, RpsScoreboard } from '@components';
import { useStats } from '@context';
import { useRpsGame } from '@hooks/useRpsGame';
import type { RpsMode } from '@models/rps';
import { RPS_CHOICES_BY_MODE } from '@models/rps';
import { getGameEntry } from '@models/gameCatalog';

export const RpsPage = ({ mode }: { mode: RpsMode }) => {
  const game = getGameEntry(
    mode === 'classic' ? 'rps-classic' : 'rps-advanced',
  );
  const { record } = useStats();
  const { state, lastRound, play, reset } = useRpsGame({
    mode,
    onOutcome: (outcome) =>
      record(mode === 'classic' ? 'rps-classic' : 'rps-advanced', outcome),
  });

  return (
    <section className="mx-auto max-w-3xl space-y-6">
      <header className="space-y-3 text-center sm:text-left">
        <span className="inline-flex rounded-full border border-border bg-surface-muted px-3 py-1 text-xs font-semibold tracking-wide text-accent uppercase">
          {mode === 'classic' ? 'Modo clásico' : 'Modo avanzado'}
        </span>

        <h1 className="text-3xl font-extrabold text-text sm:text-4xl">
          {game.title}
        </h1>

        <p className="text-sm text-text-muted sm:text-base">
          {game.description}
        </p>
      </header>

      <RpsScoreboard
        playerScore={state.playerScore}
        computerScore={state.computerScore}
        currentStreak={state.currentStreak}
        bestStreak={state.bestStreak}
        rounds={state.rounds.length}
      />

      <RpsRoundResult round={lastRound} />

      <RpsChoiceGrid choices={RPS_CHOICES_BY_MODE[mode]} onPlay={play} />

      <div className="flex flex-col items-center gap-3 sm:flex-row sm:justify-between">
        <button
          type="button"
          onClick={reset}
          className="inline-flex items-center gap-2 rounded-full border border-border bg-surface px-4 py-2 text-sm font-semibold text-primary transition-colors hover:border-primary hover:bg-surface-muted"
        >
          <FaUndo aria-hidden="true" className="size-3.5" />
          Reiniciar marcador
        </button>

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
