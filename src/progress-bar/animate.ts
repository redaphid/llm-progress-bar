import { toGraphemeArray } from "./grapheme-utils.js"

/**
 * Pure animation function - rotates a string by step positions
 * @param progressBar - The full progress bar string
 * @param step - Number of positions to rotate (0-based)
 * @returns Rotated string
 *
 * @example
 * animate("12345", 0) => "12345"
 * animate("12345", 1) => "23451"
 * animate("12345", 2) => "34512"
 */
export function animate(progressBar: string, step: number): string {
  if (!progressBar || progressBar.length === 0) return ""

  const chars = toGraphemeArray(progressBar)
  const normalizedStep = step % chars.length

  return chars.slice(normalizedStep).concat(chars.slice(0, normalizedStep)).join("")
}
