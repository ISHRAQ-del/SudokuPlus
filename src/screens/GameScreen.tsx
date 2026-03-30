import React, { useEffect, useCallback } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  AppState,
  AppStateStatus,
} from 'react-native';
import { COLORS, TYPOGRAPHY, SPACING, BORDERS, ELEVATION } from '../constants';
import { SudokuGrid, NumberPad, Toolbar, TimerDisplay } from '../components';
import { getDifficultyInfo } from '../constants/difficulties';
import { Screen } from '../types';

interface GameScreenProps {
  gameState: any;
  onSelectCell: (row: number, col: number) => void;
  onNumberPress: (num: number) => void;
  onClearPress: () => void;
  onPencilToggle: () => void;
  onHint: () => void;
  onUndo: () => void;
  onPause: () => void;
  onResume: () => void;
  onWin: () => void;
  onBack: () => void;
}

const GameScreen: React.FC<GameScreenProps> = ({
  gameState,
  onSelectCell,
  onNumberPress,
  onClearPress,
  onPencilToggle,
  onHint,
  onUndo,
  onPause,
  onResume,
  onWin,
  onBack,
}) => {
  const appState = React.useRef(AppState.currentState);

  useEffect(() => {
    const subscription = AppState.addEventListener('change', (nextAppState: AppStateStatus) => {
      if (appState.current === 'active' && nextAppState.match(/inactive|background/)) {
        onPause();
      } else if (appState.current.match(/inactive|background/) && nextAppState === 'active') {
        onResume();
      }
      appState.current = nextAppState;
    });

    return () => {
      subscription.remove();
    };
  }, [onPause, onResume]);

  useEffect(() => {
    if (gameState?.isCompleted) {
      onWin();
    }
  }, [gameState?.isCompleted, onWin]);

  const handleHint = useCallback(() => {
    onHint();
  }, [onHint]);

  if (!gameState) {
    return (
      <View style={styles.loadingContainer}>
        <Text style={styles.loadingText}>جاري التحميل...</Text>
      </View>
    );
  }

  const difficultyInfo = getDifficultyInfo(gameState.difficulty);

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <TouchableOpacity onPress={onBack} style={styles.backButton}>
          <Text style={styles.backIcon}>→</Text>
        </TouchableOpacity>
        <View style={styles.headerCenter}>
          <Text style={styles.difficultyName}>
            {difficultyInfo.nameAr} — المستوى {gameState.currentLevel}
          </Text>
        </View>
        <TimerDisplay elapsedTime={gameState.elapsedTime} isPaused={gameState.isPaused} />
      </View>

      <View style={styles.gameArea}>
        <SudokuGrid
          cells={gameState.board.cells}
          selectedCell={gameState.selectedCell}
          onCellPress={onSelectCell}
          isPaused={gameState.isPaused}
        />

        <Toolbar
          onUndo={onUndo}
          onPencilToggle={onPencilToggle}
          onHint={handleHint}
          isPencilMode={gameState.isPencilMode}
          hintsRemaining={gameState.hintsRemaining}
          canUndo={gameState.history.length > 0}
          disabled={gameState.isPaused}
        />

        <NumberPad
          onNumberPress={onNumberPress}
          onClearPress={onClearPress}
          isPencilMode={gameState.isPencilMode}
          disabled={gameState.isPaused || !gameState.selectedCell}
        />
      </View>

      {gameState.isPaused && (
        <View style={styles.pauseOverlay}>
          <View style={styles.pauseModal}>
            <Text style={styles.pauseTitle}>اللعبة متوقفة</Text>
            <TouchableOpacity
              style={styles.resumeButton}
              onPress={onResume}
              activeOpacity={0.7}
            >
              <Text style={styles.resumeButtonText}>متابعة</Text>
            </TouchableOpacity>
          </View>
        </View>
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.screenBackground,
  },
  loadingContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: COLORS.screenBackground,
  },
  loadingText: {
    fontSize: TYPOGRAPHY.sizes.bodyLarge,
    fontFamily: TYPOGRAPHY.fontFamily,
    color: COLORS.textSecondary,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: SPACING.screenSideMargin,
    paddingVertical: SPACING.itemSpacing,
    backgroundColor: COLORS.surface,
    ...ELEVATION.card,
  },
  backButton: {
    width: SPACING.touchTarget,
    height: SPACING.touchTarget,
    justifyContent: 'center',
    alignItems: 'center',
  },
  backIcon: {
    fontSize: 24,
    color: COLORS.textPrimary,
  },
  headerCenter: {
    flex: 1,
    alignItems: 'center',
  },
  difficultyName: {
    fontSize: TYPOGRAPHY.sizes.bodyLarge,
    fontFamily: TYPOGRAPHY.fontFamily,
    fontWeight: TYPOGRAPHY.weights.semiBold,
    color: COLORS.textPrimary,
  },
  gameArea: {
    flex: 1,
    justifyContent: 'center',
  },
  pauseOverlay: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: 'rgba(0, 0, 0, 0.5)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  pauseModal: {
    backgroundColor: COLORS.surface,
    borderRadius: BORDERS.radius.bottomSheet,
    padding: SPACING.sectionGap,
    alignItems: 'center',
    ...ELEVATION.modal,
  },
  pauseTitle: {
    fontSize: TYPOGRAPHY.sizes.headingLarge,
    fontFamily: TYPOGRAPHY.fontFamily,
    fontWeight: TYPOGRAPHY.weights.bold,
    color: COLORS.textPrimary,
    marginBottom: SPACING.sectionGap,
  },
  resumeButton: {
    backgroundColor: COLORS.primaryDefault,
    borderRadius: BORDERS.radius.buttons,
    paddingVertical: SPACING.itemSpacing,
    paddingHorizontal: SPACING.sectionGap,
    minWidth: 150,
    alignItems: 'center',
  },
  resumeButtonText: {
    fontSize: TYPOGRAPHY.sizes.bodyLarge,
    fontFamily: TYPOGRAPHY.fontFamily,
    fontWeight: TYPOGRAPHY.weights.semiBold,
    color: COLORS.textOnPrimary,
  },
});

export default GameScreen;
