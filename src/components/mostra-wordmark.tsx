import wordmark from "@/assets/mostra-wordmark.png"
import { brandBlue } from "@/lib/shared"

/** The wordmark's height in the navigation, in pixels; its width follows the image's proportions. */
const HEIGHT = 14

/**
 * Draws the Mostra logo for the navigation: the white wordmark on Mostra's blue, as the logo and the
 * share images show it, shaped to fit the navigation's height.
 *
 * @returns The logo, named "Mostra" for screen readers.
 */
export function MostraWordmark() {
  return (
    <span
      role="img"
      aria-label="Mostra"
      style={{
        display: "inline-flex",
        alignItems: "center",
        padding: "6px 9px",
        borderRadius: 6,
        backgroundColor: brandBlue,
      }}
    >
      <img
        src={wordmark.src}
        alt=""
        height={HEIGHT}
        width={Math.round((HEIGHT * wordmark.width) / wordmark.height)}
      />
    </span>
  )
}
