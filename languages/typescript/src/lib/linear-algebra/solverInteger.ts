import { subRows, swapRows } from "./rowOperations.ts"

/**
 * Transforms an augmented matrix into Upper Triangular form (Row Echelon Form)
 * using only integer operations.
 * * @param matrix - The flat array representing the augmented matrix
 * @param numCols - The number of columns (including the RHS vector)
 */
export const toRefInteger = (matrix: bigint[], numCols: number): number => {
  const numRows = Math.floor(matrix.length / numCols)
  let currentRow = 0
  let pivotCount = 0

  // Loop through each column to establish a pivot
  for (let currentColumn = 0; currentColumn < numCols - 1 && currentRow < numRows; currentColumn++) {
    // 1. Find a row with a non-zero value in this column to act as our pivot
    let pivotRow = currentRow
    while (pivotRow < numRows && matrix[pivotRow * numCols + currentColumn] === 0n) {
      pivotRow++
    }

    // If this column is all zeros, move to the next column
    if (pivotRow === numRows) {
      continue
    }
    pivotCount++

    // 2. Bring the pivot row to the current 'currentRow' position
    if (pivotRow !== currentRow) {
      swapRows(matrix, numCols, currentRow, pivotRow)
    }

    // 3. Eliminate all values below the pivot in this column
    for (let targetRow = currentRow + 1; targetRow < numRows; targetRow++) {
      // Perform Euclidean steps until the target value is eliminated (reduced to zero)
      while (matrix[targetRow * numCols + currentColumn] !== 0n) {
        const pivotValue = matrix[currentRow * numCols + currentColumn]
        const targetValue = matrix[targetRow * numCols + currentColumn]

        // integer division
        const multiplier = targetValue / pivotValue

        // remainder from integer division is now in target row
        subRows(matrix, numCols, targetRow, currentRow, multiplier)

        // If target value wasn't perfectly eliminated, swap and continue the cycle
        if (matrix[targetRow * numCols + currentColumn] !== 0n) {
          swapRows(matrix, numCols, currentRow, targetRow)
        }
      }
    }

    // Move to the next row now that this one is finalized
    currentRow++
  }

  return pivotCount
}

/**
 * Solves an Upper Triangular system for x.
 * @param matrix - The flat array (already in REF)
 * @param numCols - Number of columns (including the RHS)
 */
export function solveInteger(matrix: bigint[], numCols: number): bigint[] {
  const numRows = matrix.length / numCols
  const solution = new Array(numRows).fill(0n)

  // Start from the bottom row and move up
  for (let row = numRows - 1; row >= 0; row--) {
    let zeroCount = 0
    for (let i = 0; i < numCols - 1; i++) {
      if (matrix[row * numCols + i] === 0n) {
        zeroCount++
      } else {
        break
      }
    }
    if (zeroCount === numCols - 1) {
      if (matrix[row * numCols + numCols - 1] !== 0n) {
        throw new Error("No solution exists.")
      }
      continue
    }
    const pivotCol = row // In a full-rank matrix, pivot is at [row][row]
    let rhs = matrix[row * numCols + (numCols - 1)] // The last element in the row

    // Subtract known values (to the right of the pivot) from RHS
    for (let col = row + 1; col < numCols - 1; col++) {
      rhs -= matrix[row * numCols + col] * solution[col]
    }

    // Solve for the current variable
    // In integer systems, this division must be exact!
    const pivotValue = matrix[row * numCols + pivotCol]

    if (rhs % pivotValue !== 0n) {
      throw new Error("No integer solution exists: division not clean.")
    }

    solution[row] = rhs / pivotValue
  }

  return solution
}
