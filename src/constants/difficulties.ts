import { Difficulty, DifficultyInfo } from '../types';

export const DIFFICULTIES: DifficultyInfo[] = [
  {
    id: 'beginner',
    name: 'Beginner',
    nameAr: 'مبتدئ',
    revealedCellsRange: [50, 55],
    unlockLevel: 0,
  },
  {
    id: 'easy',
    name: 'Easy',
    nameAr: 'سهل',
    revealedCellsRange: [36, 49],
    unlockLevel: 15,
  },
  {
    id: 'medium',
    name: 'Medium',
    nameAr: 'متوسط',
    revealedCellsRange: [27, 35],
    unlockLevel: 30,
  },
  {
    id: 'hard',
    name: 'Hard',
    nameAr: 'صعب',
    revealedCellsRange: [19, 26],
    unlockLevel: 45,
  },
  {
    id: 'expert',
    name: 'Expert',
    nameAr: 'خبير',
    revealedCellsRange: [17, 18],
    unlockLevel: 60,
  },
  {
    id: 'legendary',
    name: 'Legendary',
    nameAr: 'أسطوري',
    revealedCellsRange: [17, 17], // Minimal clues, advanced techniques needed
    unlockLevel: 75,
  },
];

export const getDifficultyInfo = (difficulty: Difficulty): DifficultyInfo => {
  return DIFFICULTIES.find(d => d.id === difficulty) || DIFFICULTIES[0];
};

export const isDifficultyUnlocked = (
  difficulty: Difficulty,
  completedLevels: number,
): boolean => {
  const info = getDifficultyInfo(difficulty);
  return completedLevels >= info.unlockLevel;
};

export const getNextDifficulty = (
  current: Difficulty,
): Difficulty | null => {
  const currentIndex = DIFFICULTIES.findIndex(d => d.id === current);
  if (currentIndex === -1 || currentIndex === DIFFICULTIES.length - 1) {
    return null;
  }
  return DIFFICULTIES[currentIndex + 1].id;
};
