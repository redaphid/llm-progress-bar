import { toGraphemeArray } from "./grapheme-utils.js"

/**
 * Pure animation function - fills up progressively, then rotates
 * @param progressBar - The full progress bar string
 * @param step - Animation step (0-based)
 * @param windowLength - Display window length for fill-up phase
 * @returns Animated string (fills up to windowLength, then rotates)
 *
 * @example
 * animate("12345", 0, 3) => "1"     // Fill: show 1 char
 * animate("12345", 1, 3) => "12"    // Fill: show 2 chars
 * animate("12345", 2, 3) => "123"   // Fill: show 3 chars (window filled)
 * animate("12345", 3, 3) => "234"   // Rotate: first rotation
 * animate("12345", 4, 3) => "345"   // Rotate: continue
 * animate("12345", 5, 3) => "451"   // Rotate: continue
 */
export function animate(progressBar: string, step: number, windowLength: number): string {
  if (!progressBar) return ""

  const chars = toGraphemeArray(progressBar)

  // Fill-up phase: progressively show more characters
  if (step < windowLength) {
    return chars.slice(0, Math.min(step + 1, chars.length)).join("")
  }

  // Rotation phase: rotate and take window
  const offset = (step - windowLength + 1) % chars.length
  return [...chars.slice(offset), ...chars.slice(0, offset)].slice(0, windowLength).join("")
}
