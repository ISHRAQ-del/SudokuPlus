import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity, Modal } from 'react-native';
import { COLORS, TYPOGRAPHY, SPACING, BORDERS, ELEVATION } from '../constants';
import { getDifficultyInfo } from '../constants/difficulties';
import { Difficulty } from '../types';

interface WinScreenProps {
  visible: boolean;
  difficulty: Difficulty;
  level: number;
  elapsedTime: number;
  hintsUsed: number;
  isLevel15AndNotLegendary: boolean;
  onNextLevel: () => void;
  onSelectDifficulty: () => void;
}

const formatTime = (seconds: number): string => {
  const mins = Math.floor(seconds / 60);
  const secs = seconds % 60;
  if (mins === 0) return `${secs} ثانية`;
  return `${mins} دقيقة و ${secs} ثانية`;
};

const WinScreen: React.FC<WinScreenProps> = ({
  visible,
  difficulty,
  level,
  elapsedTime,
  hintsUsed,
  isLevel15AndNotLegendary,
  onNextLevel,
  onSelectDifficulty,
}) => {
  const difficultyInfo = getDifficultyInfo(difficulty);
  const isLegendary = difficulty === 'legendary';

  return (
    <Modal
      visible={visible}
      transparent
      animationType="fade"
      statusBarTranslucent
    >
      <View style={styles.overlay}>
        <View style={styles.container}>
          <Text style={styles.trophy}>🏆</Text>
          <Text style={styles.congrats}>أحسنت!</Text>

          {isLevel15AndNotLegendary && (
            <View style={styles.newDifficultyBadge}>
              <Text style={styles.newDifficultyText}>
                🎉 أتممت المرحلة! المرحلة التالية مفتوحة الآن
              </Text>
            </View>
          )}

          <View style={styles.statsContainer}>
            <View style={styles.statRow}>
              <Text style={styles.statLabel}>المرحلة</Text>
              <Text style={styles.statValue}>
                {difficultyInfo.nameAr} — المستوى {level}
              </Text>
            </View>

            <View style={styles.statRow}>
              <Text style={styles.statLabel}>الوقت</Text>
              <Text style={styles.statValue}>{formatTime(elapsedTime)}</Text>
            </View>

            <View style={styles.statRow}>
              <Text style={styles.statLabel}>التلميحات</Text>
              <Text style={styles.statValue}>
                {hintsUsed === 0 ? '0 — حللته بنفسك! ⭐' : `${hintsUsed} تلميح`}
              </Text>
            </View>
          </View>

          <View style={styles.buttonsContainer}>
            <TouchableOpacity
              style={[styles.button, styles.primaryButton]}
              onPress={onNextLevel}
              activeOpacity={0.7}
            >
              <Text style={styles.primaryButtonText}>المستوى التالي</Text>
            </TouchableOpacity>

            <TouchableOpacity
              style={[styles.button, styles.secondaryButton]}
              onPress={onSelectDifficulty}
              activeOpacity={0.7}
            >
              <Text style={styles.secondaryButtonText}>اختيار مرحلة</Text>
            </TouchableOpacity>
          </View>
        </View>
      </View>
    </Modal>
  );
};

const styles = StyleSheet.create({
  overlay: {
    flex: 1,
    backgroundColor: 'rgba(0, 0, 0, 0.6)',
    justifyContent: 'center',
    alignItems: 'center',
    padding: SPACING.screenSideMargin,
  },
  container: {
    backgroundColor: COLORS.surface,
    borderRadius: BORDERS.radius.bottomSheet,
    padding: SPACING.sectionGap,
    alignItems: 'center',
    width: '100%',
    maxWidth: 340,
    ...ELEVATION.modal,
  },
  trophy: {
    fontSize: 64,
    marginBottom: SPACING.itemSpacing,
  },
  congrats: {
    fontSize: TYPOGRAPHY.sizes.headingLarge,
    fontFamily: TYPOGRAPHY.fontFamily,
    fontWeight: TYPOGRAPHY.weights.bold,
    color: COLORS.textPrimary,
    marginBottom: SPACING.sectionGap,
  },
  newDifficultyBadge: {
    backgroundColor: COLORS.success,
    borderRadius: BORDERS.radius.buttons,
    paddingVertical: SPACING.itemSpacing,
    paddingHorizontal: SPACING.cardPadding,
    marginBottom: SPACING.sectionGap,
  },
  newDifficultyText: {
    fontSize: TYPOGRAPHY.sizes.bodySmall,
    fontFamily: TYPOGRAPHY.fontFamily,
    fontWeight: TYPOGRAPHY.weights.medium,
    color: COLORS.textOnPrimary,
    textAlign: 'center',
  },
  statsContainer: {
    width: '100%',
    marginBottom: SPACING.sectionGap,
  },
  statRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: SPACING.itemSpacing,
    borderBottomWidth: 1,
    borderBottomColor: COLORS.divider,
  },
  statLabel: {
    fontSize: TYPOGRAPHY.sizes.bodyLarge,
    fontFamily: TYPOGRAPHY.fontFamily,
    color: COLORS.textSecondary,
  },
  statValue: {
    fontSize: TYPOGRAPHY.sizes.bodyLarge,
    fontFamily: TYPOGRAPHY.fontFamily,
    fontWeight: TYPOGRAPHY.weights.semiBold,
    color: COLORS.textPrimary,
  },
  buttonsContainer: {
    width: '100%',
  },
  button: {
    borderRadius: BORDERS.radius.buttons,
    paddingVertical: SPACING.cardPadding,
    alignItems: 'center',
    marginBottom: SPACING.itemSpacing,
  },
  primaryButton: {
    backgroundColor: COLORS.primaryDefault,
  },
  primaryButtonText: {
    fontSize: TYPOGRAPHY.sizes.bodyLarge,
    fontFamily: TYPOGRAPHY.fontFamily,
    fontWeight: TYPOGRAPHY.weights.semiBold,
    color: COLORS.textOnPrimary,
  },
  secondaryButton: {
    backgroundColor: COLORS.surface,
    borderWidth: 2,
    borderColor: COLORS.primaryDefault,
  },
  secondaryButtonText: {
    fontSize: TYPOGRAPHY.sizes.bodyLarge,
    fontFamily: TYPOGRAPHY.fontFamily,
    fontWeight: TYPOGRAPHY.weights.semiBold,
    color: COLORS.primaryDefault,
  },
});

export default WinScreen;
