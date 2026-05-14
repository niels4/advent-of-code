import assert from "node:assert"
import { before, describe, it } from "node:test"
import { allClose, solve, solveREF, toREF } from "./solver.ts"

// augmented matrices with right hand side vector in the right most column

// biome-ignore format: matrix format
const matrix2d = [
  2, 3, 8,
  5, -1, 3
]
// biome-ignore format: matrix format
const matrix2dREF = [
  5, -1, 3,
  0, 17 / 5, 34 / 5
]
// biome-ignore format: matrix format
const matrix2dNoSolution = [
  1, 1, 2,
  2, 2, 5
]
// biome-ignore format: matrix format
const matrix3d = [
  1, 1, 1, 6,
  0, 2, 5, -4,
  2, 5, -1, 27
]
// biome-ignore format: matrix format
const matrix3dREF = [
  2, 5, -1, 27,
  0, 2, 5, -4,
  0, 0, 21 / 4, -21 / 2
]
// biome-ignore format: matrix format
const matrix3dInfSolutions = [
  1, 2, 3, 1,
  4, 5, 6, 1,
  7, 8, 9, 1
]
// biome-ignore format: matrix format
const matrix4d = [
  1, 1, 1, 1, 10,
  1, -1, 2, 2, 12,
  2, 1, -1, 1, 5,
  -1, 2, 1, 2, 10
]
// biome-ignore format: matrix format
const matrix4dREF = [
  2, 1, -1, 1, 5,
  0, 2.5, 0.5, 2.5, 12.5,
  0, 0, 2.8, 3, 17,
  0, 0, 0, -1.5, -3.5
]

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
          assert.deepStrictEqual(matrix, matrix2dREF)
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
          assert.deepStrictEqual(matrix, matrix3dREF)
        })
      })

      it("Inifite solutions", () => {
        let matrix: number[]
        let result: boolean
        before(() => {
          matrix = [...matrix3dInfSolutions]
          result = toREF(matrix, stride)
        })

        it("should return false", () => {
          assert.strictEqual(result, false)
        })
      })
    })

    describe("4d equations", () => {
      const stride = 5 // 4d equation stride = 4 dimensions + right hand side value
      it("unique solution", () => {
        let matrix: number[]
        let result: boolean
        before(() => {
          matrix = [...matrix4d]
          result = toREF(matrix, stride)
        })

        it("should return true", () => {
          assert.strictEqual(result, true)
        })

        it("should mutate the matrix to be in REF", () => {
          assert.deepStrictEqual(matrix, matrix4dREF)
        })
      })
    })
  })

  describe("solveREF", () => {
    it("should throw an error if matrix is wrong size", () => {
      const matrix = [1, 2, 3]
      assert.throws(() => {
        solveREF(matrix, 3)
      })
    })

    it("should return undefined when no unique solution", () => {
      const matrix = [...matrix2dNoSolution]
      const result = solve(matrix, 3)
      assert.strictEqual(result, undefined)
    })

    describe("2d equation", () => {
      const stride = 3
      it("should return the solution vector to a matrix already in row echelon form (REF)", () => {
        const expected = [1, 2]
        const result = solveREF(matrix2dREF, stride)
        assert.deepStrictEqual(result, expected)
      })
    })

    describe("3d equation", () => {
      const stride = 4
      it("should return the solution vector to a matrix already in row echelon form (REF)", () => {
        const expected = [5, 3, -2]
        const result = solveREF(matrix3dREF, stride)
        assert.deepStrictEqual(result, expected)
      })
    })

    describe("4d equation", () => {
      const stride = 5
      it("should return the solution vector to a matrix already in row echelon form (REF)", () => {
        const expected = [15 / 7, 41 / 21, 25 / 7, 7 / 3]
        const result = solveREF(matrix4dREF, stride)
        assert(allClose(result, expected))
      })
    })
  })

  describe("solve", () => {
    it("should throw an error if matrix is wrong size", () => {
      const matrix = [1, 2, 3]
      assert.throws(() => {
        solve(matrix, 3)
      })
    })

    describe("2d equation", () => {
      const stride = 3
      it("should return the solution vector to a matrix already in row echelon form (REF)", () => {
        const expected = [1, 2]
        const result = solve(matrix2d, stride)
        assert.deepStrictEqual(result, expected)
      })
    })

    describe("3d equation", () => {
      const stride = 4
      it("should return the solution vector to a matrix already in row echelon form (REF)", () => {
        const expected = [5, 3, -2]
        const result = solve(matrix3d, stride)
        assert.deepStrictEqual(result, expected)
      })
    })

    describe("4d equation", () => {
      const stride = 5
      it("should return the solution vector to a matrix already in row echelon form (REF)", () => {
        const expected = [15 / 7, 41 / 21, 25 / 7, 7 / 3]
        const result = solve(matrix4d, stride)
        assert(result)
        assert(allClose(result, expected))
      })
    })
  })
})
