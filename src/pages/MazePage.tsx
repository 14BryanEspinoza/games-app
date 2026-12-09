import { useMemo } from 'react';
import { FaUndo } from 'react-icons/fa';
import { Link, useSearchParams } from 'react-router';
import { DailyBanner } from '@components/Molecules/DailyBanner';
import { MazeBoard } from '@components/Molecules/MazeBoard';
import { MazeControls } from '@components/Molecules/MazeControls';
import { useStats } from '@context';
import { useDailyProgress } from '@hooks/useDailyProgress';
import { useMazeGame } from '@hooks/useMazeGame';
import { useMazeKeyboard } from '@hooks/useMazeKeyboard';
import { getGameEntry } from '@models/gameCatalog';
import { MAZE_SIZE } from '@models/maze';
import { createDailyRandom, generateMaze } from '@utils';

export const MazePage = () => {
  const game = getGameEntry('maze');
  const { record } = useStats();
  const [searchParams] = useSearchParams();
  const isDaily = searchParams.get('daily') === '1';
  const { date, recordResult } = useDailyProgress();

  const createMaze = useMemo(
    () =>
      isDaily ? () => generateMaze(MAZE_SIZE, createDailyRandom()) : undefined,
    [isDaily],
  );

  const { state, move, regenerate } = useMazeGame({
    createMaze,
    onOutcome: (outcome) => {
      record('maze', outcome);

      if (isDaily) recordResult('maze', outcome);
    },
  });

  useMazeKeyboard(move, state.status === 'playing');

  const statusText =
    state.status === 'won'
      ? `¡Ganaste! Llegaste a la meta en ${state.moves} movimientos.`
      : `Movimientos: ${state.moves}. Posición: fila ${state.player.row + 1}, columna ${state.player.col + 1}.`;
  const statusTone =
    state.status === 'won' ? 'text-success' : 'text-text-muted';

  return (
    <section className="mx-auto max-w-3xl space-y-6">
      <header className="space-y-3 text-center sm:text-left">
        <h1 className="text-3xl font-extrabold text-text sm:text-4xl">
          {game.title}
        </h1>

        <p className="text-sm text-text-muted sm:text-base">
          {game.description}
        </p>
      </header>

      {isDaily && <DailyBanner date={date} />}

      <div
        role="status"
        aria-live="polite"
        className="rounded-card border border-border bg-surface-muted/70 px-4 py-3 text-center"
      >
        <p className={`text-sm font-semibold ${statusTone}`}>{statusText}</p>
      </div>

      <MazeBoard maze={state.maze} player={state.player} />

      <p className="text-center text-sm text-text-muted">
        También puedes usar las flechas o WASD.
      </p>

      <div className="flex justify-center">
        <MazeControls onMove={move} disabled={state.status === 'won'} />
      </div>

      <div className="flex flex-col items-center gap-3 sm:flex-row sm:justify-between">
        <button
          type="button"
          onClick={regenerate}
          className="inline-flex items-center gap-2 rounded-full border border-border bg-surface px-4 py-2 text-sm font-semibold text-primary transition-colors hover:border-primary hover:bg-surface-muted"
        >
          <FaUndo aria-hidden="true" className="size-3.5" />
          Nuevo laberinto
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
