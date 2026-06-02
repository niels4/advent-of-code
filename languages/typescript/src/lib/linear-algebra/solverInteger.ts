import type { NumericArray, NumericValue } from "../data-structures/types.ts"
import { subRows, swapRows } from "./rowOperations.ts"

const EPSILON = 1e-9

export const isZero = (val: NumericValue): boolean => Math.abs(val as number) < EPSILON

export type IntegerMatrix = {
  data: bigint[]
  cols: number
  augCols?: number
}

export type MatrixVars = {
  pivots: number[]
  free: number[]
}

export type Solution =
  | undefined
  | {
      particular: NumericArray
      nullspace: NumericArray[]
    }

export const printMatrix = (matrix: IntegerMatrix) => {
  const { data, cols } = matrix

  const colWidths = new Array(cols).fill(1)
  const strings = new Array(data.length)
  data.forEach((val, i) => {
    const col = i % cols
    const str = String(val)
    colWidths[col] = Math.max(colWidths[col], str.length)
    strings[i] = str
  })

  strings.forEach((str, i) => {
    const col = i % cols
    if (col === 0) {
      process.stdout.write("\n")
    }
    const paddingSize = colWidths[col] - str.length + 1
    process.stdout.write(" ".repeat(paddingSize) + str)
  })
  process.stdout.write("\n")
}

/**
 * Transforms an augmented matrix into Upper Triangular form (Row Echelon Form)
 * using only integer operations.
 * * @param data - The flat array representing the augmented matrix
 * @param cols - The number of columns (including the RHS vector)
 */
export const toRefInteger = (matrix: IntegerMatrix): MatrixVars => {
  const { data, cols, augCols = 0 } = matrix
  const n = cols - augCols
  const numRows = Math.floor(data.length / cols)
  let currentRow = 0
  const pivots: number[] = []
  const free: number[] = []

  // Loop through each column to establish a pivot
  for (let currentColumn = 0; currentColumn < n; currentColumn++) {
    // 1. Find a row with a non-zero value in this column to act as our pivot
    let pivotRow = currentRow
    while (pivotRow < numRows && data[pivotRow * cols + currentColumn] === 0n) {
      pivotRow++
    }

    // If this column is all zeros, move to the next column
    if (pivotRow === numRows) {
      if (currentColumn < n) {
        free.push(currentColumn)
      }
      continue
    }
    if (currentColumn < n) {
      pivots.push(currentColumn)
    }

    // 2. Bring the pivot row to the current 'currentRow' position
    if (pivotRow !== currentRow) {
      swapRows(data, cols, currentRow, pivotRow)
    }

    // 3. Eliminate all values below the pivot in this column
    for (let targetRow = currentRow + 1; targetRow < numRows; targetRow++) {
      // Perform Euclidean steps until the target value is eliminated (reduced to zero)
      while (data[targetRow * cols + currentColumn] !== 0n) {
        const pivotValue = data[currentRow * cols + currentColumn]
        const targetValue = data[targetRow * cols + currentColumn]

        // integer division
        const multiplier = targetValue / pivotValue

        // remainder from integer division is now in target row
        subRows(data, cols, targetRow, currentRow, multiplier)

        // If target value wasn't perfectly eliminated, swap and continue the cycle
        if (data[targetRow * cols + currentColumn] !== 0n) {
          swapRows(data, cols, currentRow, targetRow)
        }
      }
    }

    // Move to the next row now that this one is finalized
    currentRow++
  }

  return { pivots, free }
}
