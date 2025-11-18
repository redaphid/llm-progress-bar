import { describe, it } from "node:test"
import assert from "node:assert"
import { animate } from "./animate.js"

describe("animate", () => {
  it("should return original string at step 0", () => {
    assert.strictEqual(animate("12345", 0), "12345")
    assert.strictEqual(animate("678", 0), "678")
  })

  it("should rotate string by 1 step", () => {
    assert.strictEqual(animate("12345", 1), "23451")
    assert.strictEqual(animate("678", 1), "786")
  })

  it("should rotate string by 2 steps", () => {
    assert.strictEqual(animate("12345", 2), "34512")
    assert.strictEqual(animate("678", 2), "867")
  })

  it("should rotate string by 3 steps", () => {
    assert.strictEqual(animate("12345", 3), "45123")
    assert.strictEqual(animate("123", 3), "123") // Full rotation
  })

  it("should handle rotation equal to string length (full rotation)", () => {
    assert.strictEqual(animate("12345", 5), "12345")
    assert.strictEqual(animate("123", 3), "123")
  })

  it("should handle rotation greater than string length using modulo", () => {
    assert.strictEqual(animate("12345", 6), "23451") // 6 % 5 = 1
    assert.strictEqual(animate("12345", 7), "34512") // 7 % 5 = 2
    assert.strictEqual(animate("12345", 10), "12345") // 10 % 5 = 0
    assert.strictEqual(animate("ABC", 10), "BCA") // 10 % 3 = 1
    assert.strictEqual(animate("ABC", 100), "BCA") // 100 % 3 = 1
    assert.strictEqual(animate("ABC", 1000), "BCA") // 1000 % 3 = 1
  })

  it("should handle any step value with modulo wrapping", () => {
    const str = "ABCD"
    // Step 0, 4, 8, 12 should all return "ABCD"
    assert.strictEqual(animate(str, 0), "ABCD")
    assert.strictEqual(animate(str, 4), "ABCD")
    assert.strictEqual(animate(str, 8), "ABCD")
    assert.strictEqual(animate(str, 12), "ABCD")

    // Step 1, 5, 9, 13 should all return "BCDA"
    assert.strictEqual(animate(str, 1), "BCDA")
    assert.strictEqual(animate(str, 5), "BCDA")
    assert.strictEqual(animate(str, 9), "BCDA")
    assert.strictEqual(animate(str, 13), "BCDA")
  })

  it("should handle empty string", () => {
    assert.strictEqual(animate("", 0), "")
    assert.strictEqual(animate("", 5), "")
  })

  it("should handle single character", () => {
    assert.strictEqual(animate("1", 0), "1")
    assert.strictEqual(animate("5", 1), "5")
    assert.strictEqual(animate("9", 100), "9")
  })

  describe("permutations of '12345'", () => {
    const base = "12345"

    it("step 0", () => assert.strictEqual(animate(base, 0), "12345"))
    it("step 1", () => assert.strictEqual(animate(base, 1), "23451"))
    it("step 2", () => assert.strictEqual(animate(base, 2), "34512"))
    it("step 3", () => assert.strictEqual(animate(base, 3), "45123"))
    it("step 4", () => assert.strictEqual(animate(base, 4), "51234"))
    it("step 5", () => assert.strictEqual(animate(base, 5), "12345"))
    it("step 6", () => assert.strictEqual(animate(base, 6), "23451"))
  })

  describe("permutations of '1234567890'", () => {
    const base = "1234567890"

    it("step 0", () => assert.strictEqual(animate(base, 0), "1234567890"))
    it("step 1", () => assert.strictEqual(animate(base, 1), "2345678901"))
    it("step 2", () => assert.strictEqual(animate(base, 2), "3456789012"))
    it("step 3", () => assert.strictEqual(animate(base, 3), "4567890123"))
    it("step 5", () => assert.strictEqual(animate(base, 5), "6789012345"))
    it("step 10", () => assert.strictEqual(animate(base, 10), "1234567890"))
  })

  describe("permutations of '123'", () => {
    const base = "123"

    it("step 0", () => assert.strictEqual(animate(base, 0), "123"))
    it("step 1", () => assert.strictEqual(animate(base, 1), "231"))
    it("step 2", () => assert.strictEqual(animate(base, 2), "312"))
    it("step 3", () => assert.strictEqual(animate(base, 3), "123"))
    it("step 4", () => assert.strictEqual(animate(base, 4), "231"))
  })
})
