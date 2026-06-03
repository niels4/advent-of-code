import type { IntegerMatrix } from "./util.ts"

export const matrixMultInteger = (A: IntegerMatrix, B: IntegerMatrix): IntegerMatrix => {
  const effectiveColsA = A.cols - (A.augCols ?? 0)
  const rowsA = Math.floor(A.data.length / A.cols)

  const effectiveColsB = B.cols - (B.augCols ?? 0)
  const rowsB = Math.floor(B.data.length / B.cols)

  if (effectiveColsA !== rowsB) {
    throw new Error(
      `Dimension mismatch: Cannot multiply ${rowsA}x${effectiveColsA} matrix with ${rowsB}x${effectiveColsB} matrix.`,
    )
  }

  const resultCols = B.cols
  const resultData = new Array<bigint>(rowsA * resultCols).fill(0n)

  for (let i = 0; i < rowsA; i++) {
    for (let j = 0; j < resultCols; j++) {
      let sum = 0n
      for (let k = 0; k < effectiveColsA; k++) {
        const valA = A.data[i * A.cols + k]
        const valB = B.data[k * B.cols + j]
        sum += valA * valB
      }
      resultData[i * resultCols + j] = sum
    }
  }

  return {
    data: resultData,
    cols: resultCols,
    augCols: B.augCols,
  }
}
