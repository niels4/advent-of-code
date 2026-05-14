import assert from "node:assert"
import { before, describe, it } from "node:test"
import { toREF } from "./solver.ts"

// augmented matrices with right hand side vector in the right most column

const matrix2d = [2, 3, 8, 5, -1, 3]
const matrix2dNoSolution = [1, 1, 2, 2, 2, 5]

const matrix3d = [1, 1, 1, 6, 0, 2, 5, -4, 2, 5, -1, 27]

describe("linear-algebra/solver", () => {
  describe("toREF", () => {
    describe("when matrix is not the correct size", () => {
      it("should throw an error if matrix is too small", () => {
        const matrix = [1, 2, 3]
        assert.throws(() => {
          toREF(matrix, 3)
        })
      })

      it("should throw an error if matrix is too large", () => {
        const matrix = [...matrix2d, 1, 2, 3]
        assert.throws(() => {
          toREF(matrix, 3)
        })
      })
    })

    describe("2d equations", () => {
      const stride = 3 // 2d equation stride = 2 dimensions + right hand side value
      it("unique solution", () => {
        let matrix: number[]
        let result: boolean
        before(() => {
          matrix = [...matrix2d]
          result = toREF(matrix, stride)
        })

        it("should return true", () => {
          assert.strictEqual(result, true)
        })

        it("should mutate the matrix to be in REF", () => {
          const expected = [5, -1, 3, 0, 17 / 5, 34 / 5]
          assert.deepStrictEqual(matrix, expected)
        })
      })

      it("no solution", () => {
        let matrix: number[]
        let result: boolean
        before(() => {
          matrix = [...matrix2dNoSolution]
          result = toREF(matrix, stride)
        })

        it("should return false", () => {
          assert.strictEqual(result, false)
        })
      })
    })

    describe("3d equations", () => {
      const stride = 4 // 3d equation stride = 3 dimensions + right hand side value
      it("unique solution", () => {
        let matrix: number[]
        let result: boolean
        before(() => {
          matrix = [...matrix3d]
          result = toREF(matrix, stride)
        })

        it("should return true", () => {
          assert.strictEqual(result, true)
        })

        it("should mutate the matrix to be in REF", () => {
          const expected = [2, 5, -1, 27, 0, 2, 5, -4, 0, 0, 21 / 4, -21 / 2]
          assert.deepStrictEqual(matrix, expected)
        })
      })
    })
  })
})
