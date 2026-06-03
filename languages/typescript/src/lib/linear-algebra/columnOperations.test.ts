import assert from "node:assert"
import { describe, it } from "node:test"
import { addCols, multCol, negateCol, subCols, swapCols } from "./columnOperations.ts"

// biome-ignore format: matrix
const matrix3x3 = [
  1, 2, 3,
  5, 5, 5,
  6, 7, 8
]

describe("liner-algebra/columnOperations", () => {
  describe("swapCols", () => {
    it("should swap the 2 columns", () => {
      const matrix = [...matrix3x3]
      // biome-ignore format: matrix
      const expected = [
        2, 1, 3,
        5, 5, 5,
        7, 6, 8
      ]
      swapCols(matrix, 3, 0, 1)
      assert.deepStrictEqual(matrix, expected)
    })
  })

  describe("addCols", () => {
    it("should add the addCol to the targetcolumn", () => {
      const matrix = [...matrix3x3]
      // biome-ignore format: matrix
      const expected = [
        5, 2, 3,
        15, 5, 5,
        20, 7, 8
      ]
      addCols(matrix, 3, 0, 1, 2)
      assert.deepStrictEqual(matrix, expected)
    })
  })

  describe("subCols", () => {
    it("should subtract the subCol from the targetcolumn", () => {
      const matrix = [...matrix3x3]
      // biome-ignore format: matrix
      const expected = [
        1, 2, 1,
        5, 5, 0,
        6, 7, 1
      ]
      subCols(matrix, 3, 2, 1, 1)
      assert.deepStrictEqual(matrix, expected)
    })
  })

  describe("multCol", () => {
    it("should multiply the targetcolumn by the multiplier", () => {
      const matrix = [...matrix3x3]
      // biome-ignore format: matrix
      const expected = [
        3, 2, 3,
        15, 5, 5,
        18, 7, 8
      ]
      multCol(matrix, 3, 0, 3)
      assert.deepStrictEqual(matrix, expected)
    })
  })

  describe("negateCol", () => {
    it("should negate the target column", () => {
      const matrix = [...matrix3x3]
      // biome-ignore format: matrix
      const expected = [
        -1, 2, 3,
        -5, 5, 5,
        -6, 7, 8
      ]
      negateCol(matrix, 3, 0)
      assert.deepStrictEqual(matrix, expected)
    })
  })
})
