export interface HangmanFigureProps {
  mistakes: number;
  maxMistakes: number;
}

export const HangmanFigure = ({
  mistakes,
  maxMistakes,
}: HangmanFigureProps) => {
  const visibleParts = Math.min(mistakes, maxMistakes, 6);

  return (
    <svg
      viewBox="0 0 160 180"
      aria-hidden="true"
      className="h-auto w-full max-w-55"
      fill="none"
      strokeWidth={4}
      strokeLinecap="round"
      stroke="currentColor"
    >
      <g className="text-text-muted">
        <line x1="20" y1="170" x2="120" y2="170" />
        <line x1="40" y1="170" x2="40" y2="20" />
        <line x1="40" y1="20" x2="110" y2="20" />
        <line x1="110" y1="20" x2="110" y2="40" />
      </g>

      <g className="text-danger">
        {visibleParts >= 1 && <circle cx="110" cy="52" r="12" />}
        {visibleParts >= 2 && <line x1="110" y1="64" x2="110" y2="110" />}
        {visibleParts >= 3 && <line x1="110" y1="78" x2="92" y2="96" />}
        {visibleParts >= 4 && <line x1="110" y1="78" x2="128" y2="96" />}
        {visibleParts >= 5 && <line x1="110" y1="110" x2="94" y2="136" />}
        {visibleParts >= 6 && <line x1="110" y1="110" x2="126" y2="136" />}
      </g>
    </svg>
  );
};
