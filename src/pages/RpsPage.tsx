import { useEffect, useMemo, useRef } from 'react';
import { FaUndo } from 'react-icons/fa';
import { Link, useSearchParams } from 'react-router';
import { DailyBanner } from '@components/Molecules/DailyBanner';
import { RpsChoiceGrid } from '@components/Molecules/RpsChoiceGrid';
import { RpsRoundResult } from '@components/Molecules/RpsRoundResult';
import { RpsScoreboard } from '@components/Molecules/RpsScoreboard';
import { useStats } from '@context';
import { useDailyProgress } from '@hooks/useDailyProgress';
import { useRpsGame } from '@hooks/useRpsGame';
import type { RpsFormat, RpsMode } from '@models/rps';
import { RPS_BEST_OF_WINS, RPS_CHOICES_BY_MODE } from '@models/rps';
import { getGameEntry } from '@models/gameCatalog';
import { createDailyRandom } from '@utils';

const FORMAT_LABELS: Record<RpsFormat, string> = {
  endless: 'Sin límite',
  'best-of-5': 'Mejor de 5',
};

const FORMAT_BUTTON_CLASS = (active: boolean): string =>
  `rounded-full border px-4 py-2 text-sm font-semibold transition-colors ${
    active
      ? 'border-primary bg-primary/10 text-primary'
      : 'border-border bg-surface text-text-muted hover:border-primary hover:text-primary'
  }`;

export const RpsPage = ({ mode }: { mode: RpsMode }) => {
  const game = getGameEntry(
    mode === 'classic' ? 'rps-classic' : 'rps-advanced',
  );
  const { record } = useStats();
  const [searchParams] = useSearchParams();
  const isDaily = searchParams.get('daily') === '1';
  const { date, recordResult } = useDailyProgress();
  const rng = useMemo(
    () => (isDaily ? createDailyRandom() : undefined),
    [isDaily],
  );

  const { state, lastRound, isOver, play, reset, setFormat } = useRpsGame({
    mode,
    format: isDaily ? 'best-of-5' : 'endless',
    rng,
    onOutcome: (outcome) => record(game.id, outcome),
  });

  const reportedRef = useRef(false);
  const previousDailyRef = useRef(isDaily);

  useEffect(() => {
    if (previousDailyRef.current === isDaily) return;

    previousDailyRef.current = isDaily;
    reset();
    setFormat(isDaily ? 'best-of-5' : 'endless');
  }, [isDaily, reset, setFormat]);

  useEffect(() => {
    if (!isDaily) return;

    if (!isOver) {
      reportedRef.current = false;
      return;
    }

    if (reportedRef.current) return;

    reportedRef.current = true;
    recordResult(
      game.id,
      state.playerScore > state.computerScore ? 'win' : 'loss',
    );
  }, [
    isDaily,
    isOver,
    state.playerScore,
    state.computerScore,
    game.id,
    recordResult,
  ]);

  const dailyWinner = state.playerScore > state.computerScore ? 'win' : 'loss';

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

      {isDaily && <DailyBanner date={date} />}

      {!isDaily && (
        <div className="space-y-2">
          <div
            role="group"
            aria-label="Formato de la partida"
            className="flex flex-wrap justify-center gap-2"
          >
            {(Object.keys(FORMAT_LABELS) as RpsFormat[]).map((format) => (
              <button
                key={format}
                type="button"
                aria-pressed={state.format === format}
                onClick={() => setFormat(format)}
                className={FORMAT_BUTTON_CLASS(state.format === format)}
              >
                {FORMAT_LABELS[format]}
              </button>
            ))}
          </div>

          <p className="text-center text-xs text-text-muted">
            {state.format === 'best-of-5'
              ? `Primero a ${RPS_BEST_OF_WINS} victorias.`
              : 'Sin límite de rondas; reinicia cuando quieras.'}
          </p>
        </div>
      )}

      <RpsScoreboard
        playerScore={state.playerScore}
        computerScore={state.computerScore}
        currentStreak={state.currentStreak}
        bestStreak={state.bestStreak}
        rounds={state.rounds.length}
      />

      <RpsRoundResult round={lastRound} />

      {isOver && (
        <p
          role="status"
          className="rounded-card border border-primary/40 bg-primary/10 px-4 py-3 text-center text-sm font-semibold text-primary"
        >
          {dailyWinner === 'win'
            ? 'Ganaste la partida'
            : 'La máquina ganó la partida'}
          {` · ${state.playerScore}–${state.computerScore}. Reinicia el marcador para jugar otra vez.`}
        </p>
      )}

      <RpsChoiceGrid
        choices={RPS_CHOICES_BY_MODE[mode]}
        onPlay={play}
        disabled={isOver}
      />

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
