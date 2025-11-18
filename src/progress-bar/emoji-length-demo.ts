#!/usr/bin/env npx -y tsx

/**
 * Demonstrates the difference between string.length and visual characters
 */

const examples = [
  "Hello",           // Simple ASCII
  "⚗",               // Base emoji (no variation selector)
  "⚗️",              // Emoji WITH variation selector (most common form)
  "🌪️",              // Tornado with variation selector
  "👨‍👩‍👧‍👦",              // Family emoji (multiple emojis joined)
  "🏳️‍🌈",              // Rainbow flag (base + zero-width joiner + rainbow)
]

console.log("String analysis:\n")

for (const str of examples) {
  const stringLength = str.length
  const arrayFromLength = Array.from(str).length
  const segmenter = new Intl.Segmenter('en', { granularity: 'grapheme' })
  const graphemeCount = Array.from(segmenter.segment(str)).length

  console.log(`"${str}"`)
  console.log(`  string.length: ${stringLength}`)
  console.log(`  Array.from().length: ${arrayFromLength}`)
  console.log(`  grapheme clusters: ${graphemeCount}`)
  console.log(`  Visual characters you see: 👀 count them yourself!`)
  console.log()
}
