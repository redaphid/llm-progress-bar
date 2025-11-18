import { describe, it, expect } from "vitest"
import { toGraphemeArray } from "./grapheme-utils.js"

describe("CLI sliding window behavior", () => {
  it("should create sliding window frames matching what CLI does", () => {
    // This mirrors the exact logic in cli.ts
    const emojiSequence = '🔧⚙️launching production✨'
    const displayLength = 10
    const chars = toGraphemeArray(emojiSequence)

    console.log(`\nTotal graphemes: ${chars.length}`)
    console.log("All characters:", chars)

    // This is what cli.ts does for the cycling animation
    const frames: string[] = []
    for (let i = 0; i < chars.length; i++) {
      const frame = []
      for (let j = 0; j < displayLength; j++) {
        const charIndex = (i + j) % chars.length
        frame.push(chars[charIndex])
      }
      frames.push(frame.join(""))
    }

    console.log("\n=== All frames ===")
    frames.forEach((frame, i) => {
      console.log(`Frame ${i}: "${frame}"`)

      // Check for any reversed text
      if (frame.includes("gnihcnual") || frame.includes("noitcudorp")) {
        console.log(`  ⚠️  FOUND REVERSED TEXT in frame ${i}`)
      }
    })

    // None of the frames should contain reversed text
    for (const frame of frames) {
      expect(frame.includes("gnihcnual")).toBe(false)
      expect(frame.includes("noitcudorp")).toBe(false)
    }
  })

  it("should test with the actual problematic sequence from user", () => {
    const sequence = '📦📋🔧⚙️running production✨'
    const displayLength = 10
    const chars = toGraphemeArray(sequence)

    console.log(`\nTotal graphemes: ${chars.length}`)

    const frames: string[] = []
    for (let i = 0; i < chars.length; i++) {
      const frame = []
      for (let j = 0; j < displayLength; j++) {
        const charIndex = (i + j) % chars.length
        frame.push(chars[charIndex])
      }
      frames.push(frame.join(""))
    }

    console.log("\n=== Frames from user's problematic sequence ===")
    frames.forEach((frame, i) => {
      console.log(`Frame ${i}: "${frame}"`)

      if (frame.includes("gninnur") || frame.includes("itcudorp")) {
        console.log(`  ⚠️  FOUND REVERSED TEXT: "gninnur" or "itcudorp"`)
      }
    })

    // Check that we never see reversed text
    for (const frame of frames) {
      expect(frame.includes("gninnur")).toBe(false)
      expect(frame.includes("itcudorp")).toBe(false)
    }
  })
})
