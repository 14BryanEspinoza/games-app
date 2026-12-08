import type { HangmanState } from '@models/hangman';
import type { HangmanLastGuess } from '@hooks/useHangmanGame';

export interface HangmanStatusProps {
  state: HangmanState;
  lastGuess: HangmanLastGuess | null;
  remainingMistakes: number;
}

interface StatusMessage {
  text: string;
  tone: string;
}

const describeStatus = (
  state: HangmanState,
  lastGuess: HangmanLastGuess | null,
  remainingMistakes: number,
): StatusMessage => {
  if (state.status === 'won') {
    return {
      text: `¡Ganaste! La palabra era ${state.word}.`,
      tone: 'text-success',
    };
  }

  if (state.status === 'lost') {
    return {
      text: `Te quedaste sin intentos. La palabra era ${state.word}.`,
      tone: 'text-danger',
    };
  }

  if (!lastGuess) {
    return {
      text: `Adivina la palabra. Te quedan ${remainingMistakes} intentos.`,
      tone: 'text-text-muted',
    };
  }

  if (lastGuess.hit) {
    return {
      text: `Bien: la letra ${lastGuess.letter} está en la palabra.`,
      tone: 'text-success',
    };
  }

  return {
    text: `La letra ${lastGuess.letter} no está. Te quedan ${remainingMistakes} intentos.`,
    tone: 'text-warning',
  };
};

export const HangmanStatus = ({
  state,
  lastGuess,
  remainingMistakes,
}: HangmanStatusProps) => {
  const { text, tone } = describeStatus(state, lastGuess, remainingMistakes);

  return (
    <div
      role="status"
      aria-live="polite"
      className="rounded-card border border-border bg-surface-muted/70 px-4 py-3 text-center"
    >
      <p className={`text-sm font-semibold ${tone}`}>{text}</p>
    </div>
  );
};
