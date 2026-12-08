export interface HangmanKeyboardProps {
  alphabet: readonly string[];
  word: string;
  guessed: readonly string[];
  disabled?: boolean;
  onGuess: (letter: string) => void;
}

const keyTone = (letter: string, word: string, guessed: readonly string[]) => {
  if (!guessed.includes(letter)) {
    return 'border-border bg-surface text-text hover:border-primary hover:text-primary';
  }

  return word.includes(letter)
    ? 'border-success/60 text-success'
    : 'border-danger/60 text-danger opacity-60';
};

export const HangmanKeyboard = ({
  alphabet,
  word,
  guessed,
  disabled = false,
  onGuess,
}: HangmanKeyboardProps) => (
  <div role="group" aria-label="Letras" className="grid grid-cols-7 gap-1.5">
    {alphabet.map((letter) => (
      <button
        key={letter}
        type="button"
        disabled={disabled || guessed.includes(letter)}
        onClick={() => onGuess(letter)}
        className={`size-9 rounded-lg border text-sm font-semibold transition-colors disabled:cursor-not-allowed ${keyTone(
          letter,
          word,
          guessed,
        )}`}
      >
        {letter}
      </button>
    ))}
  </div>
);
