/** The longest word, in characters, that stays on the line of the word after it. */
const SHORT_WORD_LENGTH = 3

/** Longer words that belong to the word after them, so they stay on its line as well. */
const LINKING_WORDS = new Set([
  "after",
  "from",
  "into",
  "than",
  "that",
  "under",
  "when",
  "while",
  "with",
])

const NON_BREAKING_SPACE = " "

/**
 * Tells whether a word starts a clause after a comma, such as "made" in "other pages, made of blocks".
 * The line then breaks at the comma. An item of a list, such as "media," in "rich text, media, and
 * links", ends with a comma itself and does not count, as joining every item makes a run too long for
 * a narrow card.
 *
 * @param words - The words of the text.
 * @param index - The word's index.
 * @returns Whether the word starts a clause.
 */
function isClauseStart(words: string[], index: number): boolean {
  return (
    index > 0 && words[index - 1].endsWith(",") && !words[index].endsWith(",")
  )
}

/**
 * Joins words of an English text with non-breaking spaces where a line break reads badly: after each
 * short word, such as "a", "the", "in" or "and", after a longer linking word, such as "with", and
 * after the first word of a clause, so no line ends with one, and between the last two words, so the
 * last line never holds one word alone.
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
    const previousWord = words[index - 1]
    const isJoined =
      isLastWord ||
      previousWord.length <= SHORT_WORD_LENGTH ||
      LINKING_WORDS.has(previousWord.toLowerCase()) ||
      isClauseStart(words, index - 1)
    const space = isJoined ? NON_BREAKING_SPACE : " "
    return `${result}${space}${word}`
  }, "")
}
