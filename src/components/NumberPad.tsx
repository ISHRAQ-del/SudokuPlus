import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import { COLORS, TYPOGRAPHY, SPACING, BORDERS, ELEVATION } from '../constants';

interface NumberPadProps {
  onNumberPress: (num: number) => void;
  onClearPress: () => void;
  isPencilMode: boolean;
  disabled?: boolean;
}

const NumberPad: React.FC<NumberPadProps> = ({
  onNumberPress,
  onClearPress,
  isPencilMode,
  disabled = false,
}) => {
  const numbers = [1, 2, 3, 4, 5, 6, 7, 8, 9];

  return (
    <View style={styles.container}>
      <View style={styles.row}>
        {numbers.slice(0, 5).map(num => (
          <TouchableOpacity
            key={num}
            style={[styles.numberButton, disabled && styles.disabledButton]}
            onPress={() => onNumberPress(num)}
            disabled={disabled}
            activeOpacity={0.7}
          >
            <Text style={[styles.numberText, disabled && styles.disabledText]}>
              {num}
            </Text>
          </TouchableOpacity>
        ))}
      </View>
      <View style={styles.row}>
        {numbers.slice(5).map(num => (
          <TouchableOpacity
            key={num}
            style={[styles.numberButton, disabled && styles.disabledButton]}
            onPress={() => onNumberPress(num)}
            disabled={disabled}
            activeOpacity={0.7}
          >
            <Text style={[styles.numberText, disabled && styles.disabledText]}>
              {num}
            </Text>
          </TouchableOpacity>
        ))}
        <TouchableOpacity
          style={[
            styles.clearButton,
            (isPencilMode || disabled) && styles.disabledButton,
          ]}
          onPress={onClearPress}
          disabled={isPencilMode || disabled}
          activeOpacity={0.7}
        >
          <Text
            style={[
              styles.clearText,
              (isPencilMode || disabled) && styles.disabledText,
            ]}
          >
            ✕
          </Text>
        </TouchableOpacity>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    paddingHorizontal: SPACING.screenSideMargin,
    paddingVertical: SPACING.itemSpacing,
  },
  row: {
    flexDirection: 'row',
    justifyContent: 'space-evenly',
    marginBottom: SPACING.itemSpacing,
  },
  numberButton: {
    width: 56,
    height: 56,
    borderRadius: BORDERS.radius.buttons,
    backgroundColor: COLORS.surface,
    justifyContent: 'center',
    alignItems: 'center',
    ...ELEVATION.card,
  },
  numberText: {
    fontSize: TYPOGRAPHY.sizes.headingMedium,
    fontFamily: TYPOGRAPHY.fontFamily,
    fontWeight: TYPOGRAPHY.weights.semiBold,
    color: COLORS.textPrimary,
  },
  clearButton: {
    width: 56,
    height: 56,
    borderRadius: BORDERS.radius.buttons,
    backgroundColor: COLORS.error,
    justifyContent: 'center',
    alignItems: 'center',
    ...ELEVATION.card,
  },
  clearText: {
    fontSize: TYPOGRAPHY.sizes.headingMedium,
    fontFamily: TYPOGRAPHY.fontFamily,
    fontWeight: TYPOGRAPHY.weights.bold,
    color: COLORS.textOnPrimary,
  },
  disabledButton: {
    backgroundColor: COLORS.divider,
    shadowOpacity: 0,
    elevation: 0,
  },
  disabledText: {
    color: COLORS.textSecondary,
  },
});

export default NumberPad;
