import type { Outcome } from '@models/game';
import type { RpsRound } from '@models/rps';
import { RPS_CHOICE_LABELS } from './rpsChoiceMeta';

const OUTCOME_LABELS: Record<Outcome, string> = {
  win: 'Ganaste la ronda',
  loss: 'La máquina ganó la ronda',
  draw: 'Empate',
};

const OUTCOME_CLASSES: Record<Outcome, string> = {
  win: 'text-success',
  loss: 'text-danger',
  draw: 'text-text-muted',
};

export const RpsRoundResult = ({ round }: { round: RpsRound | null }) => (
  <div
    role="status"
    aria-live="polite"
    className="rounded-card border border-border bg-surface-muted/70 px-4 py-3 text-center"
  >
    {round ? (
      <div className="space-y-1">
        <p className="text-sm text-text-muted">
          {`Tú: ${RPS_CHOICE_LABELS[round.player]} · Máquina: ${RPS_CHOICE_LABELS[round.computer]}`}
        </p>
        <strong
          className={`block text-base font-bold ${OUTCOME_CLASSES[round.outcome]}`}
        >
          {OUTCOME_LABELS[round.outcome]}
        </strong>
      </div>
    ) : (
      <p className="text-sm text-text-muted">Elige una opción para jugar.</p>
    )}
  </div>
);
