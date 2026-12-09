import type { RpsChoice } from '@models/rps';
import { RPS_CHOICE_ICONS, RPS_CHOICE_LABELS } from './rpsChoiceMeta';

export interface RpsChoiceGridProps {
  choices: readonly RpsChoice[];
  onPlay: (choice: RpsChoice) => void;
  disabled?: boolean;
}

export const RpsChoiceGrid = ({
  choices,
  onPlay,
  disabled = false,
}: RpsChoiceGridProps) => (
  <div className="grid grid-cols-2 gap-3 sm:grid-cols-3">
    {choices.map((choice) => {
      const Icon = RPS_CHOICE_ICONS[choice];

      return (
        <button
          key={choice}
          type="button"
          onClick={() => onPlay(choice)}
          disabled={disabled}
          className="glass-panel flex flex-col items-center gap-2 rounded-card px-4 py-5 text-text transition duration-200 hover:-translate-y-0.5 hover:border-primary hover:text-primary hover:shadow-glow focus-visible:border-primary focus-visible:text-primary disabled:cursor-not-allowed disabled:opacity-50 disabled:hover:translate-y-0 disabled:hover:border-border disabled:hover:text-text disabled:hover:shadow-none"
        >
          <Icon aria-hidden="true" className="size-6" />
          <span className="text-sm font-semibold">
            {RPS_CHOICE_LABELS[choice]}
          </span>
        </button>
      );
    })}
  </div>
);
