export interface RpsScoreboardProps {
  playerScore: number;
  computerScore: number;
  currentStreak: number;
  bestStreak: number;
  rounds: number;
}

interface ScorePanelProps {
  label: string;
  ariaLabel: string;
  score: number;
  highlighted?: boolean;
}

const ScorePanel = ({
  label,
  ariaLabel,
  score,
  highlighted,
}: ScorePanelProps) => (
  <div
    className={`glass-panel flex flex-col items-center gap-1 rounded-card p-4 ${
      highlighted ? 'border-primary/60' : ''
    }`}
  >
    <span className="text-xs font-semibold tracking-wide text-text-muted uppercase">
      {label}
    </span>
    <output
      aria-label={ariaLabel}
      className="text-4xl font-extrabold text-text"
    >
      {score}
    </output>
  </div>
);

export const RpsScoreboard = ({
  playerScore,
  computerScore,
  currentStreak,
  bestStreak,
  rounds,
}: RpsScoreboardProps) => (
  <div className="space-y-3">
    <div className="grid grid-cols-2 gap-3">
      <ScorePanel
        label="Tú"
        ariaLabel="Puntaje tú"
        score={playerScore}
        highlighted
      />
      <ScorePanel
        label="Máquina"
        ariaLabel="Puntaje máquina"
        score={computerScore}
      />
    </div>

    <p className="text-center text-sm text-text-muted">
      {`Racha actual: ${currentStreak} · Mejor racha: ${bestStreak} · Rondas: ${rounds}`}
    </p>
  </div>
);
