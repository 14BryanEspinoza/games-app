export interface HangmanWordProps {
  masked: readonly (string | null)[];
}

export const HangmanWord = ({ masked }: HangmanWordProps) => {
  const pattern = masked.map((character) => character ?? '_').join(' ');

  return (
    <div role="img" aria-label={`Palabra secreta: ${pattern}`}>
      <div className="flex flex-wrap justify-center gap-2">
        {masked.map((character, index) =>
          character === null ? (
            <span
              key={index}
              aria-hidden="true"
              className="grid size-10 place-items-center rounded-lg border border-border bg-surface text-lg font-bold text-text-muted uppercase"
            >
              _
            </span>
          ) : (
            <span
              key={index}
              className="grid size-10 place-items-center rounded-lg border border-border bg-surface text-lg font-bold text-primary uppercase"
            >
              {character}
            </span>
          ),
        )}
      </div>
    </div>
  );
};
