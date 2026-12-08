import { FaUndo } from 'react-icons/fa';
import { Link } from 'react-router';
import {
  HangmanFigure,
  HangmanKeyboard,
  HangmanStatus,
  HangmanWord,
} from '@components';
import { useStats } from '@context';
import { useHangmanGame } from '@hooks/useHangmanGame';
import { HANGMAN_ALPHABET } from '@models/hangman';
import { getGameEntry } from '@models/gameCatalog';

export const HangmanPage = () => {
  const game = getGameEntry('hangman');
  const { stats, record } = useStats();
  const { state, masked, lastGuess, remainingMistakes, guess, newRound } =
    useHangmanGame({
      onOutcome: (outcome, score) => record('hangman', outcome, score),
    });

  return (
    <section className="mx-auto max-w-3xl space-y-6">
      <header className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
        <div className="space-y-3 text-center sm:text-left">
          <h1 className="text-3xl font-extrabold text-text sm:text-4xl">
            {game.title}
          </h1>

          <p className="text-sm text-text-muted sm:text-base">
            {game.description}
          </p>
        </div>

        <div className="glass-panel mx-auto flex flex-col items-center gap-1 rounded-card px-6 py-4 sm:mx-0">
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
      </header>

      <div className="grid gap-6 sm:grid-cols-[minmax(0,220px)_1fr] sm:items-start">
        <div className="flex justify-center sm:justify-start">
          <HangmanFigure
            mistakes={state.mistakes}
            maxMistakes={state.maxMistakes}
          />
        </div>

        <div className="space-y-4">
          <HangmanWord masked={masked} />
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
