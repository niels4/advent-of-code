import assert from "node:assert"
import { before, describe, it } from "node:test"
import * as Heap from "./heap.ts"

describe("heap", () => {
  describe("min heap", () => {
    describe("basic ordering", () => {
      const data: number[] = []
      before(() => {
        Heap.push(data, 5)
        Heap.push(data, 3)
        Heap.push(data, 72)
        Heap.push(data, 9)
      })

      it("should have the right size", () => {
        assert.strictEqual(data.length, 4)
      })

      it("should peek the lowest value", () => {
        assert.strictEqual(Heap.peek(data), 3)
      })

      it("should pop the lowest value, peek should return the next lowest value", () => {
        assert.strictEqual(Heap.pop(data), 3)
        assert.strictEqual(Heap.peek(data), 5)
      })

      it("should pop the rest of the values", () => {
        assert.strictEqual(Heap.pop(data), 5)
        assert.strictEqual(Heap.pop(data), 9)
        assert.strictEqual(Heap.pop(data), 72)
      })

      it("should be empty after popping all values", () => {
        assert.strictEqual(Heap.peek(data), undefined)
        assert.strictEqual(data.length, 0)
        assert.strictEqual(Heap.pop(data), undefined)
        assert.strictEqual(Heap.pop(data), undefined)
        assert.strictEqual(Heap.peek(data), undefined)
      })
    })

    describe("with duplicates", () => {
      const data: number[] = []
      before(() => {
        Heap.push(data, 5)
        Heap.push(data, 3)
        Heap.push(data, 5)
        Heap.push(data, 9)
        Heap.push(data, 72)
        Heap.push(data, 9)
      })

      it("should pop the values in the correct order", () => {
        assert.strictEqual(Heap.pop(data), 3)
        assert.strictEqual(Heap.pop(data), 5)
        assert.strictEqual(Heap.pop(data), 5)
        assert.strictEqual(Heap.pop(data), 9)
        assert.strictEqual(Heap.pop(data), 9)
        assert.strictEqual(Heap.pop(data), 72)
      })
    })

    describe("with negatives", () => {
      const data: number[] = []
      before(() => {
        Heap.push(data, 5)
        Heap.push(data, 3)
        Heap.push(data, 5)
        Heap.push(data, -9)
        Heap.push(data, -72)
        Heap.push(data, 9)
      })

      it("should pop the values in the correct order", () => {
        assert.strictEqual(Heap.pop(data), -72)
        assert.strictEqual(Heap.pop(data), -9)
        assert.strictEqual(Heap.pop(data), 3)
        assert.strictEqual(Heap.pop(data), 5)
        assert.strictEqual(Heap.pop(data), 5)
        assert.strictEqual(Heap.pop(data), 9)
      })
    })

    describe("heapify", () => {
      const data = [5, 3, 5, -9, 72, 3, 9]
      before(() => {
        Heap.heapify(data)
      })

      it("should pop the values in the correct order", () => {
        assert.strictEqual(Heap.pop(data), -9)
        assert.strictEqual(Heap.pop(data), 3)
        assert.strictEqual(Heap.pop(data), 3)
        assert.strictEqual(Heap.pop(data), 5)
        assert.strictEqual(Heap.pop(data), 5)
        assert.strictEqual(Heap.pop(data), 9)
        assert.strictEqual(Heap.pop(data), 72)
      })
    })

    describe.skip("should pass this test case", () => {
      const data = [3, 2, 3, 3, 3, 1, 3, 2, 3, 1, 3, 2, 3]

      before(() => {
        Heap.heapify(data)
      })

      it("should pop the values in the correct order", () => {
        assert.strictEqual(Heap.pop(data, true), 1)
        assert.strictEqual(Heap.pop(data, true), 1)
        assert.strictEqual(Heap.pop(data, true), 2)
        assert.strictEqual(Heap.pop(data, true), 2)
        assert.strictEqual(Heap.pop(data, true), 2)
        assert.strictEqual(Heap.pop(data, true), 1)
        assert.strictEqual(Heap.pop(data, true), 1)
        assert.strictEqual(Heap.pop(data, true), 1)
      })
    })
  })

  describe("max heap", () => {
    const data = [5, 3, 5, -9, 72, 3, 9]
    before(() => {
      Heap.heapify(data, true)
      Heap.push(data, 4, true)
    })

    it("should pop the values in the correct order", () => {
      assert.strictEqual(Heap.pop(data, true), 72)
      assert.strictEqual(Heap.pop(data, true), 9)
      assert.strictEqual(Heap.pop(data, true), 5)
      assert.strictEqual(Heap.pop(data, true), 5)
      assert.strictEqual(Heap.pop(data, true), 4)
      assert.strictEqual(Heap.pop(data, true), 3)
      assert.strictEqual(Heap.pop(data, true), 3)
      assert.strictEqual(Heap.pop(data, true), -9)
    })

    describe("should pass this test case", () => {
      const data = [1, 2, 1, 1, 1, 3, 1, 2, 1, 3, 1, 2, 1]

      before(() => {
        Heap.heapify(data, true)
      })

      it("should pop the values in the correct order", () => {
        assert.strictEqual(Heap.pop(data, true), 3)
        assert.strictEqual(Heap.pop(data, true), 3)
        assert.strictEqual(Heap.pop(data, true), 2)
        assert.strictEqual(Heap.pop(data, true), 2)
        assert.strictEqual(Heap.pop(data, true), 2)
        assert.strictEqual(Heap.pop(data, true), 1)
        assert.strictEqual(Heap.pop(data, true), 1)
        assert.strictEqual(Heap.pop(data, true), 1)
      })
    })
  })
})
