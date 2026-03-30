import { useState, useCallback, useRef, useEffect } from 'react';
import {
  GameState,
  Difficulty,
  CellValue,
  Board,
  MoveHistory,
} from '../types';
import {
  generatePuzzle,
  isBoardComplete,
  isBoardCorrect,
  revealHintCell,
} from '../utils/sudoku';
import {
  saveGame,
  clearSavedGame,
  loadProgress,
  updateCompletedLevel,
} from '../storage';
import { GAME_CONSTANTS } from '../constants';

const { maxHints } = GAME_CONSTANTS;

interface UseGameStateReturn {
  gameState: GameState | null;
  initializeNewGame: (difficulty: Difficulty, level: number) => void;
  loadSavedGame: () => Promise<boolean>;
  selectCell: (row: number, col: number) => void;
  inputNumber: (num: number) => void;
  clearCell: () => void;
  togglePencilMode: () => void;
  useHint: () => boolean;
  undo: () => void;
  pauseGame: () => void;
  resumeGame: () => void;
  handleWin: () => Promise<void>;
  resetGame: () => void;
  hasConflicts: (row: number, col: number) => boolean;
}

export const useGameState = (): UseGameStateReturn => {
  const [gameState, setGameState] = useState<GameState | null>(null);
  const timerRef = useRef<ReturnType<typeof setInterval> | null>(null);
  const isInitialized = useRef(false);

  const initializeTimer = useCallback(() => {
    if (timerRef.current) {
      clearInterval(timerRef.current);
    }
    timerRef.current = setInterval(() => {
      setGameState(prev => {
        if (!prev || prev.isPaused || prev.isCompleted) return prev;
        return { ...prev, elapsedTime: prev.elapsedTime + 1 };
      });
    }, 1000);
  }, []);

  const stopTimer = useCallback(() => {
    if (timerRef.current) {
      clearInterval(timerRef.current);
      timerRef.current = null;
    }
  }, []);

  useEffect(() => {
    return () => {
      stopTimer();
    };
  }, [stopTimer]);

  const initializeNewGame = useCallback(
    (difficulty: Difficulty, level: number) => {
      const board = generatePuzzle(difficulty);
      const newGameState: GameState = {
        board,
        selectedCell: null,
        isPencilMode: false,
        hintsUsed: 0,
        hintsRemaining: maxHints,
        elapsedTime: 0,
        isPaused: false,
        history: [],
        currentLevel: level,
        difficulty,
        isCompleted: false,
      };
      setGameState(newGameState);
      initializeTimer();
      clearSavedGame();
    },
    [initializeTimer],
  );

  const loadSavedGame = useCallback(async (): Promise<boolean> => {
    try {
      const progress = await loadProgress();
      if (progress.savedGame) {
        const saved = progress.savedGame;
        const restoredGameState: GameState = {
          board: saved.board,
          selectedCell: saved.selectedCell,
          isPencilMode: saved.isPencilMode,
          hintsUsed: saved.hintsUsed,
          hintsRemaining: saved.hintsRemaining,
          elapsedTime: saved.elapsedTime,
          isPaused: false,
          history: saved.history,
          currentLevel: saved.currentLevel,
          difficulty: saved.difficulty,
          isCompleted: false,
        };
        setGameState(restoredGameState);
        initializeTimer();
        return true;
      }
      return false;
    } catch (error) {
      console.error('Error loading saved game:', error);
      return false;
    }
  }, [initializeTimer]);

  const selectCell = useCallback((row: number, col: number) => {
    setGameState(prev => {
      if (!prev || prev.isCompleted) return prev;
      const cell = prev.board.cells[row][col];
      if (cell.isGiven || cell.isHint) return prev;
      return { ...prev, selectedCell: { row, col } };
    });
  }, []);

  const inputNumber = useCallback(
    (num: number) => {
      setGameState(prev => {
        if (!prev || !prev.selectedCell || prev.isCompleted) return prev;

        const { row, col } = prev.selectedCell;
        const cell = prev.board.cells[row][col];

        if (cell.isGiven || cell.isHint) return prev;

        const newCells = prev.board.cells.map(r => r.map(c => ({ ...c })));
        const moveHistory: MoveHistory = {
          row,
          col,
          previousValue: cell.value,
          previousNotes: [...cell.notes],
          isPencilMode: prev.isPencilMode,
        };

        if (prev.isPencilMode) {
          if (cell.notes.includes(num)) {
            newCells[row][col].notes = cell.notes.filter(n => n !== num);
          } else if (cell.notes.length < 9) {
            newCells[row][col].notes = [...cell.notes, num].sort();
          }
          newCells[row][col].value = null;
        } else {
          newCells[row][col].value = num;
          newCells[row][col].notes = [];
        }

        const newBoard: Board = {
          cells: newCells,
          solution: prev.board.solution,
        };

        const newState: GameState = {
          ...prev,
          board: newBoard,
          history: [...prev.history, moveHistory],
        };

        if (isBoardComplete(newBoard) && isBoardCorrect(newBoard)) {
          newState.isCompleted = true;
          stopTimer();
        }

        saveGame({
          board: newBoard,
          selectedCell: prev.selectedCell,
          isPencilMode: prev.isPencilMode,
          hintsUsed: newState.hintsUsed,
          hintsRemaining: newState.hintsRemaining,
          elapsedTime: newState.elapsedTime,
          history: newState.history,
          currentLevel: newState.currentLevel,
          difficulty: newState.difficulty,
        });

        return newState;
      });
    },
    [stopTimer],
  );

  const clearCell = useCallback(() => {
    setGameState(prev => {
      if (!prev || !prev.selectedCell || prev.isCompleted) return prev;

      const { row, col } = prev.selectedCell;
      const cell = prev.board.cells[row][col];

      if (cell.isGiven || cell.isHint) return prev;
      if (cell.value === null && cell.notes.length === 0) return prev;

      const newCells = prev.board.cells.map(r => r.map(c => ({ ...c })));
      const moveHistory: MoveHistory = {
        row,
        col,
        previousValue: cell.value,
        previousNotes: [...cell.notes],
        isPencilMode: prev.isPencilMode,
      };

      newCells[row][col].value = null;
      newCells[row][col].notes = [];

      const newBoard: Board = {
        cells: newCells,
        solution: prev.board.solution,
      };

      const newState: GameState = {
        ...prev,
        board: newBoard,
        history: [...prev.history, moveHistory],
      };

      saveGame({
        board: newBoard,
        selectedCell: prev.selectedCell,
        isPencilMode: prev.isPencilMode,
        hintsUsed: newState.hintsUsed,
        hintsRemaining: newState.hintsRemaining,
        elapsedTime: newState.elapsedTime,
        history: newState.history,
        currentLevel: newState.currentLevel,
        difficulty: newState.difficulty,
      });

      return newState;
    });
  }, []);

  const togglePencilMode = useCallback(() => {
    setGameState(prev => {
      if (!prev) return prev;
      return { ...prev, isPencilMode: !prev.isPencilMode };
    });
  }, []);

  const useHint = useCallback((): boolean => {
    let hintUsed = false;

    setGameState(prev => {
      if (!prev || prev.hintsRemaining <= 0 || prev.isCompleted) return prev;

      const newBoard = revealHintCell(prev.board);
      if (newBoard.cells === prev.board.cells) return prev;

      hintUsed = true;

      const newState: GameState = {
        ...prev,
        board: newBoard,
        hintsUsed: prev.hintsUsed + 1,
        hintsRemaining: prev.hintsRemaining - 1,
        selectedCell: null,
        history: [
          ...prev.history,
          {
            row: 0,
            col: 0,
            previousValue: null,
            previousNotes: [],
            isPencilMode: false,
          },
        ],
      };

      if (isBoardComplete(newBoard) && isBoardCorrect(newBoard)) {
        newState.isCompleted = true;
        stopTimer();
      }

      saveGame({
        board: newBoard,
        selectedCell: null,
        isPencilMode: prev.isPencilMode,
        hintsUsed: newState.hintsUsed,
        hintsRemaining: newState.hintsRemaining,
        elapsedTime: newState.elapsedTime,
        history: newState.history,
        currentLevel: newState.currentLevel,
        difficulty: newState.difficulty,
      });

      return newState;
    });

    return hintUsed;
  }, [stopTimer]);

  const undo = useCallback(() => {
    setGameState(prev => {
      if (!prev || prev.history.length === 0 || prev.isCompleted) return prev;

      const newHistory = [...prev.history];
      const lastMove = newHistory.pop();

      if (!lastMove) return prev;

      const newCells = prev.board.cells.map(r => r.map(c => ({ ...c })));

      if (lastMove.previousValue !== null) {
        newCells[lastMove.row][lastMove.col].value = lastMove.previousValue;
        newCells[lastMove.row][lastMove.col].notes = [];
      } else {
        newCells[lastMove.row][lastMove.col].value = null;
        newCells[lastMove.row][lastMove.col].notes = lastMove.previousNotes;
      }

      const newBoard: Board = {
        cells: newCells,
        solution: prev.board.solution,
      };

      const newState: GameState = {
        ...prev,
        board: newBoard,
        history: newHistory,
        selectedCell: { row: lastMove.row, col: lastMove.col },
      };

      saveGame({
        board: newBoard,
        selectedCell: { row: lastMove.row, col: lastMove.col },
        isPencilMode: prev.isPencilMode,
        hintsUsed: newState.hintsUsed,
        hintsRemaining: newState.hintsRemaining,
        elapsedTime: newState.elapsedTime,
        history: newHistory,
        currentLevel: newState.currentLevel,
        difficulty: newState.difficulty,
      });

      return newState;
    });
  }, []);

  const pauseGame = useCallback(() => {
    setGameState(prev => {
      if (!prev || prev.isCompleted) return prev;
      stopTimer();
      return { ...prev, isPaused: true };
    });
  }, [stopTimer]);

  const resumeGame = useCallback(() => {
    setGameState(prev => {
      if (!prev || prev.isCompleted) return prev;
      initializeTimer();
      return { ...prev, isPaused: false };
    });
  }, [initializeTimer]);

  const handleWin = useCallback(async () => {
    if (!gameState) return;
    await updateCompletedLevel(gameState.difficulty, gameState.currentLevel);
    await clearSavedGame();
  }, [gameState]);

  const resetGame = useCallback(() => {
    setGameState(prev => {
      if (!prev) return null;
      const board = generatePuzzle(prev.difficulty);
      return {
        board,
        selectedCell: null,
        isPencilMode: false,
        hintsUsed: 0,
        hintsRemaining: maxHints,
        elapsedTime: 0,
        isPaused: false,
        history: [],
        currentLevel: prev.currentLevel,
        difficulty: prev.difficulty,
        isCompleted: false,
      };
    });
    initializeTimer();
  }, [initializeTimer]);

  const hasConflicts = useCallback(
    (row: number, col: number): boolean => {
      if (!gameState) return false;
      const num = gameState.board.cells[row][col].value;
      if (num === null) return false;

      for (let i = 0; i < 9; i++) {
        if (i !== col && gameState.board.cells[row][i].value === num) return true;
        if (i !== row && gameState.board.cells[i][col].value === num) return true;
      }

      const boxRow = Math.floor(row / 3) * 3;
      const boxCol = Math.floor(col / 3) * 3;
      for (let i = 0; i < 3; i++) {
        for (let j = 0; j < 3; j++) {
          const r = boxRow + i;
          const c = boxCol + j;
          if (r !== row && c !== col && gameState.board.cells[r][c].value === num)
            return true;
        }
      }

      return false;
    },
    [gameState],
  );

  return {
    gameState,
    initializeNewGame,
    loadSavedGame,
    selectCell,
    inputNumber,
    clearCell,
    togglePencilMode,
    useHint,
    undo,
    pauseGame,
    resumeGame,
    handleWin,
    resetGame,
    hasConflicts,
  };
};
