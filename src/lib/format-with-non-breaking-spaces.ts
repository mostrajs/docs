/** The longest word, in characters, that stays on the line of the word after it. */
const SHORT_WORD_LENGTH = 3

const NON_BREAKING_SPACE = " "

/**
 * Joins words of an English text with non-breaking spaces where a line break reads badly: after each
 * short word, such as "a", "the", "in" or "and", so no line ends with one, and between the last two
 * words, so the last line never holds one word alone.
 *
 * The text is trimmed first, so a fragment of a sentence loses the space at its edges: format a
 * whole sentence, not the parts around inline code.
 *
 * @param text - The text, such as a heading.
 * @returns The text with non-breaking spaces at those places, and single spaces everywhere else.
 */
export function formatWithNonBreakingSpaces(text: string): string {
  const words = text.trim().split(/\s+/)

  return words.reduce((result, word, index) => {
    if (index === 0) {
      return word
    }
    const isLastWord = index === words.length - 1
    const isAfterShortWord = words[index - 1].length <= SHORT_WORD_LENGTH
    const space = isLastWord || isAfterShortWord ? NON_BREAKING_SPACE : " "
    return `${result}${space}${word}`
  }, "")
}
