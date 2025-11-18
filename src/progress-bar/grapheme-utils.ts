/**
 * Utility functions for handling grapheme clusters (proper emoji/unicode support)
 */

const segmenter = new Intl.Segmenter('en', { granularity: 'grapheme' })

/**
 * Split a string into an array of grapheme clusters (handles emojis correctly)
 */
export function toGraphemeArray(str: string): string[] {
  return Array.from(segmenter.segment(str), s => s.segment)
}

/**
 * Count the number of grapheme clusters in a string
 */
export function graphemeLength(str: string): number {
  return Array.from(segmenter.segment(str)).length
}
