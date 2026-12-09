import { useState } from 'react';

const BUTTON_CLASS =
  'inline-flex rounded-full border border-border bg-surface px-3 py-1.5 text-xs font-semibold text-primary transition-colors hover:border-primary hover:bg-surface-muted';

export interface ResetGameButtonProps {
  gameTitle: string;
  onReset: () => void;
}

export const ResetGameButton = ({
  gameTitle,
  onReset,
}: ResetGameButtonProps) => {
  const [confirming, setConfirming] = useState(false);

  if (!confirming) {
    return (
      <button
        type="button"
        onClick={() => setConfirming(true)}
        className={BUTTON_CLASS}
      >
        Reiniciar {gameTitle}
      </button>
    );
  }

  return (
    <div
      role="group"
      aria-label={`Confirmar reinicio de ${gameTitle}`}
      className="flex flex-wrap items-center gap-2 rounded-card border border-border bg-surface-muted/70 px-3 py-2"
    >
      <span className="text-xs text-text-muted">
        ¿Borrar las estadísticas de {gameTitle}?
      </span>

      <button
        type="button"
        onClick={() => {
          onReset();
          setConfirming(false);
        }}
        className={BUTTON_CLASS}
      >
        Confirmar
      </button>

      <button
        type="button"
        onClick={() => setConfirming(false)}
        className="inline-flex rounded-full border border-border bg-surface px-3 py-1.5 text-xs font-semibold text-text-muted transition-colors hover:border-primary hover:bg-surface-muted"
      >
        Cancelar
      </button>
    </div>
  );
};
