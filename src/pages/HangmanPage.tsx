import { useMemo } from 'react';
import { FaUndo } from 'react-icons/fa';
import { Link, useSearchParams } from 'react-router';
import { DailyBanner } from '@components/Molecules/DailyBanner';
import { HangmanFigure } from '@components/Molecules/HangmanFigure';
import { HangmanKeyboard } from '@components/Molecules/HangmanKeyboard';
import { HangmanStatus } from '@components/Molecules/HangmanStatus';
import { HangmanWord } from '@components/Molecules/HangmanWord';
import { useStats } from '@context';
import { useDailyProgress } from '@hooks/useDailyProgress';
import { useHangmanGame } from '@hooks/useHangmanGame';
import { HANGMAN_ALPHABET } from '@models/hangman';
import { getGameEntry } from '@models/gameCatalog';
import { HANGMAN_WORDS } from '@models/words';
import { createDailyRandom, pickRandom } from '@utils';

export const HangmanPage = () => {
  const game = getGameEntry('hangman');
  const { stats, record } = useStats();
  const [searchParams] = useSearchParams();
  const isDaily = searchParams.get('daily') === '1';
  const { date, recordResult } = useDailyProgress();

  const nextWord = useMemo(
    () =>
      isDaily
        ? () => pickRandom(HANGMAN_WORDS, createDailyRandom())
        : undefined,
    [isDaily],
  );

  const { state, masked, lastGuess, remainingMistakes, guess, newRound } =
    useHangmanGame({
      nextWord,
      onOutcome: (outcome, score) => {
        record('hangman', outcome, score);

        if (isDaily) recordResult('hangman', outcome, score);
      },
    });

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

      <div className="glass-panel mx-auto flex w-fit flex-col items-center gap-1 rounded-card px-6 py-4">
        <span className="text-xs font-semibold tracking-wide text-text-muted uppercase">
          Puntaje
        </span>
        <output
          aria-label="Puntaje"
          className="text-4xl font-extrabold text-text"
        >
          {state.score}
        </output>
        <span className="text-xs text-text-muted">
          Mejor: {stats.games.hangman.bestScore}
        </span>
      </div>

      <div className="grid gap-6 sm:grid-cols-[minmax(0,220px)_1fr] sm:items-start">
        <div className="flex justify-center sm:justify-start">
          <HangmanFigure
            mistakes={state.mistakes}
            maxMistakes={state.maxMistakes}
          />
        </div>

        <div className="space-y-4">
          <HangmanWord masked={masked} />
          <p className="text-center text-xs text-text-muted">
            {`Categoría: ${state.category} · Pista: ${state.hint}`}
          </p>
          <HangmanStatus
            state={state}
            lastGuess={lastGuess}
            remainingMistakes={remainingMistakes}
          />
        </div>
      </div>

      <HangmanKeyboard
        alphabet={HANGMAN_ALPHABET}
        word={state.word}
        guessed={state.guessed}
        disabled={state.status !== 'playing'}
        onGuess={guess}
      />

      <div className="flex flex-col items-center gap-3 sm:flex-row sm:justify-between">
        <button
          type="button"
          onClick={newRound}
          className="inline-flex items-center gap-2 rounded-full border border-border bg-surface px-4 py-2 text-sm font-semibold text-primary transition-colors hover:border-primary hover:bg-surface-muted"
        >
          <FaUndo aria-hidden="true" className="size-3.5" />
          Nueva palabra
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
