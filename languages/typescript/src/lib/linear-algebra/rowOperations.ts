import { swapPositions } from "../data-structures/strided-array.ts"
import type { NumericArray } from "../data-structures/types.ts"

export const swapRows = <T extends NumericArray>(
  matrix: T,
  numCols: number,
  targetRow: number,
  swapRow: number,
): void => swapPositions(matrix, numCols, targetRow, swapRow)

export const addRows = <T extends NumericArray>(
  matrix: T,
  numCols: number,
  targetRow: number,
  addRow: number,
  multiplier: T[number],
): void => {
  const targetOffset = targetRow * numCols
  const subOffset = addRow * numCols
  for (let col = 0; col < numCols; col++) {
    matrix[targetOffset + col] += (multiplier * (matrix[subOffset + col] as any)) as any
  }
}

export const subRows = <T extends NumericArray>(
  matrix: T,
  numCols: number,
  targetRow: number,
  subRow: number,
  multiplier: T[number],
): void => addRows(matrix, numCols, targetRow, subRow, -multiplier)

export const multRow = <T extends NumericArray>(
  matrix: T,
  numCols: number,
  targetRow: number,
  multiplier: T[number],
): void => {
  const targetOffset = targetRow * numCols
  for (let col = 0; col < numCols; col++) {
    ;(matrix[targetOffset + col] as any) *= multiplier
  }
}

export const negateRow = <T extends NumericArray>(matrix: T, numCols: number, targetRow: number): void => {
  const targetOffset = targetRow * numCols
  for (let col = 0; col < numCols; col++) {
    const index = targetOffset + col
    matrix[index] = -matrix[index]
  }
}
