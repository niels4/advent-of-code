import assert from "node:assert"
import { before, describe, it } from "node:test"
import * as SHeap from "./strided-heap.ts"

describe("data-structures/strided-heap", () => {
  describe.skip("1 dimensional heap should work the same as normal heap", () => {
    const stride = 1
    const strideIndex = 0
    describe("min heap", () => {
      describe("basic ordering", () => {
        const data: number[] = []
        before(() => {
          SHeap.push(data, stride, strideIndex, [5])
          SHeap.push(data, stride, strideIndex, [3])
          SHeap.push(data, stride, strideIndex, [72])
          SHeap.push(data, stride, strideIndex, [9])
          console.log("heap", data)
        })

        it("should have the right size", () => {
          assert.strictEqual(data.length, 4)
        })

        it("should peek the lowest value", () => {
          assert.deepStrictEqual(SHeap.peek(data, stride), [3])
        })

        it("should pop the lowest value, peek should return the next lowest value", () => {
          assert.deepStrictEqual(SHeap.pop(data, stride, strideIndex), [3])
          assert.deepStrictEqual(SHeap.peek(data, stride), [5])
        })

        it("should pop the rest of the values", () => {
          assert.deepStrictEqual(SHeap.pop(data, stride, strideIndex), [5])
          assert.deepStrictEqual(SHeap.pop(data, stride, strideIndex), [9])
          assert.deepStrictEqual(SHeap.pop(data, stride, strideIndex), [72])
        })

        it("should be empty after popping all values", () => {
          assert.deepStrictEqual(SHeap.pop(data, stride, strideIndex), undefined)
          assert.strictEqual(data.length, 0)
          assert.deepStrictEqual(SHeap.pop(data, stride, strideIndex), undefined)
          assert.deepStrictEqual(SHeap.pop(data, stride, strideIndex), undefined)
          assert.deepStrictEqual(SHeap.pop(data, stride, strideIndex), undefined)
        })
      })

      describe("with duplicates", () => {
        const data: number[] = []
        before(() => {
          SHeap.push(data, stride, strideIndex, [5])
          SHeap.push(data, stride, strideIndex, [3])
          SHeap.push(data, stride, strideIndex, [5])
          SHeap.push(data, stride, strideIndex, [9])
          SHeap.push(data, stride, strideIndex, [72])
          SHeap.push(data, stride, strideIndex, [9])
        })

        it("should pop the values in the correct order", () => {
          assert.deepStrictEqual(SHeap.pop(data, stride, strideIndex), [3])
          assert.deepStrictEqual(SHeap.pop(data, stride, strideIndex), [5])
          assert.deepStrictEqual(SHeap.pop(data, stride, strideIndex), [5])
          assert.deepStrictEqual(SHeap.pop(data, stride, strideIndex), [9])
          assert.deepStrictEqual(SHeap.pop(data, stride, strideIndex), [9])
          assert.deepStrictEqual(SHeap.pop(data, stride, strideIndex), [72])
        })
      })

      describe("with negatives", () => {
        const data: number[] = []
        before(() => {
          SHeap.push(data, stride, strideIndex, [5])
          SHeap.push(data, stride, strideIndex, [3])
          SHeap.push(data, stride, strideIndex, [5])
          SHeap.push(data, stride, strideIndex, [-9])
          SHeap.push(data, stride, strideIndex, [-72])
          SHeap.push(data, stride, strideIndex, [9])
        })

        it("should pop the values in the correct order", () => {
          assert.deepStrictEqual(SHeap.pop(data, stride, strideIndex), [-72])
          assert.deepStrictEqual(SHeap.pop(data, stride, strideIndex), [-9])
          assert.deepStrictEqual(SHeap.pop(data, stride, strideIndex), [3])
          assert.deepStrictEqual(SHeap.pop(data, stride, strideIndex), [5])
          assert.deepStrictEqual(SHeap.pop(data, stride, strideIndex), [5])
          assert.deepStrictEqual(SHeap.pop(data, stride, strideIndex), [9])
        })
      })

      describe("heapify", () => {
        const data = [5, 3, 5, -9, 72, 3, 9]
        before(() => {
          SHeap.heapify(data, stride, strideIndex)
        })

        it("should pop the values in the correct order", () => {
          assert.deepStrictEqual(SHeap.pop(data, stride, strideIndex), [-9])
          assert.deepStrictEqual(SHeap.pop(data, stride, strideIndex), [3])
          assert.deepStrictEqual(SHeap.pop(data, stride, strideIndex), [3])
          assert.deepStrictEqual(SHeap.pop(data, stride, strideIndex), [5])
          assert.deepStrictEqual(SHeap.pop(data, stride, strideIndex), [5])
          assert.deepStrictEqual(SHeap.pop(data, stride, strideIndex), [9])
          assert.deepStrictEqual(SHeap.pop(data, stride, strideIndex), [72])
        })
      })
    })

    describe("max heap", () => {
      const data = [5, 3, 5, -9, 72, 3, 9]
      before(() => {
        SHeap.heapify(data, stride, strideIndex, true)
        SHeap.push(data, stride, strideIndex, [4], true)
      })

      it("should pop the values in the correct order", () => {
        assert.deepStrictEqual(SHeap.pop(data, stride, strideIndex, true), [72])
        assert.deepStrictEqual(SHeap.pop(data, stride, strideIndex, true), [9])
        assert.deepStrictEqual(SHeap.pop(data, stride, strideIndex, true), [5])
        assert.deepStrictEqual(SHeap.pop(data, stride, strideIndex, true), [5])
        assert.deepStrictEqual(SHeap.pop(data, stride, strideIndex, true), [4])
        assert.deepStrictEqual(SHeap.pop(data, stride, strideIndex, true), [3])
        assert.deepStrictEqual(SHeap.pop(data, stride, strideIndex, true), [3])
        assert.deepStrictEqual(SHeap.pop(data, stride, strideIndex, true), [-9])
      })
    })
  })

  describe("3 dimensional items", () => {
    const stride = 3
    const strideIndex = 1
    describe("min heap", () => {
      describe("basic ordering", () => {
        const data: number[] = []
        before(() => {
          SHeap.push(data, stride, strideIndex, [1, 5, 23])
          SHeap.push(data, stride, strideIndex, [-4, 3, 67])
          SHeap.push(data, stride, strideIndex, [42, 72, 323])
          SHeap.push(data, stride, strideIndex, [-23, 9, 0])
          console.log("heap", data)
        })

        it("should have the right size", () => {
          assert.strictEqual(data.length, 4 * stride)
        })

        it("should peek the lowest value", () => {
          assert.deepStrictEqual(SHeap.peek(data, stride), [-4, 3, 67])
        })

        it("should pop the lowest value, peek should return the next lowest value", () => {
          assert.deepStrictEqual(SHeap.pop(data, stride, strideIndex), [-4, 3, 67])
          assert.deepStrictEqual(SHeap.peek(data, stride), [1, 5, 23])
        })

        it("should pop the rest of the values", () => {
          assert.deepStrictEqual(SHeap.pop(data, stride, strideIndex), [1, 5, 23])
          assert.deepStrictEqual(SHeap.pop(data, stride, strideIndex), [-23, 9, 0])
          assert.deepStrictEqual(SHeap.pop(data, stride, strideIndex), [42, 72, 323])
        })

        it("should be empty after popping all values", () => {
          assert.deepStrictEqual(SHeap.pop(data, stride, strideIndex), undefined)
          assert.strictEqual(data.length, 0)
          assert.deepStrictEqual(SHeap.pop(data, stride, strideIndex), undefined)
          assert.deepStrictEqual(SHeap.pop(data, stride, strideIndex), undefined)
          assert.deepStrictEqual(SHeap.pop(data, stride, strideIndex), undefined)
        })
      })

      describe("with duplicates", () => {
        const data: number[] = []
        before(() => {
          SHeap.push(data, stride, strideIndex, [99, 5, -42])
          SHeap.push(data, stride, strideIndex, [-4, 3, 67])
          SHeap.push(data, stride, strideIndex, [1, 5, 23])
          SHeap.push(data, stride, strideIndex, [233, 9, 14])
          SHeap.push(data, stride, strideIndex, [42, 72, 323])
          SHeap.push(data, stride, strideIndex, [-23, 9, 0])
        })

        it("should pop the values in the correct order", () => {
          assert.deepStrictEqual(SHeap.pop(data, stride, strideIndex), [-4, 3, 67])
          assert.deepStrictEqual(SHeap.pop(data, stride, strideIndex), [99, 5, -42])
          assert.deepStrictEqual(SHeap.pop(data, stride, strideIndex), [1, 5, 23])
          assert.deepStrictEqual(SHeap.pop(data, stride, strideIndex), [233, 9, 14])
          assert.deepStrictEqual(SHeap.pop(data, stride, strideIndex), [-23, 9, 0])
          assert.deepStrictEqual(SHeap.pop(data, stride, strideIndex), [42, 72, 323])
        })
      })

      describe("with negatives", () => {
        const data: number[] = []
        before(() => {
          SHeap.push(data, stride, strideIndex, [99, 5, -42])
          SHeap.push(data, stride, strideIndex, [-4, 3, 67])
          SHeap.push(data, stride, strideIndex, [1, 5, 23])
          SHeap.push(data, stride, strideIndex, [233, -9, 14])
          SHeap.push(data, stride, strideIndex, [42, -72, 323])
          SHeap.push(data, stride, strideIndex, [-23, 9, 0])
        })

        it("should pop the values in the correct order", () => {
          assert.deepStrictEqual(SHeap.pop(data, stride, strideIndex), [42, -72, 323])
          assert.deepStrictEqual(SHeap.pop(data, stride, strideIndex), [233, -9, 14])
          assert.deepStrictEqual(SHeap.pop(data, stride, strideIndex), [-4, 3, 67])
          assert.deepStrictEqual(SHeap.pop(data, stride, strideIndex), [99, 5, -42])
          assert.deepStrictEqual(SHeap.pop(data, stride, strideIndex), [1, 5, 23])
          assert.deepStrictEqual(SHeap.pop(data, stride, strideIndex), [-23, 9, 0])
        })
      })

      describe("heapify", () => {
        const data: number[] = []
        data.push(...[99, 5, -42])
        data.push(...[-4, 3, 67])
        data.push(...[1, 5, 23])
        data.push(...[233, -9, 14])
        data.push(...[42, 72, 323])
        data.push(...[16, 3, 64])
        data.push(...[-23, 9, 0])
        before(() => {
          SHeap.heapify(data, stride, strideIndex)
        })

        it("should pop the values in the correct order", () => {
          assert.deepStrictEqual(SHeap.pop(data, stride, strideIndex), [233, -9, 14])
          assert.deepStrictEqual(SHeap.pop(data, stride, strideIndex), [-4, 3, 67])
          assert.deepStrictEqual(SHeap.pop(data, stride, strideIndex), [16, 3, 64])
          assert.deepStrictEqual(SHeap.pop(data, stride, strideIndex), [99, 5, -42])
          assert.deepStrictEqual(SHeap.pop(data, stride, strideIndex), [1, 5, 23])
          assert.deepStrictEqual(SHeap.pop(data, stride, strideIndex), [-23, 9, 0])
          assert.deepStrictEqual(SHeap.pop(data, stride, strideIndex), [42, 72, 323])
        })
      })
    })

    describe("max heap", () => {
      const data: number[] = []
      data.push(...[99, 5, -42])
      data.push(...[-4, 3, 67])
      data.push(...[1, 5, 23])
      data.push(...[233, -9, 14])
      data.push(...[42, 72, 323])
      data.push(...[16, 3, 64])
      data.push(...[-23, 9, 0])
      before(() => {
        SHeap.heapify(data, stride, strideIndex, true)
        SHeap.push(data, stride, strideIndex, [2, 4, 12], true)
      })

      it("should pop the values in the correct order", () => {
        assert.deepStrictEqual(SHeap.pop(data, stride, strideIndex, true), [42, 72, 323])
        assert.deepStrictEqual(SHeap.pop(data, stride, strideIndex, true), [-23, 9, 0])
        assert.deepStrictEqual(SHeap.pop(data, stride, strideIndex, true), [1, 5, 23])
        assert.deepStrictEqual(SHeap.pop(data, stride, strideIndex, true), [99, 5, -42])
        assert.deepStrictEqual(SHeap.pop(data, stride, strideIndex, true), [2, 4, 12])
        assert.deepStrictEqual(SHeap.pop(data, stride, strideIndex, true), [16, 3, 64])
        assert.deepStrictEqual(SHeap.pop(data, stride, strideIndex, true), [-4, 3, 67])
        assert.deepStrictEqual(SHeap.pop(data, stride, strideIndex, true), [233, -9, 14])
      })
    })
  })
})
