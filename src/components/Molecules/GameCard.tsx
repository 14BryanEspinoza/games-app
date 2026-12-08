import type { IconType } from 'react-icons';
import {
  FaArrowRight,
  FaDungeon,
  FaHandLizard,
  FaHandRock,
  FaKeyboard,
} from 'react-icons/fa';
import { Link } from 'react-router';
import type { GameId } from '@models/game';
import type { GameCatalogEntry } from '@models/gameCatalog';
import type { GameStats } from '@models/score';

const GAME_ICONS: Record<GameId, IconType> = {
  'rps-classic': FaHandRock,
  'rps-advanced': FaHandLizard,
  hangman: FaKeyboard,
  maze: FaDungeon,
};

export const GameCard = ({
  game,
  stats,
}: {
  game: GameCatalogEntry;
  stats?: GameStats;
}) => {
  const Icon = GAME_ICONS[game.id];

  return (
    <Link to={game.path} className="group block h-full rounded-card">
      <article className="glass-panel flex h-full flex-col gap-3 rounded-card p-5 transition duration-200 group-hover:-translate-y-1 group-hover:border-primary group-hover:shadow-glow">
        <span className="inline-flex size-11 items-center justify-center rounded-full border border-border bg-surface-muted text-primary">
          <Icon aria-hidden="true" className="size-5" />
        </span>

        <h2 className="text-lg font-bold text-text">{game.title}</h2>

        <p className="flex-1 text-sm text-text-muted">{game.description}</p>

        {stats && (
          <p className="text-xs text-text-muted">
            {stats.played === 0
              ? 'Sin partidas todavía'
              : `Jugadas: ${stats.played} · Victorias: ${stats.wins}`}
          </p>
        )}

        <span className="inline-flex items-center gap-2 text-sm font-semibold text-primary">
          Jugar
          <FaArrowRight aria-hidden="true" className="size-3.5" />
        </span>
      </article>
    </Link>
  );
};
