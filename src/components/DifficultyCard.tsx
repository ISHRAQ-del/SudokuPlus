import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import { DifficultyInfo } from '../types';
import { COLORS, TYPOGRAPHY, SPACING, BORDERS, ELEVATION } from '../constants';

interface DifficultyCardProps {
  difficulty: DifficultyInfo;
  isUnlocked: boolean;
  completedLevels: number;
  onPress: () => void;
  isHighestUnlocked?: boolean;
}

const DifficultyCard: React.FC<DifficultyCardProps> = ({
  difficulty,
  isUnlocked,
  completedLevels,
  onPress,
  isHighestUnlocked = false,
}) => {
  const getLevelDisplay = () => {
    if (difficulty.id === 'legendary' && completedLevels >= 15) {
      return '∞';
    }
    return completedLevels >= 15 ? '15' : completedLevels.toString();
  };

  const getProgressPercentage = (): number => {
    if (completedLevels >= 15) return 100;
    return Math.round((completedLevels / 15) * 100);
  };

  return (
    <TouchableOpacity
      style={[
        styles.container,
        !isUnlocked && styles.lockedContainer,
        isHighestUnlocked && styles.highlightedContainer,
      ]}
      onPress={onPress}
      disabled={!isUnlocked}
      activeOpacity={isUnlocked ? 0.7 : 1}
    >
      <View style={styles.header}>
        <Text
          style={[styles.name, !isUnlocked && styles.lockedText]}
        >
          {difficulty.nameAr}
        </Text>
        {!isUnlocked && <Text style={styles.lockIcon}>🔒</Text>}
      </View>

      <Text style={[styles.cells, !isUnlocked && styles.lockedText]}>
        {difficulty.revealedCellsRange[0]}-{difficulty.revealedCellsRange[1]} خلية مكشوفة
      </Text>

      {isUnlocked && (
        <View style={styles.progressContainer}>
          <View style={styles.progressBar}>
            <View
              style={[
                styles.progressFill,
                { width: `${getProgressPercentage()}%` },
              ]}
            />
          </View>
          <Text style={styles.levelText}>
            المستوى {getLevelDisplay()}
          </Text>
        </View>
      )}
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  container: {
    backgroundColor: COLORS.surface,
    borderRadius: BORDERS.radius.cards,
    padding: SPACING.cardPadding,
    marginBottom: SPACING.itemSpacing,
    ...ELEVATION.card,
  },
  lockedContainer: {
    backgroundColor: COLORS.divider,
    opacity: 0.7,
  },
  highlightedContainer: {
    borderWidth: 2,
    borderColor: COLORS.primaryDefault,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: SPACING.itemSpacing,
  },
  name: {
    fontSize: TYPOGRAPHY.sizes.headingMedium,
    fontFamily: TYPOGRAPHY.fontFamily,
    fontWeight: TYPOGRAPHY.weights.semiBold,
    color: COLORS.textPrimary,
  },
  lockIcon: {
    fontSize: 20,
  },
  cells: {
    fontSize: TYPOGRAPHY.sizes.bodySmall,
    fontFamily: TYPOGRAPHY.fontFamily,
    color: COLORS.textSecondary,
    marginBottom: SPACING.itemSpacing,
  },
  lockedText: {
    color: COLORS.textSecondary,
  },
  progressContainer: {
    marginTop: SPACING.itemSpacing,
  },
  progressBar: {
    height: 8,
    backgroundColor: COLORS.divider,
    borderRadius: BORDERS.radius.chipsTags,
    overflow: 'hidden',
    marginBottom: 4,
  },
  progressFill: {
    height: '100%',
    backgroundColor: COLORS.primaryDefault,
    borderRadius: BORDERS.radius.chipsTags,
  },
  levelText: {
    fontSize: TYPOGRAPHY.sizes.caption,
    fontFamily: TYPOGRAPHY.fontFamily,
    fontWeight: TYPOGRAPHY.weights.medium,
    color: COLORS.textSecondary,
    textAlign: 'center',
  },
});

export default DifficultyCard;
