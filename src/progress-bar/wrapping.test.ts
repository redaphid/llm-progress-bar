import { describe, it, expect } from "vitest"
import { animate } from "./animate.js"

describe("animation wrapping behavior", () => {
  it("should wrap text characters to the beginning without corruption", () => {
    // Simulate a sequence ending with text that should wrap cleanly
    const sequence = '⚗️⚗️💧running production'
    const windowLength = sequence.length // Use full length to skip fill-up

    // Step 0: first char during fill-up
    const step0 = animate(sequence, 0, windowLength)
    console.log(`Step 0: "${step0}"`)

    // After fill-up completes, rotation starts
    // This test now focuses on rotation after fill-up
    const afterFillUp = windowLength + 1
    const step1Rotated = animate(sequence, afterFillUp, windowLength)
    console.log(`Step ${afterFillUp} (first rotation): "${step1Rotated}"`)

    // Should not see backwards text or corruption
    expect(step1Rotated.includes("gninnur")).toBe(false)
    expect(step1Rotated.includes("itcudorp")).toBe(false)
  })

  it("should handle text wrapping without character reversal", () => {
    const sequence = '🔧⚙️launching✨'
    const windowLength = sequence.length

    // Test various rotation points after fill-up
    for (let step = windowLength; step < windowLength + 15; step++) {
      const result = animate(sequence, step, windowLength)
      console.log(`Step ${step}: "${result}"`)

      // Should never see reversed "gnihcnual"
      expect(result.includes("gnihcnual")).toBe(false)
    }
  })

  it("should maintain character order during wrap from end to beginning", () => {
    const sequence = "ABC123"
    const windowLength = 6

    // After fill-up (6 steps 0-5), rotation starts at step 6
    // Step 9 should show rotation by 4: "23ABC1"
    expect(animate(sequence, 9, windowLength)).toBe("23ABC1")

    // Step 10 should show rotation by 5: "3ABC12"
    expect(animate(sequence, 10, windowLength)).toBe("3ABC12")
  })
})
