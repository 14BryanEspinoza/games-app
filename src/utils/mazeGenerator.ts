import { MAZE_SIZE } from '@models/maze';
import type { Maze, MazeCell } from '@models/maze';

interface Offset {
  row: number;
  col: number;
}

const OFFSETS: readonly Offset[] = [
  { row: -2, col: 0 },
  { row: 2, col: 0 },
  { row: 0, col: -2 },
  { row: 0, col: 2 },
];

const shuffle = <T>(items: T[], rng: () => number): T[] => {
  for (let index = items.length - 1; index > 0; index -= 1) {
    const target = Math.floor(rng() * (index + 1));

    [items[index], items[target]] = [items[target], items[index]];
  }

  return items;
};

export const generateMaze = (
  size: number = MAZE_SIZE,
  rng: () => number = Math.random,
): Maze => {
  if (size < 5 || size % 2 === 0) {
    throw new RangeError(
      'Maze size must be an odd number greater than or equal to 5',
    );
  }

  const grid: MazeCell[][] = Array.from({ length: size }, () =>
    Array.from({ length: size }, (): MazeCell => 'wall'),
  );

  const isInnerCell = (row: number, col: number): boolean =>
    row > 0 && row < size - 1 && col > 0 && col < size - 1;

  const carve = (row: number, col: number): void => {
    grid[row][col] = 'path';

    for (const offset of shuffle([...OFFSETS], rng)) {
      const nextRow = row + offset.row;
      const nextCol = col + offset.col;

      if (isInnerCell(nextRow, nextCol) && grid[nextRow][nextCol] === 'wall') {
        grid[row + offset.row / 2][col + offset.col / 2] = 'path';
        carve(nextRow, nextCol);
      }
    }
  };

  carve(1, 1);

  grid[1][1] = 'start';
  grid[size - 2][size - 2] = 'goal';

  return grid;
};
