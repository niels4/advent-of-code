import type { NumericArray, NumericValue } from "../data-structures/types.ts"

export const swapCols = <T extends NumericArray>(
  matrix: T,
  numCols: number,
  targetCol: number,
  swapCol: number,
): void => {
  const numRows = Math.floor(matrix.length / numCols)
  let temp: NumericValue
  for (let i = 0; i < numRows; i++) {
    const rowOffset = i * numCols
    temp = matrix[rowOffset + targetCol]
    matrix[rowOffset + targetCol] = matrix[rowOffset + swapCol]
    matrix[rowOffset + swapCol] = temp
  }
}

export const addCols = <T extends NumericArray>(
  matrix: T,
  numCols: number,
  targetCol: number,
  addCol: number,
  multiplier: T[number],
): void => {
  const numRows = Math.floor(matrix.length / numCols)
  for (let i = 0; i < numRows; i++) {
    const rowOffset = i * numCols
    // @ts-expect-error - All matrix types will either be bigint or number, no heterogeneous matrices
    matrix[rowOffset + targetCol] += matrix[rowOffset + addCol] * multiplier
  }
}

export const subCols = <T extends NumericArray>(
  matrix: T,
  numCols: number,
  targetCol: number,
  subCol: number,
  multiplier: T[number],
): void => addCols(matrix, numCols, targetCol, subCol, -multiplier)

export const multCol = <T extends NumericArray>(
  matrix: T,
  numCols: number,
  targetCol: number,
  multiplier: T[number],
): void => {
  const numRows = Math.floor(matrix.length / numCols)
  for (let i = 0; i < numRows; i++) {
    const rowOffset = i * numCols
    // @ts-expect-error - All matrix types will either be bigint or number, no heterogeneous matrices
    matrix[rowOffset + targetCol] *= multiplier
  }
}

export const negateCol = <T extends NumericArray>(matrix: T, numCols: number, targetCol: number): void => {
  const numRows = Math.floor(matrix.length / numCols)
  for (let currentRow = 0; currentRow < numRows; currentRow++) {
    const index = currentRow * numCols + targetCol
    matrix[index] = -matrix[index]
  }
}
