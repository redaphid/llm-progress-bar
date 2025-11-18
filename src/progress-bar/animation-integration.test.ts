import { describe, it } from "node:test"
import assert from "node:assert"
import { animate } from "./animate.js"

describe("animation with compound emojis", () => {
  it("step 0: should show rotated string starting at position 0", () => {
    const sequence = "⚗️⚗️💧🌪️⚡\"Deploy\""
    assert.strictEqual(animate(sequence, 0), '⚗️⚗️💧🌪️⚡"Deploy"')
  })

  it("step 1: should rotate by 1 without splitting emojis", () => {
    const sequence = "⚗️⚗️💧🌪️⚡\"Deploy\""
    assert.strictEqual(animate(sequence, 1), '⚗️💧🌪️⚡"Deploy"⚗️')
  })

  it("step 9: should rotate by 9 keeping emojis intact", () => {
    const sequence = "⚗️⚗️💧🌪️⚡\"Deploy\""
    assert.strictEqual(animate(sequence, 9), 'loy"⚗️⚗️💧🌪️⚡"Dep')
  })

  it("step 10: should show wrapped emojis without splitting", () => {
    const sequence = "⚗️⚗️💧🌪️⚡\"Deploy\""
    assert.strictEqual(animate(sequence, 10), 'oy"⚗️⚗️💧🌪️⚡"Depl')
  })

  it("step 11: should keep compound emojis together when rotating", () => {
    const sequence = "⚗️⚗️💧🌪️⚡\"Deploy\""
    assert.strictEqual(animate(sequence, 11), 'y"⚗️⚗️💧🌪️⚡"Deplo')
  })

  it("step 12: should complete rotation with intact emojis", () => {
    const sequence = "⚗️⚗️💧🌪️⚡\"Deploy\""
    assert.strictEqual(animate(sequence, 12), '"⚗️⚗️💧🌪️⚡"Deploy')
  })
})
