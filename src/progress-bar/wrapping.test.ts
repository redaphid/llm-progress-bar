import { describe, it } from "node:test"
import assert from "node:assert"
import { animate } from "./animate.js"

describe("animation wrapping behavior", () => {
  it("should wrap text characters to the beginning without corruption", () => {
    // Simulate a sequence ending with text that should wrap cleanly
    const sequence = '⚗️⚗️💧"running production"'

    // Step 0: should show beginning
    assert.strictEqual(animate(sequence, 0), '⚗️⚗️💧"running production"')

    // When we rotate past the end, text at the end should appear at the beginning
    // Step 1: rotate by 1
    assert.strictEqual(animate(sequence, 1), '⚗️💧"running production"⚗️')

    // Step that wraps the "p" from "production" to the front
    const step19 = animate(sequence, 19)
    console.log(`Step 19: "${step19}"`)
    // Should not see backwards text or corruption
    assert.ok(!step19.includes("gninnur"), "Should not contain backwards 'running'")
    assert.ok(!step19.includes("itcudorp"), "Should not contain backwards 'production'")

    // Full rotation should return to original
    const totalLength = 23 // Based on grapheme count
    assert.strictEqual(
      animate(sequence, totalLength),
      sequence,
      "Full rotation should return to original"
    )
  })

  it("should handle quoted text wrapping without character reversal", () => {
    const sequence = '🔧⚙️"launching"✨'

    // Test various rotation points
    for (let step = 0; step < 15; step++) {
      const result = animate(sequence, step)
      console.log(`Step ${step}: "${result}"`)

      // Should never see reversed "gnihcnual"
      assert.ok(
        !result.includes("gnihcnual"),
        `Step ${step} should not contain reversed "launching"`
      )
    }
  })

  it("should maintain character order during wrap from end to beginning", () => {
    const sequence = "ABC123"

    // Step 4 should be "23ABC1" - wrapping "23" to front, not "32ABC1"
    assert.strictEqual(animate(sequence, 4), "23ABC1")

    // Step 5 should be "3ABC12" - wrapping "3" to front
    assert.strictEqual(animate(sequence, 5), "3ABC12")
  })
})
