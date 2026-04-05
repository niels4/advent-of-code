import assert from "node:assert"
import { beforeEach, describe, it } from "node:test"
import {
  findPartition,
  initDisjointSet,
  isPartitionRoot,
  isSamePartition,
  mergePartitions,
} from "./disjointSet.ts"

describe("data-structures/disjointSet", () => {
  describe("initDisjointSet", () => {
    it("should intialize the disjoint set array", () => {
      const dj = initDisjointSet(5)
      const expected = [0, 1, 1, 1, 2, 1, 3, 1, 4, 1]
      assert.deepStrictEqual(dj, expected)
    })
  })

  describe("merge and find", () => {
    const size = 10
    let dj: number[]

    beforeEach(() => {
      dj = initDisjointSet(size)
    })

    it("initialized items belong to their own partition", () => {
      for (let i = 0; i < size; i++) {
        const root = findPartition(dj, i)
        assert.strictEqual(root, i)
        assert.strictEqual(dj[root * 2 + 1], 1)
      }
    })

    it("should be able to find the roots of merged items", () => {
      assert(mergePartitions(dj, 1, 4))
      assert.strictEqual(findPartition(dj, 1), findPartition(dj, 4))
      assert(isSamePartition(dj, 1, 4))
      assert(!isSamePartition(dj, 1, 3))
    })

    it("should be able to identify root nodes - isPartitionRoot", () => {
      assert(mergePartitions(dj, 1, 4))
      assert(isPartitionRoot(dj, 4))
      assert(!isPartitionRoot(dj, 1))
      assert(isPartitionRoot(dj, 2))
    })

    it("should be able to merge 2 sets into 1", () => {
      assert(mergePartitions(dj, 1, 4))
      assert(mergePartitions(dj, 2, 7))
      assert(!isSamePartition(dj, 1, 7))
      assert(mergePartitions(dj, 4, 2))
      assert(isSamePartition(dj, 1, 7))
    })

    it("should be able to handle more complicated merges", () => {
      assert(mergePartitions(dj, 1, 4))
      assert(mergePartitions(dj, 2, 7))
      assert(mergePartitions(dj, 3, 7))
      assert(mergePartitions(dj, 2, 4))
      assert(isSamePartition(dj, 1, 7))
    })

    it("should return false when merging 2 items in the same partition", () => {
      assert(mergePartitions(dj, 1, 4))
      assert(!mergePartitions(dj, 1, 4))
    })
  })

  describe("findPartition", () => {
    const dj = initDisjointSet(5)

    it("should throw if index < 0", () => {
      assert.throws(() => findPartition(dj, -1))
    })

    it("should throw if index >= set size", () => {
      assert.throws(() => findPartition(dj, 5))
      assert.throws(() => findPartition(dj, 6))
    })
  })
})
