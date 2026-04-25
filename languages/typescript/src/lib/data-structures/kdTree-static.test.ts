import assert from "node:assert"
import { before, describe, it } from "node:test"
import { findNearest, treeify } from "./kdTree-static.ts"
import { itemAtPosition } from "./strided-array.ts"

describe("data-structures/kdTree-static", () => {
  describe("treeify", () => {
    describe("1 dimensional arrays", () => {
      const stride = 1
      let data: number[]

      before(() => {
        data = [1, 33, 9, 2, 4, 900, 17]
        treeify(data, stride)
      })

      it("move the median value to the middle index", () => {
        assert.strictEqual(data[3], 9)
      })

      it("should structure the array like a binary search tree", () => {
        const expected = [1, 2, 4, 9, 17, 33, 900]
        assert.deepStrictEqual(data, expected)
      })

      describe("containing duplicates", () => {
        const stride = 1
        let data: number[]

        before(() => {
          data = [4, 3, 4, 7, 6]
          treeify(data, stride)
        })

        it("should move equal values to the left side of the median", () => {
          const expected = [3, 4, 4, 6, 7]
          assert.deepStrictEqual(data, expected)
        })
      })
    })

    describe("2d arrays", () => {
      const stride = 2
      let data: number[]

      const p_1 = [-3, -4]
      const p0 = [0, 0]
      const p1 = [3, 4]
      const p2 = [5, 12]
      const p3 = [6, 8]
      const p4 = [8, 6]
      const p5 = [9, 12]

      before(() => {
        data = [...p_1, ...p0, ...p1, ...p2, ...p3, ...p4, ...p5]
        treeify(data, stride)
      })

      it("should use x axis for first median value", () => {
        assert.deepStrictEqual(itemAtPosition(data, stride, 3), p2)
      })

      it("should use the y axis to find the 2 medians on the next depth", () => {
        assert.deepStrictEqual(itemAtPosition(data, stride, 1), p0)
        assert.deepStrictEqual(itemAtPosition(data, stride, 5), p3)
      })

      it("should sort the next depth based on the previous median value", () => {
        assert.deepStrictEqual(itemAtPosition(data, stride, 0), p_1)
        assert.deepStrictEqual(itemAtPosition(data, stride, 2), p1)
        assert.deepStrictEqual(itemAtPosition(data, stride, 4), p4)
        assert.deepStrictEqual(itemAtPosition(data, stride, 6), p5)
      })
    })

    describe("3d arrays", () => {
      const stride = 3
      let data: number[]

      const p_1 = [-3, -4, 12]
      const p0 = [0, 0, 0]
      const p1 = [-1, 2, 2]
      const p2 = [2, 3, 6]
      const p3 = [4, 4, 7]
      const p4 = [3, -4, 12]
      const p5 = [8, 9, 12]

      before(() => {
        data = [...p_1, ...p0, ...p1, ...p2, ...p3, ...p4, ...p5]
        treeify(data, stride)
      })

      it("should use x axis for first median value", () => {
        assert.deepStrictEqual(itemAtPosition(data, stride, 3), p2)
      })

      it("should use the y axis to find the 2 medians on the next depth", () => {
        assert.deepStrictEqual(itemAtPosition(data, stride, 1), p0)
        assert.deepStrictEqual(itemAtPosition(data, stride, 5), p3)
      })

      it("should sort the next depth based on the previous median value", () => {
        assert.deepStrictEqual(itemAtPosition(data, stride, 0), p_1)
        assert.deepStrictEqual(itemAtPosition(data, stride, 2), p1)
        assert.deepStrictEqual(itemAtPosition(data, stride, 4), p4)
        assert.deepStrictEqual(itemAtPosition(data, stride, 6), p5)
      })
    })
  })

  describe("findNearest", () => {
    describe("1 dimensional arrays", () => {
      const stride = 1
      let data: number[]

      before(() => {
        data = [1, 33, 9, 2, 4, 900, 17]
        treeify(data, stride)
      })

      ;(
        [
          ["find the nearest value", 2.1, 2],
          ["find the nearest value", 2.999, 2],
          ["find the nearest value", 3.8, 4],
          ["find the lower value when equally between 2 values", 3, 2],
        ] as [string, number, number][]
      ).forEach(([test, query, expected]) => {
        it(`should ${test}: ${query} -> ${expected}`, () => {
          const { index, distSq } = findNearest(data, stride, [query])
          console.log(`${query} -> ${expected} : ${distSq}`)
          const actual = data[index]
          assert.strictEqual(actual, expected)
        })
      })

      describe("with filter", () => {
        describe("by distanceSquared", () => {
          it("should filter elements by distanceSquared", () => {
            const { index: i1 } = findNearest(data, stride, [2.1])
            assert.strictEqual(data[i1], 2)
            const { index: i2 } = findNearest(data, stride, [2.1], (d) => d > 30 ** 2)
            assert.strictEqual(data[i2], 33)

            const { index: i3 } = findNearest(data, stride, [2.1], (d) => d > 100 ** 2)
            assert.strictEqual(data[i3], 900)
          })
        })

        describe("by index", () => {
          it("should omit the specific elment from its search ", () => {
            const { index: i1 } = findNearest(data, stride, [2.1])
            assert.strictEqual(data[i1], 2, "finds the index of closest value to 2")
            const { index: i2 } = findNearest(data, stride, [2.1], (_, i) => i !== i1)
            assert.strictEqual(data[i2], 4, "finds the nearest value omitting the first result")

            const { index: i3 } = findNearest(data, stride, [3.8])
            assert.strictEqual(data[i3], 4, "finds the index of closest value to 4")
            const { index: i4 } = findNearest(data, stride, [3.8], (_, i) => i !== i3)
            assert.strictEqual(data[i4], 2, "finds the nearest value omitting the first result")
          })
        })
      })
    })
  })
})
