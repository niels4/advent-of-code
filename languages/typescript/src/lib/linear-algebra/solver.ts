import type { NumericArray } from "../data-structures/types.ts"
import { subRows, swapRows } from "./rowOperations.ts"
import { isZero, type Matrix, type MatrixVars, type Solution } from "./util.ts"

/**
 * Perform row operations to modify in place an augmented matrix
 * returns 2 separate lists containing the indices of the free and pivot variables
 */
export const toRef = (matrix: Matrix): MatrixVars => {
  const { data, cols, augCols = 0 } = matrix
  const n = cols - augCols
  const pivots: number[] = []
  const free: number[] = []
  const numRows = Math.floor(data.length / cols)

  let pivotRow = 0
  for (let pivotIndex = 0; pivotIndex < numRows; pivotIndex++) {
    let maxPivot = data[pivotRow * cols + pivotIndex]
    let maxPivotRow = pivotRow
    for (let row = pivotRow + 1; row < numRows; row++) {
      const val = data[row * cols + pivotIndex]
      if (val > maxPivot) {
        maxPivot = val
        maxPivotRow = row
      }
    }

    if (isZero(maxPivot)) {
      if (pivotIndex < n) {
        free.push(pivotIndex)
      }
      continue
    }

    if (pivotIndex < n) {
      pivots.push(pivotIndex)
    }

    if (maxPivotRow !== pivotRow) {
      swapRows(data, cols, pivotRow, maxPivotRow)
    }

    for (let row = pivotRow + 1; row < numRows; row++) {
      const val = data[row * cols + pivotIndex]
      // @ts-expect-error: assume all numeric types are the same
      const factor: NumericValue = val / maxPivot
      subRows(data, cols, row, pivotRow, factor)
    }

    pivotRow++
  }

  for (let i = numRows; i < n; i++) {
    free.push(i)
  }

  return { pivots, free }
}

/**
 * Perform row operations to modify in place a matrix already in Row Echelon Form to reach full Reduce Row Echelon Form
 */
export const toRref = (matrix: Matrix, { pivots }: Pick<MatrixVars, "pivots">) => {
  if (pivots.length === 0) {
    return
  }
  const { data, cols } = matrix

  for (let pivotRow = 0; pivotRow < pivots.length; pivotRow++) {
    const pivotCol = pivots[pivotRow]
    const pivotVal = data[pivotRow * cols + pivotCol]

    // biome-ignore lint/suspicious/noDoubleEquals: we want to match number or bigint types here
    if (pivotVal != 1) {
      // @ts-expect-error: assume all numeric types are the same
      multRow(data, cols, pivotRow, 1 / pivotVal)
    }

    for (let row = pivotRow - 1; row >= 0; row--) {
      const val = data[row * cols + pivotCol]
      subRows(data, cols, row, pivotRow, val)
    }
  }
}

/**
 * Find the nullspace of an augmented matrix already in Reduce Row Echelon Form
 */
export const findNullspaceRref = (matrix: Matrix, vars: MatrixVars): NumericArray[] => {
  const { data, cols, augCols = 0 } = matrix
  const n = cols - augCols
  const { pivots, free } = vars
  if (free.length === 0) {
    return []
  }

  const nullspace: NumericArray[] = []

  free.forEach((freeCol) => {
    const nullcase = new Array<number>(n).fill(0)
    nullcase[freeCol] = 1
    pivots.forEach((pivotCol, pivotIndex) => {
      nullcase[pivotCol] = -data[pivotIndex * cols + freeCol]
    })
    nullspace.push(nullcase)
  })
  return nullspace
}

/**
 * Find a particular solution to an augmented matrix already in Reduce Row Echelon Form
 */
export const findParticularRref = (matrix: Matrix, { pivots }: Pick<MatrixVars, "pivots">): NumericArray => {
  const { data, cols, augCols = 0 } = matrix
  const n = cols - augCols
  const particular: NumericArray = new Array(n).fill(0)
  pivots.forEach((pivotIndex, pivotRow) => {
    particular[pivotIndex] = data[pivotRow * cols + cols - 1]
  })
  return particular
}

/**
 * Solve a matrix already in Reduced Row Echelon Form
 */
export const solveRref = (matrix: Matrix, vars: MatrixVars): Solution => {
  const { data, cols, augCols } = matrix
  if (augCols !== 1) {
    throw new Error("Right hand side must be a single column when finding a particualr solution")
  }
  const n = cols - 1
  const numRows = Math.floor(data.length / cols)

  // check to see if a solution exists
  outer: for (let row = numRows - 1; row >= 0; row--) {
    for (let col = 0; col < n; col++) {
      if (!isZero(data[row * cols + col])) {
        break outer
      }
    }
    if (!isZero(data[row * cols + cols - 1])) {
      // we had a row of all 0s with a non 0 RHS. No solution to this set of linear equations
      return undefined
    }
  }

  // 1 or many soutions exist

  return {
    particular: findParticularRref(matrix, vars),
    nullspace: findNullspaceRref(matrix, vars),
  }
}
