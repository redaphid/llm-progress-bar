import { describe, it, expect } from "vitest"
import { animate } from "./animate.js"

describe("animate", () => {
  describe("fill-up phase (step < windowLength)", () => {
    it("should show 1 character at step 0", () => {
      expect(animate("12345", 0, 3)).toBe("1")
      expect(animate("ABCDE", 0, 5)).toBe("A")
    })

    it("should show 2 characters at step 1", () => {
      expect(animate("12345", 1, 3)).toBe("12")
      expect(animate("ABCDE", 1, 5)).toBe("AB")
    })

    it("should show 3 characters at step 2 with window 3", () => {
      expect(animate("12345", 2, 3)).toBe("123")
    })

    it("should fill up progressively to window length", () => {
      const str = "ABCDEFGH"
      expect(animate(str, 0, 4)).toBe("A")
      expect(animate(str, 1, 4)).toBe("AB")
      expect(animate(str, 2, 4)).toBe("ABC")
      expect(animate(str, 3, 4)).toBe("ABCD")
    })
  })

  describe("rotation phase (step >= windowLength)", () => {
    it("should start rotating after filling window", () => {
      // Window of 3: fills at steps 0,1,2, then rotates starting at step 3
      expect(animate("12345", 3, 3)).toBe("234") // First rotation
      expect(animate("12345", 4, 3)).toBe("345")
      expect(animate("12345", 5, 3)).toBe("451")
    })

    it("should continue rotating with modulo wrapping", () => {
      expect(animate("12345", 6, 3)).toBe("512") // wraps around
      expect(animate("12345", 7, 3)).toBe("123") // full wrap
      expect(animate("12345", 8, 3)).toBe("234") // continues
    })

    it("should handle window size equal to string length", () => {
      expect(animate("12345", 0, 5)).toBe("1")
      expect(animate("12345", 4, 5)).toBe("12345") // fully filled
      expect(animate("12345", 5, 5)).toBe("23451") // first rotation
      expect(animate("12345", 6, 5)).toBe("34512")
    })
  })

  describe("edge cases", () => {
    it("should handle empty string", () => {
      expect(animate("", 0, 5)).toBe("")
      expect(animate("", 10, 5)).toBe("")
    })

    it("should handle single character", () => {
      expect(animate("X", 0, 3)).toBe("X")
      expect(animate("X", 1, 3)).toBe("X")
      expect(animate("X", 100, 3)).toBe("X")
    })

    it("should handle window larger than string", () => {
      expect(animate("123", 0, 10)).toBe("1")
      expect(animate("123", 1, 10)).toBe("12")
      expect(animate("123", 2, 10)).toBe("123")
      expect(animate("123", 3, 10)).toBe("123") // Can't fill beyond string length
    })
  })
})
