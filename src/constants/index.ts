// Design System Constants

export const COLORS = {
  // Primary
  primaryDefault: '#1A6FBF',
  primaryLight: '#4D9FE0',
  primaryDark: '#0D4F8F',

  // Backgrounds
  screenBackground: '#F5F7FA',
  surface: '#FFFFFF',
  cardBackground: '#FFFFFF',

  // Text
  textPrimary: '#1A1A2E',
  textSecondary: '#6B7280',
  textOnPrimary: '#FFFFFF',

  // Status
  error: '#E53935',
  success: '#2E7D32',
  warning: '#F57C00',

  // Borders & Dividers
  divider: '#E5E7EB',
  border: '#D1D5DB',

  // Game-specific
  givenCellBackground: '#E8EEF5',
  selectedCell: '#DBEAFE',
  conflictCell: '#FEE2E2',
  hintCell: '#D1FAE5',
  highlightedCell: '#E0E7FF',
  sameNumberHighlight: '#C7D2FE',
};

export const TYPOGRAPHY = {
  fontFamily: 'Cairo',
  directions: {
    textDirection: 'rtl' as const,
    textAlign: 'right' as const,
  },
  sizes: {
    headingLarge: 24,
    headingMedium: 20,
    bodyLarge: 16,
    bodySmall: 14,
    label: 14,
    caption: 12,
    gridNumber: 22,
    pencilNote: 9,
  },
  lineHeights: {
    headingLarge: 32,
    headingMedium: 28,
    bodyLarge: 24,
    bodySmall: 20,
    label: 20,
    caption: 16,
    gridNumber: 28,
    pencilNote: 12,
  },
  weights: {
    regular: '400' as const,
    medium: '500' as const,
    semiBold: '600' as const,
    bold: '700' as const,
  },
};

export const SPACING = {
  baseUnit: 8,
  screenSideMargin: 16,
  sectionGap: 24,
  cardPadding: 16,
  itemSpacing: 12,
  touchTarget: 48,
};

export const BORDERS = {
  radius: {
    buttons: 12,
    cards: 16,
    inputFields: 8,
    chipsTags: 20,
    bottomSheet: 24,
  },
  widths: {
    gridOuter: 2,
    gridBlock: 2,
    gridCell: 0.5,
  },
};

export const ELEVATION = {
  flat: {},
  card: {
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.08,
    shadowRadius: 4,
    elevation: 1,
  },
  fab: {
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.12,
    shadowRadius: 8,
    elevation: 2,
  },
  modal: {
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.16,
    shadowRadius: 24,
    elevation: 3,
  },
};

export const GAME_CONSTANTS = {
  gridSize: 9,
  boxSize: 3,
  maxHints: 3,
  maxPencilNotes: 9,
  levelsToUnlock: 15,
  animationDuration: 200,
};
