import { describe, expect, it } from 'vitest';
import { MAZE_SIZE } from '@models/maze';
import type { Maze, Position } from '@models/maze';
import { generateMaze } from '@utils/mazeGenerator';
import { createSeededRandom } from '@utils/randomChoice';

const cellAt = (maze: Maze, row: number, col: number): string | undefined => {
  if (row < 0 || row >= maze.length) return undefined;

  const cells = maze[row];

  if (col < 0 || col >= cells.length) return undefined;

  return cells[col];
};

const reachableFrom = (maze: Maze, start: Position): boolean => {
  const queue: Position[] = [start];
  const visited = new Set<string>([`${start.row}:${start.col}`]);

  while (queue.length > 0) {
    const current = queue.shift() as Position;
    const neighbours: Position[] = [
      { row: current.row - 1, col: current.col },
      { row: current.row + 1, col: current.col },
      { row: current.row, col: current.col - 1 },
      { row: current.row, col: current.col + 1 },
    ];

    for (const neighbour of neighbours) {
      const key = `${neighbour.row}:${neighbour.col}`;
      const cell = cellAt(maze, neighbour.row, neighbour.col);

      if (cell === undefined || cell === 'wall' || visited.has(key)) continue;

      if (cell === 'goal') return true;

      visited.add(key);
      queue.push(neighbour);
    }
  }

  return false;
};

describe('generateMaze', () => {
  it('throws a RangeError for even sizes', () => {
    expect(() => generateMaze(4)).toThrow(RangeError);
    expect(() => generateMaze(6)).toThrow(RangeError);
    expect(() => generateMaze(16)).toThrow(RangeError);
  });

  it('throws a RangeError for sizes below five', () => {
    expect(() => generateMaze(3)).toThrow(RangeError);
    expect(() => generateMaze(0)).toThrow(RangeError);
    expect(() => generateMaze(-3)).toThrow(RangeError);
  });

  it('defaults to MAZE_SIZE and builds a square grid', () => {
    const maze = generateMaze(undefined, createSeededRandom(1));

    expect(maze).toHaveLength(MAZE_SIZE);
    for (const row of maze) {
      expect(row).toHaveLength(MAZE_SIZE);
    }
  });

  it('keeps the outer border as walls', () => {
    const size = 9;
    const maze = generateMaze(size, createSeededRandom(3));

    for (let index = 0; index < size; index += 1) {
      expect(maze[0][index]).toBe('wall');
      expect(maze[size - 1][index]).toBe('wall');
      expect(maze[index][0]).toBe('wall');
      expect(maze[index][size - 1]).toBe('wall');
    }
  });

  it('places start and goal at the expected corners', () => {
    const size = 11;
    const maze = generateMaze(size, createSeededRandom(9));

    expect(maze[1][1]).toBe('start');
    expect(maze[size - 2][size - 2]).toBe('goal');
  });

  it('only uses known cell values', () => {
    const allowed = new Set(['wall', 'path', 'start', 'goal']);
    const maze = generateMaze(7, createSeededRandom(5));

    for (const row of maze) {
      for (const cell of row) {
        expect(allowed.has(cell)).toBe(true);
      }
    }
  });

  it('keeps the goal reachable from the start', () => {
    const size = 15;
    const maze = generateMaze(size, createSeededRandom(11));

    expect(reachableFrom(maze, { row: 1, col: 1 })).toBe(true);
    expect(maze[size - 2][size - 2]).toBe('goal');
  });

  it('generates the same maze for the same seed and size', () => {
    const first = generateMaze(13, createSeededRandom(77));
    const second = generateMaze(13, createSeededRandom(77));

    expect(first).toEqual(second);
  });

  it('generates a different maze for a different seed', () => {
    const first = generateMaze(13, createSeededRandom(1));
    const second = generateMaze(13, createSeededRandom(2));

    expect(first).not.toEqual(second);
  });
});
