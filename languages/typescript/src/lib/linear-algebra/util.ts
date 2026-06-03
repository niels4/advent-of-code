import type { FloatArray, NumericValue } from "../data-structures/types"

export type IntegerMatrix = {
  data: bigint[]
  cols: number
  augCols?: number
}

export type Matrix = {
  data: FloatArray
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
      particular: FloatArray
      nullspace: FloatArray[]
    }

export type SolutionInteger =
  | undefined
  | {
      particular: bigint[]
      nullspace: bigint[][]
    }

export const EPSILON = 1e-9

export const isZero = (val: NumericValue): boolean => Math.abs(val as number) < EPSILON

export const isClose = (a: number, b: number) => Math.abs(a - b) < EPSILON

export const allClose = (A: FloatArray, B: FloatArray) => A.every((val, i) => isClose(val, B[i]))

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

export const IdentityInteger = (n: number): IntegerMatrix => {
  const data = new Array<bigint>(n * n).fill(0n)
  for (let i = 0; i < n; i++) {
    data[i * n + i] = 1n
  }
  return {
    data,
    cols: n,
  }
}
