import { swapPositions } from "../data-structures/strided-array.ts"
import type { FloatArray } from "../data-structures/types.ts"

const EPSILON = 1e-9

export const isClose = (a: number, b: number) => Math.abs(a - b) < EPSILON

export const allClose = (A: FloatArray, B: FloatArray) => A.every((val, i) => isClose(val, B[i]))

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

/**
 * Solves a system of equations for a matrix already in Row Echelon Form.
 *
 * Performs back-substitution starting from the last row. This function
 * assumes the matrix is upper-triangular and that all diagonal elements
 * are non-zero.
 *
 * @param matrix - The flat array representing the augmented matrix in REF.
 * @param stride - The number of columns (n + 1).
 * @returns A new array containing the solution vector x.
 */
export const solveREF = <T extends FloatArray>(matrix: T, stride: number): number[] => {
  const numCols = stride
  const numRows = numCols - 1
  if (matrix.length !== numRows * numCols) {
    throw new Error(`Invalid augmented matrix size for ${numRows} dimensional set of equations`)
  }

  const result = new Array<number>(numRows)

  for (let resultIndex = numRows - 1; resultIndex >= 0; resultIndex--) {
    const coefficient = matrix[resultIndex * numCols + resultIndex]
    let rhs = matrix[resultIndex * numCols + numCols - 1]
    for (let i = resultIndex + 1; i < numRows; i++) {
      const nextCoefficient = matrix[resultIndex * numCols + i]
      rhs -= nextCoefficient * result[i]
    }
    result[resultIndex] = rhs / coefficient
  }

  return result
}

/**
 * High-level orchestrator that solves the system Ax = b.
 * Where A is an n x n matrix
 *
 * This is the primary entry point for callers. It mutates the matrix
 * in-place to Row Echelon Form and then performs back-substitution.
 *
 * @param matrix - The flat array representing the augmented matrix [A|b].
 * @param stride - The number of columns (n + 1).
 * @returns The solution vector x, or undefined if no unique solution exists.
 */
export const solve = <T extends FloatArray>(matrix: T, stride: number): number[] | undefined => {
  const refResult = toREF(matrix, stride)
  if (!refResult) {
    return undefined
  }
  return solveREF(matrix, stride)
}
