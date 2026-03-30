import assert from "node:assert"
import { before, describe, it } from "node:test"
import { findMedianIndex, forEachIndex, quickSelect, quickSort, shuffle, swap } from "./strided-array.ts"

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
    // biome-ignore format: dont format
    const data = [
      'p', 14, 'h', 76, 'e', 40, 'g', 90, 'w', 57,
      'v', 27, 'b', 56, 'u', 30, 'd', 18, 'c', 34,
      'z', 54, 'y', 66, 't', 87, 'o', 22, 'q', 86,
      'm', 65, 's', 55, 'i', 27, 'l', 30, 'r', 78,
      'f', 66, 'k', 32, 'a', 51, 'j', 38, 'x', 3,
      'n', 69
    ]

    // biome-ignore format: dont format
    const expectedByStrideIndex0 = [
      'a', 51, 'b', 56, 'c', 34, 'd', 18, 'e', 40,
      'f', 66, 'g', 90, 'h', 76, 'i', 27, 'j', 38,
      'k', 32, 'l', 30, 'm', 65, 'n', 69, 'o', 22,
      'p', 14, 'q', 86, 'r', 78, 's', 55, 't', 87,
      'u', 30, 'v', 27, 'w', 57, 'x', 3,  'y', 66,
      'z', 54
    ]

    // biome-ignore format: dont format
    const expectedByStrideIndex1 = [
      'x', 3,  'p', 14, 'd', 18, 'o', 22, 'i', 27,
      'v', 27, 'l', 30, 'u', 30, 'k', 32, 'c', 34,
      'j', 38, 'e', 40, 'a', 51, 'z', 54, 's', 55,
      'b', 56, 'w', 57, 'm', 65, 'f', 66, 'y', 66,
      'n', 69, 'h', 76, 'r', 78, 'q', 86, 't', 87,
      'g', 90
    ]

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

  describe("quickSelect", () => {
    // biome-ignore format: dont format
    const data = [
      'p', 14, 'h', 76, 'e', 40, 'g', 90, 'w', 57,
      'v', 27, 'b', 56, 'u', 30, 'd', 18, 'c', 34,
      'z', 54, 'y', 66, 't', 87, 'o', 22, 'q', 86,
      'm', 65, 's', 55, 'i', 27, 'l', 30, 'r', 78,
      'f', 66, 'k', 32, 'a', 51, 'j', 38, 'x', 3,
      'n', 69
    ]

    const compare = (l: number | string, r: number | string) => l < r

    it("should mutate the array so that the kth index is in the correct order for strideIndex 0", () => {
      const dataCopy = [...data]
      const k = 3
      quickSelect(dataCopy, 2, 0, compare, k)
      assert.strictEqual(dataCopy[k * 2], "d")
      assert.strictEqual(dataCopy[k * 2 + 1], 18)
    })

    it("should mutate the array so that the kth index is in the correct order for strideIndex 1", () => {
      const dataCopy = [...data]
      const k = 3
      quickSelect(dataCopy, 2, 1, compare, k)
      assert.strictEqual(dataCopy[k * 2], "o")
      assert.strictEqual(dataCopy[k * 2 + 1], 22)
    })
  })

  describe("findMedianIndex", () => {
    // biome-ignore format: dont format
    const data = [
      'p', 14, 'h', 76, 'e', 40, 'g', 90, 'w', 57,
      'v', 27, 'b', 56, 'u', 30, 'd', 18, 'c', 34,
      'z', 54, 'y', 66, 't', 87, 'o', 22, 'q', 86,
      'm', 65, 's', 55, 'i', 27, 'l', 30, 'r', 78,
      'f', 66, 'k', 32, 'a', 51, 'j', 38, 'x', 3,
      'n', 69
    ]

    const compare = (l: number | string, r: number | string) => l < r

    it("should find the median index for strideIndex 0", () => {
      const dataCopy = [...data]
      const k = findMedianIndex(dataCopy, 2, 0, compare)
      assert.strictEqual(dataCopy[k * 2], "n")
      assert.strictEqual(dataCopy[k * 2 + 1], 69)
    })

    it("should find the median index for strideIndex 1", () => {
      const dataCopy = [...data]
      const k = findMedianIndex(dataCopy, 2, 1, compare)
      assert.strictEqual(dataCopy[k * 2], "z")
      assert.strictEqual(dataCopy[k * 2 + 1], 54)
    })
  })
})
