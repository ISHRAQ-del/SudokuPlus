import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { COLORS, TYPOGRAPHY, SPACING, BORDERS, ELEVATION } from '../constants';

interface TimerDisplayProps {
  elapsedTime: number;
  isPaused?: boolean;
}

const formatTime = (seconds: number): string => {
  const mins = Math.floor(seconds / 60);
  const secs = seconds % 60;
  return `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
};

const TimerDisplay: React.FC<TimerDisplayProps> = ({ elapsedTime, isPaused = false }) => {
  return (
    <View style={[styles.container, isPaused && styles.paused]}>
      <Text style={[styles.label, isPaused && styles.pausedText]}>الوقت</Text>
      <Text style={[styles.time, isPaused && styles.pausedText]}>
        {formatTime(elapsedTime)}
      </Text>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: SPACING.itemSpacing,
    paddingHorizontal: SPACING.cardPadding,
    backgroundColor: COLORS.surface,
    borderRadius: BORDERS.radius.buttons,
    ...ELEVATION.card,
  },
  paused: {
    opacity: 0.7,
  },
  label: {
    fontSize: TYPOGRAPHY.sizes.caption,
    fontFamily: TYPOGRAPHY.fontFamily,
    fontWeight: TYPOGRAPHY.weights.medium,
    color: COLORS.textSecondary,
    marginBottom: 2,
  },
  time: {
    fontSize: TYPOGRAPHY.sizes.headingMedium,
    fontFamily: TYPOGRAPHY.fontFamily,
    fontWeight: TYPOGRAPHY.weights.bold,
    color: COLORS.textPrimary,
  },
  pausedText: {
    color: COLORS.textSecondary,
  },
});

export default TimerDisplay;
