import type { Direction, Maze, MazeCell, Position } from '@models/maze';

const OFFSETS: Record<Direction, Position> = {
  up: { row: -1, col: 0 },
  down: { row: 1, col: 0 },
  left: { row: 0, col: -1 },
  right: { row: 0, col: 1 },
};

const cellAt = (maze: Maze, position: Position): MazeCell | undefined => {
  if (position.row < 0 || position.row >= maze.length) return undefined;

  const row = maze[position.row];

  if (position.col < 0 || position.col >= row.length) return undefined;

  return row[position.col];
};

export const movePosition = (
  maze: Maze,
  position: Position,
  direction: Direction,
): Position => {
  const offset = OFFSETS[direction];
  const target: Position = {
    row: position.row + offset.row,
    col: position.col + offset.col,
  };
  const cell = cellAt(maze, target);

  if (cell === undefined || cell === 'wall') return position;

  return target;
};

export const isGoal = (maze: Maze, position: Position): boolean =>
  cellAt(maze, position) === 'goal';
