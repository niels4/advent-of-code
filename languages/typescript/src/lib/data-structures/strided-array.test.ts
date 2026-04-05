import assert from "node:assert"
import { before, describe, it } from "node:test"
import { _sort2, forEachIndex, itemAtIndex, quickSelect, quickSort, shuffle, swap } from "./strided-array.ts"

describe("data-structures/strided-array", () => {
  describe("itemAtIndex", () => {
    it("should return the correct item in 1d", () => {
      const stride = 1
      const data = ["a", "b", "c", "d", "e"]
      assert.deepStrictEqual(itemAtIndex(data, stride, 0), ["a"])
      assert.deepStrictEqual(itemAtIndex(data, stride, 3), ["d"])
    })

    it("should return the correct item in 2d", () => {
      const stride = 2
      const data = ["a", 1, "b", 2, "c", 3, "d", 4, "c", 5]
      assert.deepStrictEqual(itemAtIndex(data, stride, 0), ["a", 1])
      assert.deepStrictEqual(itemAtIndex(data, stride, 3), ["d", 4])
    })

    it("should return the correct item in 3d", () => {
      const stride = 3
      const data = ["a", 1, "a1", "b", 2, "b2", "c", 3, "c3", "d", 4, "d4", "c", 5, "c5"]
      assert.deepStrictEqual(itemAtIndex(data, stride, 0), ["a", 1, "a1"])
      assert.deepStrictEqual(itemAtIndex(data, stride, 3), ["d", 4, "d4"])
    })
  })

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
      'v', 28, 'b', 56, 'u', 31, 'd', 18, 'c', 34,
      'z', 54, 'y', 67, 't', 87, 'o', 22, 'q', 86,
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
      'u', 31, 'v', 28, 'w', 57, 'x', 3,  'y', 67,
      'z', 54
    ]

    // biome-ignore format: dont format
    const expectedByStrideIndex1 = [
      'x', 3,  'p', 14, 'd', 18, 'o', 22, 'i', 27,
      'v', 28, 'l', 30, 'u', 31, 'k', 32, 'c', 34,
      'j', 38, 'e', 40, 'a', 51, 'z', 54, 's', 55,
      'b', 56, 'w', 57, 'm', 65, 'f', 66, 'y', 67,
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

  describe("_sort2", () => {
    it("should sort 2 numbers", () => {
      const data1 = [1, 2]
      _sort2(data1, 1, 0, (l, r) => l < r, 0)
      assert.deepStrictEqual(data1, [1, 2])
      const data2 = [2, 1]
      _sort2(data2, 1, 0, (l, r) => l < r, 0)
      assert.deepStrictEqual(data2, [1, 2])
    })
  })

  describe("_sort3", () => {
    it("should sort 2 numbers", () => {
      const data1 = [1, 2, 3]
      _sort2(data1, 1, 0, (l, r) => l < r, 0)
      assert.deepStrictEqual(data1, [1, 2, 3])
      const data2 = [2, 1, 3]
      _sort2(data2, 1, 0, (l, r) => l < r, 0)
      assert.deepStrictEqual(data2, [1, 2, 3])
      const data3 = [3, 2, 1]
      _sort2(data3, 1, 0, (l, r) => l < r, 0)
      assert.deepStrictEqual(data2, [1, 2, 3])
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
})
