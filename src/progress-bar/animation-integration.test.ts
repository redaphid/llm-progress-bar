import { describe, it, expect } from "vitest"
import { animate } from "./animate.js"

describe("animation with compound emojis", () => {
  const sequence = "⚗️⚗️💧🌪️⚡Deploy"
  const windowLength = 11 // Full length of the sequence (11 graphemes)

  it("step 0: should show first character during fill-up", () => {
    expect(animate(sequence, 0, windowLength)).toBe('⚗️')
  })

  it("step 1: should show two characters during fill-up", () => {
    expect(animate(sequence, 1, windowLength)).toBe('⚗️⚗️')
  })

  it("step 10: should show full string (fill-up complete)", () => {
    expect(animate(sequence, 10, windowLength)).toBe('⚗️⚗️💧🌪️⚡Deploy')
  })

  it("step 11: should rotate by 1 without splitting emojis", () => {
    expect(animate(sequence, 11, windowLength)).toBe('⚗️💧🌪️⚡Deploy⚗️')
  })

  it("step 19: should rotate by 9 keeping emojis intact", () => {
    // 19 - 11 = 8 rotations, but with +1 offset = 9
    expect(animate(sequence, 19, windowLength)).toBe('oy⚗️⚗️💧🌪️⚡Depl')
  })

  it("step 20: should show wrapped emojis without splitting", () => {
    expect(animate(sequence, 20, windowLength)).toBe('y⚗️⚗️💧🌪️⚡Deplo')
  })

  it("step 21: should keep compound emojis together when rotating", () => {
    expect(animate(sequence, 21, windowLength)).toBe('⚗️⚗️💧🌪️⚡Deploy')
  })

  it("step 22: should complete one full rotation with intact emojis", () => {
    expect(animate(sequence, 22, windowLength)).toBe('⚗️💧🌪️⚡Deploy⚗️')
  })
})
