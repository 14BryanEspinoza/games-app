export type MazeCell = 'wall' | 'path' | 'start' | 'goal';

export type Maze = readonly (readonly MazeCell[])[];

export interface Position {
  row: number;
  col: number;
}

export type Direction = 'up' | 'down' | 'left' | 'right';

export type MazeStatus = 'playing' | 'won';

export interface MazeState {
  maze: Maze;
  player: Position;
  status: MazeStatus;
  moves: number;
}

export const MAZE_SIZE = 15;
