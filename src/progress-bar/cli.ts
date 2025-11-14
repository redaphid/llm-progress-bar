#!/usr/bin/env npx -y tsx

import { generateProgressBar } from "./index.js"

/**
 * Animate emoji frames in a looping CLI progress bar
 */
async function animate(frames: string[], frameDelay: number = 250) {
  let frameIndex = 0

  // Clear screen and hide cursor
  process.stdout.write("\x1b[2J\x1b[?25l")

  const animationInterval = setInterval(() => {
    // Move cursor to top-left
    process.stdout.write("\x1b[H")

    // Draw frame - just the emoji line
    const frame = frames[frameIndex]
    console.log(frame)

    frameIndex = (frameIndex + 1) % frames.length
  }, frameDelay)
}

async function main() {
  const message = process.argv[2] || "Processing your request"
  const frameDelay = parseInt(process.argv[4]) || 250
  const displayLength = 40

  const emojiSequence = await generateProgressBar(message)
  const chars = Array.from(emojiSequence.trim().replaceAll("Igor", "Henchman"))

  const frames: string[] = []

  // Build up from empty to full display length, like revealing a looped tape
  // Start from a random position in the circle for variety
  const startOffset = 0

  for (let i = 0; i < displayLength; i++) {
    const frame = []
    // Reveal characters in order from the starting position, wrapping around
    for (let j = 0; j <= i; j++) {
      const charIndex = (startOffset + j) % chars.length
      frame.push(chars[charIndex])
    }
    frames.push(frame.join(""))
  }

  // Continue with cycling animation - slide the window through the looped tape
  for (let i = 0; i < chars.length; i++) {
    const frame = []
    for (let j = 0; j < displayLength; j++) {
      const charIndex = (startOffset + i + j) % chars.length
      frame.push(chars[charIndex])
    }
    frames.push(frame.join(""))
  }

  await animate(frames, frameDelay)
}

main().catch(console.error)
