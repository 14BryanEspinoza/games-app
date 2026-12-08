import type { Maze, MazeCell, Position } from '@models/maze';

export interface MazeBoardProps {
  maze: Maze;
  player: Position;
}

const CELL_TONES: Record<MazeCell, string> = {
  wall: 'bg-surface-muted',
  path: 'bg-bg',
  start: 'bg-success/25',
  goal: 'bg-warning/30',
};

export const MazeBoard = ({ maze, player }: MazeBoardProps) => (
  <div
    role="group"
    aria-label="Laberinto"
    className="mx-auto grid w-full max-w-md gap-px overflow-hidden rounded-card border border-border bg-border p-px"
    style={{ gridTemplateColumns: `repeat(${maze[0].length}, minmax(0, 1fr))` }}
  >
    {maze.map((cells, row) =>
      cells.map((cell, col) => (
        <div
          key={`${row}-${col}`}
          aria-hidden="true"
          className={`relative aspect-square ${CELL_TONES[cell]}`}
        >
          {player.row === row && player.col === col ? (
            <span className="absolute inset-1/4 rounded-full bg-primary shadow-glow" />
          ) : null}
        </div>
      )),
    )}
  </div>
);
