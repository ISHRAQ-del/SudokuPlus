import React, { useState, useEffect, useCallback } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  Alert,
  ActivityIndicator,
} from 'react-native';
import { COLORS, TYPOGRAPHY, SPACING, BORDERS, ELEVATION } from '../constants';
import { DifficultyCard } from '../components';
import { DIFFICULTIES } from '../constants/difficulties';
import { Screen, Difficulty, ProgressData } from '../types';
import { loadProgress, clearSavedGame } from '../storage';

interface DifficultyScreenProps {
  onNavigate: (screen: Screen, params?: any) => void;
  hasSavedGame: boolean;
  onStartNewGame: (difficulty: Difficulty, level: number) => void;
  onResumeGame: () => void;
}

const DifficultyScreen: React.FC<DifficultyScreenProps> = ({
  onNavigate,
  hasSavedGame,
  onStartNewGame,
  onResumeGame,
}) => {
  const [progress, setProgress] = useState<ProgressData | null>(null);
  const [loading, setLoading] = useState(true);

  const loadData = useCallback(async () => {
    setLoading(true);
    const data = await loadProgress();
    setProgress(data);
    setLoading(false);
  }, []);

  useEffect(() => {
    loadData();
  }, [loadData]);

  const handleDifficultyPress = (difficulty: Difficulty) => {
    const completedLevels = progress?.completedLevels[difficulty] || 0;
    const nextLevel = completedLevels + 1;
    onStartNewGame(difficulty, nextLevel);
    onNavigate('Game');
  };

  const handleResume = () => {
    onResumeGame();
    onNavigate('Game');
  };

  const handleNewGame = async () => {
    if (hasSavedGame) {
      Alert.alert(
        'لعبة جديدة',
        'هل تريد التخلي عن التقدم الحالي وبدء لعبة جديدة؟',
        [
          { text: 'لا، استمر', style: 'cancel' },
          {
            text: 'نعم، ابدأ جديد',
            style: 'destructive',
            onPress: async () => {
              await clearSavedGame();
              onNavigate('Difficulty', false);
            },
          },
        ],
      );
    }
  };

  if (loading) {
    return (
      <View style={styles.loadingContainer}>
        <ActivityIndicator size="large" color={COLORS.primaryDefault} />
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.title}>سودوكو بلس</Text>
        <Text style={styles.subtitle}>اختر مرحلة الصعوبة</Text>
      </View>

      <ScrollView
        style={styles.scrollView}
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        {hasSavedGame && (
          <TouchableOpacity
            style={[styles.resumeCard, styles.highlightedCard]}
            onPress={handleResume}
            activeOpacity={0.7}
          >
            <View style={styles.resumeContent}>
              <Text style={styles.resumeIcon}>▶</Text>
              <View style={styles.resumeTextContainer}>
                <Text style={styles.resumeTitle}>استئناف اللعبة</Text>
                <Text style={styles.resumeSubtitle}>
                  لديك لعبة غير مكتملة
                </Text>
              </View>
            </View>
          </TouchableOpacity>
        )}

        {DIFFICULTIES.map(difficulty => {
          const isUnlocked =
            progress?.highestUnlockedDifficulty === difficulty.id ||
            DIFFICULTIES.findIndex(d => d.id === progress?.highestUnlockedDifficulty) >=
              DIFFICULTIES.findIndex(d => d.id === difficulty.id);

          const completedLevels = progress?.completedLevels[difficulty.id] || 0;
          const isHighestUnlocked = progress?.highestUnlockedDifficulty === difficulty.id;

          return (
            <DifficultyCard
              key={difficulty.id}
              difficulty={difficulty}
              isUnlocked={isUnlocked}
              completedLevels={completedLevels}
              onPress={() => handleDifficultyPress(difficulty.id)}
              isHighestUnlocked={isHighestUnlocked}
            />
          );
        })}
      </ScrollView>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.screenBackground,
    paddingTop: SPACING.sectionGap,
  },
  loadingContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: COLORS.screenBackground,
  },
  header: {
    paddingHorizontal: SPACING.screenSideMargin,
    marginBottom: SPACING.sectionGap,
  },
  title: {
    fontSize: TYPOGRAPHY.sizes.headingLarge,
    fontFamily: TYPOGRAPHY.fontFamily,
    fontWeight: TYPOGRAPHY.weights.bold,
    color: COLORS.textPrimary,
    textAlign: 'center',
  },
  subtitle: {
    fontSize: TYPOGRAPHY.sizes.bodyLarge,
    fontFamily: TYPOGRAPHY.fontFamily,
    color: COLORS.textSecondary,
    textAlign: 'center',
    marginTop: SPACING.itemSpacing,
  },
  scrollView: {
    flex: 1,
  },
  scrollContent: {
    paddingHorizontal: SPACING.screenSideMargin,
    paddingBottom: SPACING.sectionGap,
  },
  resumeCard: {
    backgroundColor: COLORS.primaryLight,
    borderRadius: BORDERS.radius.cards,
    padding: SPACING.cardPadding,
    marginBottom: SPACING.sectionGap,
    ...ELEVATION.fab,
  },
  highlightedCard: {
    borderWidth: 2,
    borderColor: COLORS.primaryDefault,
  },
  resumeContent: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  resumeIcon: {
    fontSize: 32,
    marginRight: SPACING.cardPadding,
  },
  resumeTextContainer: {
    flex: 1,
  },
  resumeTitle: {
    fontSize: TYPOGRAPHY.sizes.headingMedium,
    fontFamily: TYPOGRAPHY.fontFamily,
    fontWeight: TYPOGRAPHY.weights.semiBold,
    color: COLORS.textOnPrimary,
  },
  resumeSubtitle: {
    fontSize: TYPOGRAPHY.sizes.bodySmall,
    fontFamily: TYPOGRAPHY.fontFamily,
    color: COLORS.textOnPrimary,
    opacity: 0.9,
    marginTop: 4,
  },
});

export default DifficultyScreen;
