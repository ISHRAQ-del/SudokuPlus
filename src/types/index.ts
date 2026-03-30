// Sudoku Types

export type Difficulty = 'beginner' | 'easy' | 'medium' | 'hard' | 'expert' | 'legendary';

export type CellValue = number | null;

export interface Cell {
  value: CellValue;
  isGiven: boolean; // True if this is an original clue (cannot be modified)
  isHint: boolean; // True if this cell was revealed by a hint
  notes: number[]; // Pencil notes (1-9)
}

export interface Board {
  cells: Cell[][]; // 9x9 grid
  solution: number[][]; // The correct solution
}

export interface GameState {
  board: Board;
  selectedCell: { row: number; col: number } | null;
  isPencilMode: boolean;
  hintsUsed: number;
  hintsRemaining: number;
  elapsedTime: number; // in seconds
  isPaused: boolean;
  history: MoveHistory[];
  currentLevel: number;
  difficulty: Difficulty;
  isCompleted: boolean;
}

export interface MoveHistory {
  row: number;
  col: number;
  previousValue: CellValue;
  previousNotes: number[];
  isPencilMode: boolean;
}

export interface DifficultyInfo {
  id: Difficulty;
  name: string;
  nameAr: string;
  revealedCellsRange: [number, number]; // Min and max revealed cells
  unlockLevel: number; // Which level unlocks this difficulty (15 = after completing level 15 of previous)
}

export interface ProgressData {
  highestUnlockedDifficulty: Difficulty;
  completedLevels: Record<Difficulty, number>; // How many levels completed per difficulty
  savedGame: SavedGameData | null;
}

export interface SavedGameData {
  board: Board;
  selectedCell: { row: number; col: number } | null;
  isPencilMode: boolean;
  hintsUsed: number;
  hintsRemaining: number;
  elapsedTime: number;
  history: MoveHistory[];
  currentLevel: number;
  difficulty: Difficulty;
}

export type Screen = 'Splash' | 'Difficulty' | 'Game' | 'Win';
