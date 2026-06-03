import { negateCol, subCols, swapCols } from "./columnOperations.ts"
import { matrixMultInteger } from "./matrixOperations.ts"
import { negateRow, subRows, swapRows } from "./rowOperations.ts"
import { IdentityInteger, type IntegerMatrix, type MatrixVars, type SolutionInteger } from "./util.ts"

/**
 * Transforms an augmented matrix into Upper Triangular form (Row Echelon Form)
 * using only allowed integer row operations.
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

/**
 * Transforms an augmented matrix already in Upper Triangular form (Row Echelon Form)
 * into Row Herminte Normal Form using only allowed integer row operations.
 */
export const toRowHnf = (matrix: IntegerMatrix, { pivots }: Pick<MatrixVars, "pivots">) => {
  if (pivots.length === 0) {
    return
  }
  const { data, cols } = matrix

  for (let pivotRow = 0; pivotRow < pivots.length; pivotRow++) {
    const pivotCol = pivots[pivotRow]
    const rowOffset = pivotRow * cols
    let pivotVal = data[rowOffset + pivotCol]

    if (pivotVal < 0n) {
      pivotVal = -pivotVal
      negateRow(data, cols, pivotRow)
    }

    for (let aboveRow = pivotRow - 1; aboveRow >= 0; aboveRow--) {
      const aboveVal = data[aboveRow * cols + pivotCol]
      if (aboveVal >= 0n && aboveVal < pivotVal) {
        continue
      }
      let factor = aboveVal / pivotVal
      if (aboveVal < 0n) {
        factor -= 1n
      }
      subRows(data, cols, aboveRow, pivotRow, factor)
    }
  }
}

export const toColumnEchelonForm = (matrix: IntegerMatrix): IntegerMatrix => {
  const { data, cols, augCols = 0 } = matrix
  const n = cols - augCols
  const numRows = Math.floor(data.length / cols)
  const V = IdentityInteger(n)
  let currentCol = 0

  // Loop through each row to establish a pivot
  for (let currentRow = 0; currentRow < numRows; currentRow++) {
    // 1. Find a column with a non-zero value in this row to act as our pivot
    let pivotCol = currentCol
    while (pivotCol < n && data[currentRow * cols + pivotCol] === 0n) {
      pivotCol++
    }

    // If this row is all zeros, move to the next row
    if (pivotCol === n) {
      continue
    }

    // 2. Bring the pivot row to the current 'currentRow' position
    if (pivotCol !== currentCol) {
      swapCols(data, cols, currentCol, pivotCol)
      swapCols(V.data, cols, currentCol, pivotCol)
    }

    // 3. Eliminate all values right of the pivot in this row
    for (let targetCol = currentCol + 1; targetCol < n; targetCol++) {
      // Perform Euclidean steps until the target value is eliminated (reduced to zero)
      while (data[currentRow * cols + targetCol] !== 0n) {
        const pivotValue = data[currentRow * cols + currentCol]
        const targetValue = data[currentRow * cols + targetCol]

        // integer division
        const multiplier = targetValue / pivotValue

        // remainder from integer division is now in target row
        subCols(data, cols, targetCol, currentCol, multiplier)
        subCols(V.data, cols, targetCol, currentCol, multiplier)

        // If target value wasn't perfectly eliminated, swap and continue the cycle
        if (data[currentRow * cols + targetCol] !== 0n) {
          swapCols(data, cols, currentCol, targetCol)
        }
      }
    }

    currentCol++
  }

  return V
}

/**
 * Transforms a matrix already in lower Triangular form (Column Echelon Form)
 * into Column Herminte Normal Form using only allowed integer column operations.
 * @returns count of free variables (all 0 columns)
 */
