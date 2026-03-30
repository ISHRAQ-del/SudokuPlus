import React from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  Dimensions,
} from 'react-native';
import { Cell } from '../types';
import { COLORS, TYPOGRAPHY, SPACING, BORDERS, GAME_CONSTANTS } from '../constants';

const { gridSize, boxSize } = GAME_CONSTANTS;

interface SudokuGridProps {
  cells: Cell[][];
  selectedCell: { row: number; col: number } | null;
  onCellPress: (row: number, col: number) => void;
  isPaused?: boolean;
}

const getCellStyles = (
  row: number,
  col: number,
  cell: Cell,
  selectedCell: { row: number; col: number } | null,
  cells: Cell[][],
  cellSize: number,
  styles: any,
) => {
  const cellStyles: any[] = [styles.cell, { width: cellSize, height: cellSize }];

  if (cell.isGiven) {
    cellStyles.push(styles.givenCell);
  } else if (cell.isHint) {
    cellStyles.push(styles.hintCell);
  }

  if (selectedCell && selectedCell.row === row && selectedCell.col === col) {
    cellStyles.push(styles.selectedCell);
  }

  const isSameRow = selectedCell?.row === row;
  const isSameCol = selectedCell?.col === col;
  const isSameBox =
    selectedCell &&
    Math.floor(selectedCell.row / 3) === Math.floor(row / 3) &&
    Math.floor(selectedCell.col / 3) === Math.floor(col / 3);

  if (selectedCell && (isSameRow || isSameCol || isSameBox)) {
    cellStyles.push(styles.highlightedCell);
  }

  if (
    selectedCell &&
    selectedCell.row !== undefined &&
    selectedCell.col !== undefined &&
    cells[selectedCell.row][selectedCell.col].value === cell.value &&
    cell.value !== null
  ) {
    cellStyles.push(styles.sameNumberHighlight);
  }

  if (cell.value !== null) {
    const num = cell.value;
    for (let i = 0; i < gridSize; i++) {
      for (let j = 0; j < gridSize; j++) {
        if (i !== row && j !== col && cells[i][j].value === num) {
          if (
            Math.floor(i / 3) === Math.floor(row / 3) &&
            Math.floor(j / 3) === Math.floor(col / 3)
          ) {
            cellStyles.push(styles.conflictCell);
          }
        }
      }
    }
  }

  const isRightBorder = (col + 1) % boxSize === 0 && col !== gridSize - 1;
  const isBottomBorder = (row + 1) % boxSize === 0 && row !== gridSize - 1;

  if (isRightBorder) {
    cellStyles.push(styles.rightBlockBorder);
  }
  if (isBottomBorder) {
    cellStyles.push(styles.bottomBlockBorder);
  }

  return cellStyles;
};

const SudokuGrid: React.FC<SudokuGridProps> = ({
  cells,
  selectedCell,
  onCellPress,
  isPaused = false,
}) => {
  const screenWidth = Dimensions.get('window').width;
  const gridWidth = screenWidth - SPACING.screenSideMargin * 2;
  const cellSize = Math.floor(
    (gridWidth - BORDERS.widths.gridOuter * 2 - BORDERS.widths.gridCell * 8) / 9,
  );

  const renderCell = (row: number, col: number) => {
    const cell = cells[row][col];
    const cellStyle = getCellStyles(
      row,
      col,
      cell,
      selectedCell,
      cells,
      cellSize,
      styles,
    );

    return (
      <TouchableOpacity
        key={`${row}-${col}`}
        style={cellStyle}
        onPress={() => !isPaused && onCellPress(row, col)}
        disabled={isPaused || cell.isGiven || cell.isHint}
        activeOpacity={0.7}
      >
        {cell.value !== null ? (
          <Text
            style={[
              styles.cellNumber,
              cell.isGiven ? styles.givenNumber : styles.playerNumber,
            ]}
          >
            {cell.value}
          </Text>
        ) : cell.notes.length > 0 ? (
          <View style={styles.notesContainer}>
            {[1, 2, 3, 4, 5, 6, 7, 8, 9].map(num => (
              <Text
                key={num}
                style={[
                  styles.noteNumber,
                  cell.notes.includes(num) && styles.noteActive,
                ]}
              >
                {cell.notes.includes(num) ? num : ' '}
              </Text>
            ))}
          </View>
        ) : null}
      </TouchableOpacity>
    );
  };

  const renderRow = (row: number) => {
    return (
      <View key={row} style={styles.row}>
        {Array.from({ length: gridSize }, (_, col) => renderCell(row, col))}
      </View>
    );
  };

  return (
    <View style={[styles.container, { width: gridWidth }]}>
      {Array.from({ length: gridSize }, (_, row) => renderRow(row))}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    backgroundColor: COLORS.surface,
    borderRadius: BORDERS.radius.cards,
    borderWidth: BORDERS.widths.gridOuter,
    borderColor: COLORS.textPrimary,
    overflow: 'hidden',
    alignSelf: 'center',
  },
  row: {
    flexDirection: 'row',
  },
  cell: {
    justifyContent: 'center',
    alignItems: 'center',
    borderWidth: BORDERS.widths.gridCell,
    borderColor: COLORS.border,
    backgroundColor: COLORS.surface,
  },
  givenCell: {
    backgroundColor: COLORS.givenCellBackground,
  },
  hintCell: {
    backgroundColor: COLORS.hintCell,
  },
  selectedCell: {
    backgroundColor: COLORS.selectedCell,
  },
  highlightedCell: {
    backgroundColor: COLORS.highlightedCell,
  },
  sameNumberHighlight: {
    backgroundColor: COLORS.sameNumberHighlight,
  },
  conflictCell: {
    backgroundColor: COLORS.conflictCell,
  },
  rightBlockBorder: {
    borderRightWidth: BORDERS.widths.gridBlock,
    borderRightColor: COLORS.textPrimary,
  },
  bottomBlockBorder: {
    borderBottomWidth: BORDERS.widths.gridBlock,
    borderBottomColor: COLORS.textPrimary,
  },
  cellNumber: {
    fontSize: TYPOGRAPHY.sizes.gridNumber,
    lineHeight: TYPOGRAPHY.lineHeights.gridNumber,
    fontFamily: TYPOGRAPHY.fontFamily,
  },
  givenNumber: {
    fontWeight: TYPOGRAPHY.weights.bold,
    color: COLORS.textPrimary,
  },
  playerNumber: {
    fontWeight: TYPOGRAPHY.weights.regular,
    color: COLORS.primaryDefault,
  },
  notesContainer: {
    flex: 1,
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'center',
    alignItems: 'center',
    padding: 2,
  },
  noteNumber: {
    fontSize: TYPOGRAPHY.sizes.pencilNote,
    lineHeight: TYPOGRAPHY.lineHeights.pencilNote,
    width: '33%',
    textAlign: 'center',
    color: COLORS.textSecondary,
  },
  noteActive: {
    color: COLORS.textPrimary,
  },
});

export default SudokuGrid;
