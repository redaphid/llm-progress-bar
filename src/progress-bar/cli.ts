#!/usr/bin/env npx -y tsx

import { parseArgs } from "node:util"
import { generateProgressBar } from "./index.js"
import { animate } from "./animate.js"
import { takeFirst } from "./display.js"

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

  // Animate by rotating the sequence and taking first N characters
  let step = 0
  process.stdout.write("\x1b[2J\x1b[?25l") // Clear screen, hide cursor

  const interval = setInterval(() => {
    const rotated = animate(emojiSequence, step)
    const frame = takeFirst(rotated, length)

    process.stdout.write("\x1b[H\x1b[2K") // Move to top-left, clear line
    console.log(frame)

    step++
  }, frameDelay)

  process.on("SIGINT", () => {
    clearInterval(interval)
    process.stdout.write("\x1b[?25h\x1b[2J\x1b[H") // Show cursor, clear
    process.exit(0)
  })
}

function printHelp() {
  console.log(`
Igor's Mad-Science Emoji Progress Bar

Usage: pnpm progress <prompt> [options]

Arguments:
  prompt              The task to generate an emoji progress bar for

Options:
  --model <name>      Ollama model to use (default: llama3.2:1b)
  --length <number>   Number of emojis to display at once (default: 10)
  --ms <number>       Frame delay in milliseconds (default: 250)
  -h, --help          Show this help message

Examples:
  pnpm progress "Deploy to production"
  pnpm progress "Brewing a potion" --length 15 --ms 200
  pnpm progress "Building a robot" --model llama3.2:3b
`)
}

async function main() {
  const { values, positionals } = parseArgs({
    args: process.argv.slice(2),
    options: {
      model: { type: "string", default: "llama3.2:1b" },
      length: { type: "string", default: "10" },
      ms: { type: "string", default: "250" },
      help: { type: "boolean", default: false, short: "h" },
    },
    allowPositionals: true,
  })

  if (values.help || !positionals[0]) {
    printHelp()
    process.exit(values.help ? 0 : 1)
  }

  const prompt = positionals[0]
  const model = values.model!
  const length = parseInt(values.length!)
  const frameDelay = parseInt(values.ms!)

  await animateProgressBar(prompt, length, model, frameDelay)
}

main().catch(console.error)
