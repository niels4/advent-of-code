import assert from "node:assert"
import { before, describe, it } from "node:test"
import { forEachIndex, quickSort, shuffle, swap } from "./strided-array.ts"

describe("data-structures/strided-array", () => {
  describe("forEachIndex", () => {
    const data = ["a", 1, "b", 2, "c", 3]
    const expectedValues = ["a", "b", "c"]

    it("should call the function once for each starting index of the strided elements", () => {
      const values: (string | number)[] = []
      const func = (i: number) => values.push(data[i])
      forEachIndex(data, 2, func)
      assert.deepStrictEqual(values, expectedValues)
    })
  })

  describe("swap", () => {
    const data = ["a", 1, "b", 2, "c", 3]
    const expected = ["c", 3, "b", 2, "a", 1]
    before(() => {
      swap(data, 2, 0, 2)
    })

    it("should keep the item values in sync while it swaps", () => {
      assert.deepStrictEqual(data, expected)
    })
  })

  describe("shuffle", () => {
    const data = ["a", 1, "b", 2, "c", 3]
    const expected = {
      a: 1,
      b: 2,
      c: 3,
    }
    before(() => {
      shuffle(data, 2)
    })

    it("should keep the item values in sync while it shuffles", () => {
      forEachIndex(data, 2, (i) => {
        const val1 = data[i]
        const val2 = data[i + 1]
        assert.strictEqual((expected as any)[val1], val2)
      })
    })
  })

  describe("quickSort", () => {
    const data = ["e", 32, "b", 44, "c", 17, "a", 99, "d", 4]
    const expectedByStrideIndex0 = ["a", 99, "b", 44, "c", 17, "d", 4]
    const expectedByStrideIndex1 = ["d", 4, "c", 17, "3", 32, "a", 99]
    const compare = (l: number | string, r: number | string) => l < r

    it("should sort the array by stride index 0", () => {
      const dataCopy = [...data]
      quickSort(dataCopy, 2, 0, compare)
      assert.deepStrictEqual(dataCopy, expectedByStrideIndex0)
    })

    it("should sort the array by stride index 1", () => {
      const dataCopy = [...data]
      quickSort(dataCopy, 2, 1, compare)
      assert.deepStrictEqual(dataCopy, expectedByStrideIndex1)
    })
  })
})
