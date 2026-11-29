import wordmark from "@/assets/mostra-wordmark.png"

/** The wordmark's height in the navigation, in pixels; its width follows the image's proportions. */
const HEIGHT = 18

/**
 * Draws the Mostra wordmark in the current text color. The image is white on transparency, made for
 * the blue share images, so the page uses it as a mask over the text color, and the wordmark shows in
 * both of the site's themes.
 *
 * @returns The wordmark, named "Mostra" for screen readers.
 */
export function MostraWordmark() {
  const maskImage = `url(${wordmark.src})`

  return (
    <span
      role="img"
      aria-label="Mostra"
      style={{
        display: "inline-block",
        height: HEIGHT,
        width: Math.round((HEIGHT * wordmark.width) / wordmark.height),
        backgroundColor: "currentColor",
        maskImage,
        WebkitMaskImage: maskImage,
        maskSize: "contain",
        WebkitMaskSize: "contain",
        maskRepeat: "no-repeat",
        WebkitMaskRepeat: "no-repeat",
      }}
    />
  )
}
