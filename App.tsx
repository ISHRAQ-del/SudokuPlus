import React, { useState, useCallback, useEffect } from 'react';
import { StatusBar, View, StyleSheet, I18nManager } from 'react-native';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import { SplashScreen, DifficultyScreen, GameScreen, WinScreen } from './src/screens';
import { useGameState } from './src/hooks/useGameState';
import { Screen, Difficulty } from './src/types';
import { loadProgress } from './src/storage';
import { COLORS } from './src/constants';

I18nManager.forceRTL(true);
I18nManager.allowRTL(true);

function AppContent() {
  const [currentScreen, setCurrentScreen] = useState<Screen>('Splash');
  const [hasSavedGame, setHasSavedGame] = useState(false);
  const [showWinModal, setShowWinModal] = useState(false);
  const [winData, setWinData] = useState<{
    difficulty: Difficulty;
    level: number;
    elapsedTime: number;
    hintsUsed: number;
    isLevel15AndNotLegendary: boolean;
  } | null>(null);

  const {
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
    handleWin: triggerWin,
  } = useGameState();

  useEffect(() => {
    if (currentScreen === 'Difficulty') {
      loadProgress().then(progress => {
        setHasSavedGame(progress.savedGame !== null);
      });
    }
  }, [currentScreen]);

  const checkSavedGame = useCallback(async (): Promise<boolean> => {
    const progress = await loadProgress();
    return progress.savedGame !== null;
  }, []);

  const handleNavigate = useCallback(
    (screen: Screen, params?: any) => {
      setCurrentScreen(screen);
      if (screen === 'Difficulty' && params !== undefined) {
        setHasSavedGame(params);
      }
    },
    [],
  );

  const handleStartNewGame = useCallback(
    (difficulty: Difficulty, level: number) => {
      initializeNewGame(difficulty, level);
      setShowWinModal(false);
      setWinData(null);
    },
    [initializeNewGame],
  );

  const handleResumeGame = useCallback(async () => {
    await loadSavedGame();
    setShowWinModal(false);
    setWinData(null);
  }, [loadSavedGame]);

  const handleWinComplete = useCallback(async () => {
    if (gameState) {
      await triggerWin();
      const isLevel15AndNotLegendary =
        gameState.currentLevel === 15 && gameState.difficulty !== 'legendary';
      setWinData({
        difficulty: gameState.difficulty,
        level: gameState.currentLevel,
        elapsedTime: gameState.elapsedTime,
        hintsUsed: gameState.hintsUsed,
        isLevel15AndNotLegendary,
      });
      setShowWinModal(true);
    }
  }, [gameState, triggerWin]);

  const handleNextLevel = useCallback(() => {
    if (gameState) {
      const nextLevel = gameState.currentLevel + 1;
      initializeNewGame(gameState.difficulty, nextLevel);
      setShowWinModal(false);
      setWinData(null);
    }
  }, [gameState, initializeNewGame]);

  const handleSelectDifficulty = useCallback(() => {
    setShowWinModal(false);
    setWinData(null);
    setCurrentScreen('Difficulty');
  }, []);

  const handleBack = useCallback(async () => {
    if (gameState && gameState.board) {
      setCurrentScreen('Difficulty');
    }
  }, [gameState]);

  const handleHint = useCallback((): boolean => {
    return useHint();
  }, [useHint]);

  const renderScreen = () => {
    switch (currentScreen) {
      case 'Splash':
        return (
          <SplashScreen
            onNavigate={handleNavigate}
            checkSavedGame={checkSavedGame}
          />
        );
      case 'Difficulty':
        return (
          <DifficultyScreen
            onNavigate={handleNavigate}
            hasSavedGame={hasSavedGame}
            onStartNewGame={handleStartNewGame}
            onResumeGame={handleResumeGame}
          />
        );
      case 'Game':
        return (
          <GameScreen
            gameState={gameState}
            onSelectCell={selectCell}
            onNumberPress={inputNumber}
            onClearPress={clearCell}
            onPencilToggle={togglePencilMode}
            onHint={handleHint}
            onUndo={undo}
            onPause={pauseGame}
            onResume={resumeGame}
            onWin={handleWinComplete}
            onBack={handleBack}
          />
        );
      default:
        return null;
    }
  };

  return (
    <View style={styles.container}>
      <StatusBar
        barStyle="dark-content"
        backgroundColor={COLORS.screenBackground}
      />
      {renderScreen()}
      {winData && (
        <WinScreen
          visible={showWinModal}
          difficulty={winData.difficulty}
          level={winData.level}
          elapsedTime={winData.elapsedTime}
          hintsUsed={winData.hintsUsed}
          isLevel15AndNotLegendary={winData.isLevel15AndNotLegendary}
          onNextLevel={handleNextLevel}
          onSelectDifficulty={handleSelectDifficulty}
        />
      )}
    </View>
  );
}

export default function App() {
  return (
    <SafeAreaProvider>
      <AppContent />
    </SafeAreaProvider>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.screenBackground,
  },
});
