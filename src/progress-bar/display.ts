import { toGraphemeArray } from "./grapheme-utils.js"

/**
 * Take the first N visual characters from a string
 * @param str - Input string
 * @param count - Number of visual characters to take
 * @returns String with first N visual characters
 */
export function takeFirst(str: string, count: number): string {
  const chars = toGraphemeArray(str)
  return chars.slice(0, count).join("")
}
