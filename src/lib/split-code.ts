/** One part of a text: plain words, or code that was written between backticks. */
export type TextPart = { text: string; isCode: boolean }

/**
 * Splits a text into plain words and code, so a part written in backticks, such as `##` or
 * `medusa-config.ts`, shows as code.
 *
 * @param text - The text, with code between backticks.
 * @returns The parts, in order, each marked as code or not.
 */
export function splitCode(text: string): TextPart[] {
  return text
    .split("`")
    .map((part, index) => ({ text: part, isCode: index % 2 === 1 }))
    .filter((part) => part.text !== "")
}
