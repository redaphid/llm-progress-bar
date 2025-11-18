#!/usr/bin/env npx -y tsx

import { parseArgs } from "node:util"
import { generateProgressBar } from "./index.js"
import { toGraphemeArray } from "./grapheme-utils.js"

/**
 * Generate Igor's mad-science emoji progress bar
 */
async function createProgressBar(
  prompt: string,
  length: number = 10,
  model: string = "llama3.2:1b"
): Promise<string> {
  const raw = await generateProgressBar(prompt, model, length * 3)
  return raw.replace(/\n/g, "").trim()
}

/**
 * Animate the progress bar with scrolling window
 */
async function animateProgressBar(
  prompt: string,
  length: number = 10,
  model: string = "llama3.2:1b",
  frameDelay: number = 250
) {
  const emojiSequence = await createProgressBar(prompt, length, model)
  const segmenter = new Intl.Segmenter('en', { granularity: 'grapheme' })
  const chars = Array.from(segmenter.segment(emojiSequence), s => s.segment)

  const frames: string[] = []

  // Build up from empty to full display length
  for (let i = 0; i < length; i++) {
    const frame = []
    for (let j = 0; j <= i; j++) {
      const charIndex = j % chars.length
      frame.push(chars[charIndex])
    }
    frames.push(frame.join(""))
  }

  // Continue with cycling animation - slide window through looped sequence
  for (let i = 0; i < chars.length; i++) {
    const frame = []
    for (let j = 0; j < length; j++) {
      const charIndex = (i + j) % chars.length
      frame.push(chars[charIndex])
    }
    frames.push(frame.join(""))
  }

  // Animate
  let frameIndex = 0
  process.stdout.write("\x1b[2J\x1b[?25l") // Clear screen, hide cursor

  const interval = setInterval(() => {
    process.stdout.write("\x1b[H") // Move to top-left
    console.log(frames[frameIndex])
    frameIndex = (frameIndex + 1) % frames.length
  }, frameDelay)

  process.on("SIGINT", () => {
    clearInterval(interval)
    process.stdout.write("\x1b[?25h\x1b[2J\x1b[H") // Show cursor, clear
    process.exit(0)
  })
}

async function main() {
  const { values, positionals } = parseArgs({
    args: process.argv.slice(2),
    options: {
      model: { type: "string", default: "llama3.2:1b" },
      length: { type: "string", default: "10" },
      ms: { type: "string", default: "250" },
    },
    allowPositionals: true,
  })

  const prompt = positionals[0] || "Processing your request"
  const model = values.model!
  const length = parseInt(values.length!)
  const frameDelay = parseInt(values.ms!)

  await animateProgressBar(prompt, length, model, frameDelay)
}

main().catch(console.error)
