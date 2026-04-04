import assert from "node:assert"
import { before, describe, it } from "node:test"
import { treeify } from "./kdTree-static.ts"
import { itemAtIndex } from "./strided-array.ts"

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
        assert.deepStrictEqual(itemAtIndex(data, stride, 3), p2)
      })

      it("should use the y axis to find the 2 medians on the next depth", () => {
        assert.deepStrictEqual(itemAtIndex(data, stride, 1), p0)
        assert.deepStrictEqual(itemAtIndex(data, stride, 5), p3)
      })

      it("should sort the next depth based on the previous median value", () => {
        assert.deepStrictEqual(itemAtIndex(data, stride, 0), p_1)
        assert.deepStrictEqual(itemAtIndex(data, stride, 2), p1)
        assert.deepStrictEqual(itemAtIndex(data, stride, 4), p4)
        assert.deepStrictEqual(itemAtIndex(data, stride, 6), p5)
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
        assert.deepStrictEqual(itemAtIndex(data, stride, 3), p2)
      })

      it("should use the y axis to find the 2 medians on the next depth", () => {
        assert.deepStrictEqual(itemAtIndex(data, stride, 1), p0)
        assert.deepStrictEqual(itemAtIndex(data, stride, 5), p3)
      })

      it("should sort the next depth based on the previous median value", () => {
        assert.deepStrictEqual(itemAtIndex(data, stride, 0), p_1)
        assert.deepStrictEqual(itemAtIndex(data, stride, 2), p1)
        assert.deepStrictEqual(itemAtIndex(data, stride, 4), p4)
        assert.deepStrictEqual(itemAtIndex(data, stride, 6), p5)
      })
    })
  })
})
