import assert from "node:assert"
import { before, describe, it } from "node:test"
import { forEachIndex, shuffle } from "./strided-array.ts"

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
})
