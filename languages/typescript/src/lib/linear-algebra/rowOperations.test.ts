import assert from "node:assert"
import { describe, it } from "node:test"
import { addRows, multRow, negateRow, subRows, swapRows } from "./rowOperations.ts"

// biome-ignore format: matrix
const matrix3x3 = [
  1, 2, 3,
  5, 5, 5,
  6, 7, 8
]

describe("liner-algebra/rowOperations", () => {
  describe("swapRows", () => {
    it("should swap the 2 rows", () => {
      const matrix = [...matrix3x3]
      // biome-ignore format: matrix
      const expected = [
        5, 5, 5,
        1, 2, 3,
        6, 7, 8
      ]
      swapRows(matrix, 3, 0, 1)
      assert.deepStrictEqual(matrix, expected)
    })
  })

  describe("addRows", () => {
    it("should add the addRow to the targetRow", () => {
      const matrix = [...matrix3x3]
      // biome-ignore format: matrix
      const expected = [
        11, 12, 13,
        5, 5, 5,
        6, 7, 8
      ]
      addRows(matrix, 3, 0, 1, 2)
      assert.deepStrictEqual(matrix, expected)
    })
  })

  describe("subRows", () => {
    it("should subtract the subRow from the targetRow", () => {
      const matrix = [...matrix3x3]
      // biome-ignore format: matrix
      const expected = [
        1, 2, 3,
        5, 5, 5,
        1, 2, 3
      ]
      subRows(matrix, 3, 2, 1, 1)
      assert.deepStrictEqual(matrix, expected)
    })
  })

  describe("multRow", () => {
    it("should multiply the targetRow by the multiplier", () => {
      const matrix = [...matrix3x3]
      // biome-ignore format: matrix
      const expected = [
        3, 6, 9,
        5, 5, 5,
        6, 7, 8
      ]
      multRow(matrix, 3, 0, 3)
      assert.deepStrictEqual(matrix, expected)
    })
  })

  describe("negateRow", () => {
    it("should negate the target row", () => {
      const matrix = [...matrix3x3]
      // biome-ignore format: matrix
      const expected = [
        -1, -2, -3,
        5, 5, 5,
        6, 7, 8
      ]
      negateRow(matrix, 3, 0)
      assert.deepStrictEqual(matrix, expected)
    })
  })
})
