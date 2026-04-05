import assert from "node:assert"
import { before, describe, it } from "node:test"
import * as SHeap from "./strided-heap.ts"

describe("data-structures/strided-heap", () => {
  describe("1 dimensional heap should work the same as normal heap", () => {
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

  describe.skip("3 dimensional items", () => {
    const stride = 3
    const strideIndex = 1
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
})
