import AsyncStorage from '@react-native-async-storage/async-storage';
import { ProgressData, SavedGameData, Difficulty } from '../types';

const PROGRESS_KEY = '@sudoku_plus_progress';

const DEFAULT_PROGRESS: ProgressData = {
  highestUnlockedDifficulty: 'beginner',
  completedLevels: {
    beginner: 0,
    easy: 0,
    medium: 0,
    hard: 0,
    expert: 0,
    legendary: 0,
  },
  savedGame: null,
};

export const saveProgress = async (progress: ProgressData): Promise<void> => {
  try {
    await AsyncStorage.setItem(PROGRESS_KEY, JSON.stringify(progress));
  } catch (error) {
    console.error('Error saving progress:', error);
  }
};

export const loadProgress = async (): Promise<ProgressData> => {
  try {
    const data = await AsyncStorage.getItem(PROGRESS_KEY);
    if (data) {
      return JSON.parse(data);
    }
    return DEFAULT_PROGRESS;
  } catch (error) {
    console.error('Error loading progress:', error);
    return DEFAULT_PROGRESS;
  }
};

export const saveGame = async (gameData: SavedGameData): Promise<void> => {
  try {
    const progress = await loadProgress();
    progress.savedGame = gameData;
    await saveProgress(progress);
  } catch (error) {
    console.error('Error saving game:', error);
  }
};

export const clearSavedGame = async (): Promise<void> => {
  try {
    const progress = await loadProgress();
    progress.savedGame = null;
    await saveProgress(progress);
  } catch (error) {
    console.error('Error clearing saved game:', error);
  }
};

export const updateCompletedLevel = async (
  difficulty: Difficulty,
  level: number,
): Promise<ProgressData> => {
  try {
    const progress = await loadProgress();
    progress.completedLevels[difficulty] = Math.max(
      progress.completedLevels[difficulty],
      level,
    );

    const difficultyOrder: Difficulty[] = [
      'beginner',
      'easy',
      'medium',
      'hard',
      'expert',
      'legendary',
    ];
    const currentIndex = difficultyOrder.indexOf(difficulty);

    if (currentIndex < difficultyOrder.length - 1 && level >= 15) {
      const nextDifficulty = difficultyOrder[currentIndex + 1];
      if (progress.highestUnlockedDifficulty === difficulty) {
        progress.highestUnlockedDifficulty = nextDifficulty;
      }
    }

    await saveProgress(progress);
    return progress;
  } catch (error) {
    console.error('Error updating completed level:', error);
    return DEFAULT_PROGRESS;
  }
};
