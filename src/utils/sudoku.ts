import { Board, Cell, Difficulty } from '../types';
import { GAME_CONSTANTS } from '../constants';
import { getDifficultyInfo } from '../constants/difficulties';

const { gridSize, boxSize } = GAME_CONSTANTS;

export const createEmptyBoard = (): Board => {
  const cells: Cell[][] = [];
  for (let row = 0; row < gridSize; row++) {
    cells[row] = [];
    for (let col = 0; col < gridSize; col++) {
      cells[row][col] = {
        value: null,
        isGiven: false,
        isHint: false,
        notes: [],
      };
    }
  }
  return { cells, solution: [] };
};

export const isValidPlacement = (
  board: Board,
  row: number,
  col: number,
  num: number,
): boolean => {
  for (let i = 0; i < gridSize; i++) {
    if (i !== col && board.cells[row][i].value === num) return false;
    if (i !== row && board.cells[i][col].value === num) return false;
  }

  const boxRow = Math.floor(row / boxSize) * boxSize;
  const boxCol = Math.floor(col / boxSize) * boxSize;
  for (let i = 0; i < boxSize; i++) {
    for (let j = 0; j < boxSize; j++) {
      const r = boxRow + i;
      const c = boxCol + j;
      if (r !== row && c !== col && board.cells[r][c].value === num) return false;
    }
  }

  return true;
};

export const isBoardComplete = (board: Board): boolean => {
  for (let row = 0; row < gridSize; row++) {
    for (let col = 0; col < gridSize; col++) {
      if (board.cells[row][col].value === null) return false;
    }
  }
  return true;
};

export const isBoardCorrect = (board: Board): boolean => {
  for (let row = 0; row < gridSize; row++) {
    for (let col = 0; col < gridSize; col++) {
      const cell = board.cells[row][col];
      if (cell.value !== board.solution[row][col]) return false;
    }
  }
  return true;
};

export const getConflicts = (
  board: Board,
): { row: number; col: number }[] => {
  const conflicts: { row: number; col: number }[] = [];

  for (let row = 0; row < gridSize; row++) {
    for (let col = 0; col < gridSize; col++) {
      const num = board.cells[row][col].value;
      if (num === null) continue;

      for (let i = 0; i < gridSize; i++) {
        if (i !== col && board.cells[row][i].value === num) {
          if (!conflicts.some(c => c.row === row && c.col === col)) {
            conflicts.push({ row, col });
          }
        }
        if (i !== row && board.cells[i][col].value === num) {
          if (!conflicts.some(c => c.row === row && c.col === col)) {
            conflicts.push({ row, col });
          }
        }
      }

      const boxRow = Math.floor(row / boxSize) * boxSize;
      const boxCol = Math.floor(col / boxSize) * boxSize;
      for (let i = 0; i < boxSize; i++) {
        for (let j = 0; j < boxSize; j++) {
          const r = boxRow + i;
          const c = boxCol + j;
          if (r !== row && c !== col && board.cells[r][c].value === num) {
            if (!conflicts.some(cf => cf.row === row && cf.col === col)) {
              conflicts.push({ row, col });
            }
          }
        }
      }
    }
  }

  return conflicts;
};

const shuffleArray = <T>(array: T[]): T[] => {
  const shuffled = [...array];
  for (let i = shuffled.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]];
  }
  return shuffled;
};

const solveSudoku = (board: number[][]): boolean => {
  for (let row = 0; row < gridSize; row++) {
    for (let col = 0; col < gridSize; col++) {
      if (board[row][col] === 0) {
        const nums = shuffleArray([1, 2, 3, 4, 5, 6, 7, 8, 9]);
        for (const num of nums) {
          if (isValidPlacementSimple(board, row, col, num)) {
            board[row][col] = num;
            if (solveSudoku(board)) return true;
            board[row][col] = 0;
          }
        }
        return false;
      }
    }
  }
  return true;
};

