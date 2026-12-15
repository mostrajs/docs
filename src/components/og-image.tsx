import { readFileSync } from "node:fs"
import path from "node:path"
import { ImageResponse } from "takumi-js/response"
import { brandBlue, brandInk, shareImageSize } from "@/lib/shared"

/** The image is laid out at half its size, 1200 by 630, so the sizes below are in pixels of that layout. */
const PIXEL_RATIO = 2

const ILLUSTRATIONS_DIR = "src/assets/og/illustrations"
const ILLUSTRATION_WIDTH = 480
/** The length, in characters, from which a title beside a picture is smaller. */
const LONG_TITLE_LENGTH = 20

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
  /**
   * Whether the page is part of the docs. Its image is dark and has "Documentation" beside the wordmark, so
   * a link to the docs looks different from one to the site's other pages, which are on the brand blue.
   */
  isDocs?: boolean
  title: string
  description?: string
  /**
   * A screenshot, as a PNG's path from the project's root, shown on the right and running off the
   * image's edges. The text then keeps to the left half.
   */
  screenshot?: string
  /**
   * An illustration, as the name of its PNG in `src/assets/og/illustrations`, shown whole on a white card
   * on the right. `scripts/render-illustration.ts` exports it at 480 px, and a change of the illustration
   * needs a new export.
   */
  illustration?: string
}

/**
 * The link preview of a page: the Mostra wordmark, with the page's title and description, and a picture
 * beside them.
 *
 * @param props - What the image says.
 * @returns The image's element tree.
 */
export function OgImage({
  isDocs = false,
  title,
  description,
  screenshot,
  illustration,
}: OgImageProps) {
  const hasPicture = Boolean(screenshot ?? illustration)
  // Only the text's own column is narrowed, so a page without a picture keeps the full width.
  const textWidth = hasPicture ? "500px" : "100%"
  // A long title, such as a tutorial's, takes three lines at most beside a picture.
  const pictureTitleSize = title.length > LONG_TITLE_LENGTH ? "50px" : "64px"
  const titleSize = hasPicture ? pictureTitleSize : "84px"

  return (
    <div
      style={{
        position: "relative",
        display: "flex",
        flexDirection: "column",
        width: "100%",
        height: "100%",
        // X covers the bottom left corner with the page's title, so the text ends above it.
        padding: "72px 72px 120px",
        overflow: "hidden",
        fontFamily: "Inter",
        backgroundColor: isDocs ? brandInk : brandBlue,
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
      {illustration && (
        <div
          style={{
            position: "absolute",
            left: "620px",
            top: "0",
            display: "flex",
            alignItems: "center",
            height: "100%",
          }}
        >
          <div
            style={{
              display: "flex",
              padding: "32px 24px",
              borderRadius: "16px",
              backgroundColor: "white",
              boxShadow: "0 24px 64px rgba(0,0,0,0.35)",
            }}
          >
            <img
              src={readPngDataUrl(`${ILLUSTRATIONS_DIR}/${illustration}.png`)}
              width={ILLUSTRATION_WIDTH}
              alt=""
            />
          </div>
        </div>
      )}
      <div style={{ display: "flex", alignItems: "center", gap: "28px" }}>
        <img src={wordmark} width={194} height={40} alt="Mostra" />
        {isDocs && (
          <p
            style={{
              margin: 0,
              fontSize: "30px",
              color: "rgba(255,255,255,0.75)",
            }}
          >
            Documentation
          </p>
        )}
      </div>
      <p
        style={{
          margin: 0,
          marginTop: "auto",
          maxWidth: textWidth,
          fontSize: titleSize,
          textWrap: "balance",
          fontWeight: 600,
          lineHeight: 1.05,
        }}
      >
        {title}
      </p>
      {description && (
        <p
          style={{
            margin: 0,
            marginTop: "24px",
            maxWidth: textWidth,
            fontSize: hasPicture ? "30px" : "38px",
            textWrap: "balance",
            lineHeight: 1.3,
            color: "rgba(255,255,255,0.85)",
          }}
        >
          {description}
        </p>
      )}
    </div>
  )
}

/**
 * Renders a link preview as a PNG, as some networks do not show a WebP.
 *
 * @param props - What the image says.
 * @returns The image response.
 */
export function buildOgImageResponse(props: OgImageProps): ImageResponse {
  return new ImageResponse(<OgImage {...props} />, {
    ...shareImageSize,
    devicePixelRatio: PIXEL_RATIO,
    format: "png",
    fonts,
  })
}
