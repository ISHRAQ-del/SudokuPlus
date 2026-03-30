import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import { COLORS, TYPOGRAPHY, SPACING, BORDERS, ELEVATION } from '../constants';

interface ToolbarProps {
  onUndo: () => void;
  onPencilToggle: () => void;
  onHint: () => void;
  isPencilMode: boolean;
  hintsRemaining: number;
  canUndo: boolean;
  disabled?: boolean;
}

const Toolbar: React.FC<ToolbarProps> = ({
  onUndo,
  onPencilToggle,
  onHint,
  isPencilMode,
  hintsRemaining,
  canUndo,
  disabled = false,
}) => {
  return (
    <View style={styles.container}>
      <TouchableOpacity
        style={[styles.toolButton, (!canUndo || disabled) && styles.disabledButton]}
        onPress={onUndo}
        disabled={!canUndo || disabled}
        activeOpacity={0.7}
      >
        <Text style={[styles.icon, (!canUndo || disabled) && styles.disabledIcon]}>
          ↩
        </Text>
        <Text style={[styles.label, (!canUndo || disabled) && styles.disabledText]}>
          تراجع
        </Text>
      </TouchableOpacity>

      <TouchableOpacity
        style={[
          styles.toolButton,
          styles.pencilButton,
          isPencilMode && styles.pencilActive,
          disabled && styles.disabledButton,
        ]}
        onPress={onPencilToggle}
        disabled={disabled}
        activeOpacity={0.7}
      >
        <Text style={[styles.icon, disabled && styles.disabledIcon]}>
          ✎
        </Text>
        <Text style={[styles.label, disabled && styles.disabledText]}>
          ملاحظات
        </Text>
      </TouchableOpacity>

      <TouchableOpacity
        style={[
          styles.toolButton,
          styles.hintButton,
          (hintsRemaining <= 0 || disabled) && styles.disabledButton,
        ]}
        onPress={onHint}
        disabled={hintsRemaining <= 0 || disabled}
        activeOpacity={0.7}
      >
        <Text style={[styles.icon, (hintsRemaining <= 0 || disabled) && styles.disabledIcon]}>
          💡
        </Text>
        <Text style={[styles.label, (hintsRemaining <= 0 || disabled) && styles.disabledText]}>
          تلميح ({hintsRemaining})
        </Text>
      </TouchableOpacity>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    paddingHorizontal: SPACING.screenSideMargin,
    paddingVertical: SPACING.itemSpacing,
    backgroundColor: COLORS.surface,
    borderRadius: BORDERS.radius.cards,
    marginHorizontal: SPACING.screenSideMargin,
    ...ELEVATION.card,
  },
  toolButton: {
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: SPACING.itemSpacing,
    paddingHorizontal: SPACING.cardPadding,
    borderRadius: BORDERS.radius.buttons,
    minWidth: 80,
    backgroundColor: COLORS.surface,
  },
  pencilButton: {
    borderWidth: 2,
    borderColor: COLORS.primaryDefault,
  },
  pencilActive: {
    backgroundColor: COLORS.primaryLight,
  },
  hintButton: {
    borderWidth: 2,
    borderColor: COLORS.warning,
  },
  disabledButton: {
    opacity: 0.5,
  },
  icon: {
    fontSize: 24,
    marginBottom: 4,
  },
  disabledIcon: {
    opacity: 0.5,
  },
  label: {
    fontSize: TYPOGRAPHY.sizes.caption,
    fontFamily: TYPOGRAPHY.fontFamily,
    fontWeight: TYPOGRAPHY.weights.medium,
    color: COLORS.textPrimary,
  },
  disabledText: {
    color: COLORS.textSecondary,
  },
});

export default Toolbar;