const isValidPlacementSimple = (
  board: number[][],
  row: number,
  col: number,
  num: number,
): boolean => {
  for (let i = 0; i < gridSize; i++) {
    if (i !== col && board[row][i] === num) return false;
    if (i !== row && board[i][col] === num) return false;
  }

  const boxRow = Math.floor(row / boxSize) * boxSize;
  const boxCol = Math.floor(col / boxSize) * boxSize;
  for (let i = 0; i < boxSize; i++) {
    for (let j = 0; j < boxSize; j++) {
      const r = boxRow + i;
      const c = boxCol + j;
      if (r !== row && c !== col && board[r][c] === num) return false;
    }
  }

  return true;
};

const createFullSolution = (): number[][] => {
  const board: number[][] = Array(gridSize)
    .fill(null)
    .map(() => Array(gridSize).fill(0));
  solveSudoku(board);
  return board;
};

const countSolutions = (board: number[][], limit: number = 2): number => {
  let count = 0;

  const solve = (b: number[][]): boolean => {
    for (let row = 0; row < gridSize; row++) {
      for (let col = 0; col < gridSize; col++) {
        if (b[row][col] === 0) {
          for (let num = 1; num <= gridSize; num++) {
            if (isValidPlacementSimple(b, row, col, num)) {
              b[row][col] = num;
              if (solve(b)) {
                if (count >= limit) return true;
              }
              b[row][col] = 0;
            }
          }
          return false;
        }
      }
    }
    count++;
    return count >= limit;
  };

  solve(board);
  return count;
};

export const generatePuzzle = (difficulty: Difficulty): Board => {
  const solution = createFullSolution();
  const puzzle: number[][] = solution.map(row => [...row]);

  const difficultyInfo = getDifficultyInfo(difficulty);
  const [minCells, maxCells] = difficultyInfo.revealedCellsRange;
  const cellsToRemove = gridSize * gridSize - Math.floor(Math.random() * (maxCells - minCells + 1)) - minCells;

  const positions: { row: number; col: number }[] = [];
  for (let row = 0; row < gridSize; row++) {
    for (let col = 0; col < gridSize; col++) {
      positions.push({ row, col });
    }
  }

  const shuffledPositions = shuffleArray(positions);
  let removed = 0;

  for (const pos of shuffledPositions) {
    if (removed >= cellsToRemove) break;

    const { row, col } = pos;
    const backup = puzzle[row][col];
    puzzle[row][col] = 0;

    const tempBoard = puzzle.map(r => [...r]);
    if (countSolutions(tempBoard) !== 1) {
      puzzle[row][col] = backup;
    } else {
      removed++;
    }
  }

  const cells: Cell[][] = [];
  for (let row = 0; row < gridSize; row++) {
    cells[row] = [];
    for (let col = 0; col < gridSize; col++) {
      cells[row][col] = {
        value: puzzle[row][col] === 0 ? null : puzzle[row][col],
        isGiven: puzzle[row][col] !== 0,
        isHint: false,
        notes: [],
      };
    }
  }

  return { cells, solution };
};

export const getEmptyCells = (board: Board): { row: number; col: number }[] => {
  const emptyCells: { row: number; col: number }[] = [];
  for (let row = 0; row < gridSize; row++) {
    for (let col = 0; col < gridSize; col++) {
      if (board.cells[row][col].value === null && !board.cells[row][col].isGiven) {
        emptyCells.push({ row, col });
      }
    }
  }
  return emptyCells;
};

export const revealHintCell = (board: Board): Board => {
  const emptyCells = getEmptyCells(board);
  if (emptyCells.length === 0) return board;

  const randomCell = emptyCells[Math.floor(Math.random() * emptyCells.length)];
  const { row, col } = randomCell;
  const solutionValue = board.solution[row][col];

  const newCells = board.cells.map(r => r.map(c => ({ ...c })));
  newCells[row][col] = {
    ...newCells[row][col],
    value: solutionValue,
    isGiven: true,
    isHint: true,
    notes: [],
  };

  return { cells: newCells, solution: board.solution };
};
