import assert from "node:assert"
import { randomInt } from "node:crypto"
import { describe, it } from "node:test"
import { isDivisibleBy, isEven, isOdd, modulo } from "./math-util.ts"

describe("math-util", () => {
  describe("isDivisibleBy", () => {
    assert(isDivisibleBy(4, 2))
    assert(isDivisibleBy(100, 25))
    assert(!isDivisibleBy(100, 3))
    assert(!isDivisibleBy(2, 4))
  })

  describe("isEven", () => {
    assert(isEven(2))
    assert(isEven(0))
    assert(isEven(-2))
    assert(isEven(4))
    assert(!isEven(3))
    assert(!isEven(1))
    assert(!isEven(-11))
  })

  describe("isOdd", () => {
    assert(isOdd(1))
    assert(isOdd(99))
    assert(isOdd(3))
    assert(isOdd(-3))
    assert(!isOdd(0))
  })

  describe("modulo", () => {
    it("should return the mathematical modulo (% operator is remainder in javascript)", () => {
      assert.strictEqual(6 % 5, 1)
      assert.strictEqual(modulo(6, 5), 1)

      assert.strictEqual(-6 % 5, -1, "negative remainder")
      assert.strictEqual(modulo(-6, 5), 4, "negative modulo")
    })
  })

  describe("randomInt", () => {
    it("should return a random int within the range inclusively", () => {
      const result = randomInt(1, 2)
      assert(result >= 1 && result <= 2)
    })
  })
})
