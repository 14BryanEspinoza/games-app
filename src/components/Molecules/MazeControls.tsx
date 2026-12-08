import {
  FaArrowDown,
  FaArrowLeft,
  FaArrowRight,
  FaArrowUp,
} from 'react-icons/fa';
import type { Direction } from '@models/maze';

export interface MazeControlsProps {
  onMove: (direction: Direction) => void;
  disabled?: boolean;
}

const BUTTON_CLASS =
  'inline-flex size-11 items-center justify-center rounded-lg border border-border bg-surface text-text transition-colors hover:border-primary hover:text-primary disabled:cursor-not-allowed disabled:opacity-50';

export const MazeControls = ({
  onMove,
  disabled = false,
}: MazeControlsProps) => (
  <div
    role="group"
    aria-label="Controles del laberinto"
    className="grid w-fit grid-cols-3 gap-2"
  >
    <span />

    <button
      type="button"
      aria-label="Mover arriba"
      disabled={disabled}
      onClick={() => onMove('up')}
      className={BUTTON_CLASS}
    >
      <FaArrowUp aria-hidden="true" />
    </button>

    <span />

    <button
      type="button"
      aria-label="Mover izquierda"
      disabled={disabled}
      onClick={() => onMove('left')}
      className={BUTTON_CLASS}
    >
      <FaArrowLeft aria-hidden="true" />
    </button>

    <button
      type="button"
      aria-label="Mover abajo"
      disabled={disabled}
      onClick={() => onMove('down')}
      className={BUTTON_CLASS}
    >
      <FaArrowDown aria-hidden="true" />
    </button>

    <button
      type="button"
      aria-label="Mover derecha"
      disabled={disabled}
      onClick={() => onMove('right')}
      className={BUTTON_CLASS}
    >
      <FaArrowRight aria-hidden="true" />
    </button>
  </div>
);
