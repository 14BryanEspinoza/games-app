import { GAME_CATALOG } from '@models/gameCatalog';
import type { ArcadeStats } from '@models/score';

const COLUMN_LABELS = [
  'Juego',
  'Jugadas',
  'Victorias',
  'Derrotas',
  'Empates',
  '% de victorias',
  'Mejor racha',
  'Racha actual',
  'Mejor puntaje',
] as const;

const formatWinRate = (played: number, wins: number): string =>
  played === 0 ? '—' : `${Math.round((wins / played) * 100)}%`;

const formatBestScore = (bestScore: number): string =>
  bestScore === 0 ? '—' : String(bestScore);

export const StatsTable = ({ stats }: { stats: ArcadeStats }) => (
  <div
    role="region"
    aria-label="Estadísticas por juego"
    tabIndex={0}
    className="overflow-x-auto focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
  >
    <table className="w-full min-w-md border-collapse text-left text-sm">
      <caption className="sr-only">Estadísticas por juego</caption>

      <thead>
        <tr>
          {COLUMN_LABELS.map((label) => (
            <th
              key={label}
              scope="col"
              className="border-b border-border px-3 py-2 text-xs font-semibold tracking-wide whitespace-nowrap text-text-muted uppercase"
            >
              {label}
            </th>
          ))}
        </tr>
      </thead>

      <tbody>
        {GAME_CATALOG.map((game, index) => {
          const entry = stats.games[game.id];

          return (
            <tr
              key={game.id}
              className={index % 2 === 1 ? 'bg-surface/40' : undefined}
            >
              <th
                scope="row"
                className="px-3 py-2 font-semibold whitespace-nowrap text-text"
              >
                {game.title}
              </th>
              <td className="px-3 py-2 text-text-muted tabular-nums">
                {entry.played}
              </td>
              <td className="px-3 py-2 text-text-muted tabular-nums">
                {entry.wins}
              </td>
              <td className="px-3 py-2 text-text-muted tabular-nums">
                {entry.losses}
              </td>
              <td className="px-3 py-2 text-text-muted tabular-nums">
                {entry.draws}
              </td>
              <td className="px-3 py-2 text-text-muted tabular-nums">
                {formatWinRate(entry.played, entry.wins)}
              </td>
              <td className="px-3 py-2 text-text-muted tabular-nums">
                {entry.bestStreak}
              </td>
              <td className="px-3 py-2 text-text-muted tabular-nums">
                {entry.currentStreak}
              </td>
              <td className="px-3 py-2 text-text-muted tabular-nums">
                {formatBestScore(entry.bestScore)}
              </td>
            </tr>
          );
        })}
      </tbody>
    </table>
  </div>
);