export const toColumnHnf = (matrix: IntegerMatrix, V: IntegerMatrix): number => {
  const { data, cols, augCols = 0 } = matrix
  const numRows = Math.floor(data.length / cols)
  const n = cols - augCols

  let pivotCol: number
  for (pivotCol = 0; pivotCol < n; pivotCol++) {
    let pivotRow = pivotCol
    while (pivotRow < numRows && data[pivotRow * cols + pivotCol] === 0n) {
      pivotRow++
    }
    if (pivotRow === numRows) {
      // we've reached a column of all 0s
      break
    }

    const rowOffset = pivotRow * cols
    let pivotVal = data[rowOffset + pivotCol]

    if (pivotVal < 0n) {
      pivotVal = -pivotVal
      negateCol(data, cols, pivotCol)
      negateCol(V.data, cols, pivotCol)
    }

    for (let leftCol = pivotCol - 1; leftCol >= 0; leftCol--) {
      const leftVal = data[pivotRow * cols + leftCol]
      if (leftVal >= 0n && leftVal < pivotVal) {
        continue
      }
      let factor = leftVal / pivotVal
      if (leftVal < 0n && leftVal % pivotVal !== 0n) {
        factor -= 1n
      }
      subCols(data, cols, leftCol, pivotCol, factor)
      subCols(V.data, cols, leftCol, pivotCol, factor)
    }
  }

  return n - pivotCol
}

/**
 * Return the nullspace basis vectors from a matrix in column HNF
 */
export const getNullspaceFromV = (V: IntegerMatrix, freeCount: number): bigint[][] => {
  const { data, cols } = V
  const result: bigint[][] = []
  for (let freeCol = cols - freeCount; freeCol < cols; freeCol++) {
    const nextVector = new Array<bigint>(cols)
    for (let row = 0; row < cols; row++) {
      nextVector[row] = data[row * cols + freeCol]
    }

    result.push(nextVector)
  }

  return result
}

/**
 * Solves the intermediate system Hy = b where b is a detached matrix vector.
 * Returns the integer vector y, or undefined if the system has 0 solutions.
 */
export const solveIntermediateY = (matrix: IntegerMatrix, b: IntegerMatrix): IntegerMatrix | undefined => {
  const { data, cols, augCols = 0 } = matrix
  const { data: bdata } = b
  const n = cols - augCols
  const numRows = Math.floor(data.length / cols)

  const y = new Array<bigint>(n).fill(0n)
  let col = 0 // Pointer for the current variable

  for (let row = 0; row < numRows; row++) {
    // 1. Sum up the known parts of the equation for this row
    // Because of HNF, everything to the right of 'col' in this row is guaranteed to be 0n
    let sum = 0n
    for (let k = 0; k < col; k++) {
      sum += data[row * cols + k] * y[k]
    }

    // 2. Evaluate the row
    if (col < n && data[row * cols + col] !== 0n) {
      // Pivot Row: Solve for y[col]
      const pivot = data[row * cols + col]
      const remainder = bdata[row] - sum

      // Integer Feasibility Check
      if (remainder % pivot !== 0n) {
        console.log("failed Feasibility1")
        return undefined // 0 solutions: requires a fraction
      }

      y[col] = remainder / pivot
      col++ // Increment past the newly solved variable
    } else {
      // Constraint Row: Validates equations where no new variables are defined
      if (sum !== bdata[row]) {
        console.log("failed Feasibility2")
        return undefined // 0 solutions: algebraic contradiction
      }
    }
  }

  // 3. Handle free variables (Zero-columns pushed to the far right)
  while (col < n) {
    y[col] = 0n
    col++
  }

  return {
    data: y,
    cols: 1,
  }
}

export const solveInteger = (matrix: IntegerMatrix, b: IntegerMatrix): SolutionInteger => {
  const V = toColumnEchelonForm(matrix)
  const freeCount = toColumnHnf(matrix, V)

  const nullspace = getNullspaceFromV(V, freeCount)

  const particularY = solveIntermediateY(matrix, b)
  if (!particularY) {
    return undefined
  }
  const particularX = matrixMultInteger(V, particularY)

  return {
    particular: particularX.data,
    nullspace,
  }
}
