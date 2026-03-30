import React, { useEffect, useRef } from 'react';
import {
  View,
  Text,
  StyleSheet,
  Animated,
  ActivityIndicator,
} from 'react-native';
import { COLORS, TYPOGRAPHY, SPACING } from '../constants';
import { Screen } from '../types';

interface SplashScreenProps {
  onNavigate: (screen: Screen, hasSavedGame: boolean) => void;
  checkSavedGame: () => Promise<boolean>;
}

const SplashScreen: React.FC<SplashScreenProps> = ({ onNavigate, checkSavedGame }) => {
  const fadeAnim = useRef(new Animated.Value(0)).current;
  const scaleAnim = useRef(new Animated.Value(0.8)).current;

  useEffect(() => {
    Animated.parallel([
      Animated.timing(fadeAnim, {
        toValue: 1,
        duration: 500,
        useNativeDriver: true,
      }),
      Animated.spring(scaleAnim, {
        toValue: 1,
        tension: 50,
        friction: 7,
        useNativeDriver: true,
      }),
    ]).start();

    const timer = setTimeout(async () => {
      const hasSaved = await checkSavedGame();
      onNavigate('Difficulty', hasSaved);
    }, 2000);

    return () => clearTimeout(timer);
  }, [fadeAnim, scaleAnim, onNavigate, checkSavedGame]);

  return (
    <View style={styles.container}>
      <Animated.View
        style={[
          styles.content,
          {
            opacity: fadeAnim,
            transform: [{ scale: scaleAnim }],
          },
        ]}
      >
        <Text style={styles.logo}>سودوكو</Text>
        <Text style={styles.plus}>بليس</Text>
        <ActivityIndicator
          size="small"
          color={COLORS.primaryDefault}
          style={styles.loader}
        />
      </Animated.View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: COLORS.screenBackground,
  },
  content: {
    alignItems: 'center',
  },
  logo: {
    fontSize: 48,
    fontFamily: TYPOGRAPHY.fontFamily,
    fontWeight: TYPOGRAPHY.weights.bold,
    color: COLORS.primaryDefault,
  },
  plus: {
    fontSize: 32,
    fontFamily: TYPOGRAPHY.fontFamily,
    fontWeight: TYPOGRAPHY.weights.semiBold,
    color: COLORS.primaryDark,
    marginTop: -8,
  },
  loader: {
    marginTop: SPACING.sectionGap,
  },
});

export default SplashScreen;
