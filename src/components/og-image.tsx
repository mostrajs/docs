import { readFileSync } from "node:fs"
import path from "node:path"
import { ImageResponse } from "takumi-js/response"
import { formatWithNonBreakingSpaces } from "@/lib/format-with-non-breaking-spaces"
import { brandBlue } from "@/lib/shared"

const OG_WIDTH = 1200
const OG_HEIGHT = 630

/**
 * Reads a PNG of the project as a data URL, as the image renderer takes no file path.
 *
 * @param file - The file's path from the project's root.
 * @returns The data URL.
 */
const readPngDataUrl = (file: string): string =>
  `data:image/png;base64,${readFileSync(path.join(process.cwd(), file)).toString("base64")}`

// Read once at build: every image of the run shows the same wordmark.
const wordmark = readPngDataUrl("src/assets/mostra-wordmark.png")

/**
 * Inter, the site's font, from the files the site serves, so an image's text matches the page it
 * links to. Without it the renderer falls back to its built-in Geist.
 */
const fonts = [
  { weight: 400, file: "public/fonts/Inter-Regular.woff2" },
  { weight: 600, file: "public/fonts/Inter-SemiBold.woff2" },
].map(({ weight, file }) => ({
  name: "Inter",
  weight,
  style: "normal" as const,
  data: readFileSync(path.join(process.cwd(), file)),
}))

export type OgImageProps = {
  /** The line beside the wordmark, such as `Documentation`. Left out, the wordmark stands alone. */
  eyebrow?: string
  title: string
  description?: string
  /**
   * A screenshot, as a PNG's path from the project's root, shown on the right and running off the
   * image's edges. The text then keeps to the left half.
   */
  screenshot?: string
}

/**
 * The link preview of a page: the Mostra wordmark on the brand blue, with the page's title and
 * description.
 *
 * @param props - What the image says.
 * @returns The image's element tree.
 */
export function OgImage({
  eyebrow,
  title,
  description,
  screenshot,
}: OgImageProps) {
  // Only the text's own column is narrowed, so a page without a screenshot keeps the full width.
  const textWidth = screenshot ? "500px" : "100%"

  return (
    <div
      style={{
        position: "relative",
        display: "flex",
        flexDirection: "column",
        width: "100%",
        height: "100%",
        padding: "72px",
        overflow: "hidden",
        fontFamily: "Inter",
        backgroundColor: brandBlue,
        color: "white",
      }}
    >
      {screenshot && (
        <img
          src={readPngDataUrl(screenshot)}
          width={880}
          height={550}
          alt=""
          style={{
            position: "absolute",
            left: "620px",
            top: "150px",
            borderRadius: "16px",
            boxShadow: "0 24px 64px rgba(0,0,0,0.35)",
          }}
        />
      )}
      <div style={{ display: "flex", alignItems: "center", gap: "28px" }}>
        <img src={wordmark} width={194} height={40} alt="Mostra" />
        {eyebrow && (
          <p
            style={{
              margin: 0,
              fontSize: "30px",
              color: "rgba(255,255,255,0.75)",
            }}
          >
            {eyebrow}
          </p>
        )}
      </div>
      <p
        style={{
          margin: 0,
          marginTop: "auto",
          maxWidth: textWidth,
          fontSize: screenshot ? "64px" : "84px",
          fontWeight: 600,
          lineHeight: 1.05,
        }}
      >
        {formatWithNonBreakingSpaces(title)}
      </p>
      {description && (
        <p
          style={{
            margin: 0,
            marginTop: "24px",
            maxWidth: textWidth,
            fontSize: screenshot ? "32px" : "38px",
            lineHeight: 1.3,
            color: "rgba(255,255,255,0.85)",
          }}
        >
          {formatWithNonBreakingSpaces(description)}
        </p>
      )}
    </div>
  )
}

/**
 * Renders a link preview as a WebP image of the size Open Graph expects.
 *
 * @param props - What the image says.
 * @returns The image response.
 */
export function buildOgImageResponse(props: OgImageProps): ImageResponse {
  return new ImageResponse(<OgImage {...props} />, {
    width: OG_WIDTH,
    height: OG_HEIGHT,
    format: "webp",
    fonts,
  })
}
