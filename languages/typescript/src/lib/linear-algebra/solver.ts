import { swapPositions } from "../data-structures/strided-array.ts"
import type { FloatArray } from "../data-structures/types.ts"

const EPSILON = 1e-9

export const isClose = (a: number, b: number) => {
  return Math.abs(a - b) < EPSILON
}

/**
 * Transforms an augmented matrix [A|b] into Row Echelon Form (REF) in-place.
 *
 * Uses Gaussian elimination with partial pivoting for numerical stability.
 * If a column is encountered where no suitable pivot exists (all values < 1e-9),
 * the transformation is aborted.
 *
 * @param matrix - The flat array representing the augmented matrix.
 * @param numcols - The number of columns (n + 1).
 * @returns True if the matrix was successfully reduced to REF;
 *          False if the matrix is singular or non-invertible.
 */
export const toREF = (matrix: FloatArray, stride: number): boolean => {
  const numCols = stride
  const numRows = numCols - 1
  if (matrix.length !== numRows * numCols) {
    throw new Error(`Invalid augmented matrix size for ${numRows} dimensional set of equations`)
  }

  for (let pivotIndex = 0; pivotIndex < numRows; pivotIndex++) {
    let maxPivotRow = pivotIndex
    let maxPivotValue = matrix[pivotIndex * numCols + pivotIndex] // move diagonally across the matrix
    for (let row = pivotIndex + 1; row < numRows; row++) {
      const nextPivot = Math.abs(matrix[row * numCols + pivotIndex])
      if (Math.abs(nextPivot) > Math.abs(maxPivotValue)) {
        maxPivotValue = nextPivot
        maxPivotRow = row
      }
    }

    if (Math.abs(maxPivotValue) < EPSILON) {
      return false
    }

    if (maxPivotRow !== pivotIndex) {
      swapPositions(matrix, numCols, pivotIndex, maxPivotRow)
    }

    for (let eliminationRow = pivotIndex + 1; eliminationRow < numRows; eliminationRow++) {
      const factor = matrix[eliminationRow * numCols + pivotIndex] / maxPivotValue
      matrix[eliminationRow * numCols + pivotIndex] = 0
      for (let eliminationCol = pivotIndex + 1; eliminationCol < numCols; eliminationCol++) {
        const subtractValueIndex = pivotIndex * numCols + eliminationCol
        const eliminationValueIndex = eliminationRow * numCols + eliminationCol
        matrix[eliminationValueIndex] -= matrix[subtractValueIndex] * factor
      }
    }
  }

  return true
}
