/**
 * Exports an illustration's component to a standalone SVG, and renders it to PNG at the widths it is given,
 * so the drawing can be checked without a browser and used outside the site. Astro turns the component into
 * its SVG, and sharp draws it.
 *
 * Each image is the graphic at one width in CSS pixels, drawn at twice that, as a screen with a pixel ratio
 * of 2 shows it. The script prints the smallest text of each image, in CSS pixels, and fails when that is
 * below 11, the smallest the illustrations allow.
 *
 * The SVG holds the styles of src/styles/illustrations.css, with the theme's variables filled in. It leaves
 * out a component's own styles, which hold its animation, so the graphic stands still. It names its fonts and
 * does not hold them, so its text, in the PNGs too, is drawn in the fonts installed on the machine.
 *
 * Usage: node scripts/render-illustration.ts <component.astro> <width>...
 * Writes <name>.svg and <name>-<width>.png to mostra-docs-illustrations in the system's temporary folder.
 */
import { mkdir, readFile, writeFile } from "node:fs/promises"
import { createRequire } from "node:module"
import { tmpdir } from "node:os"
import path from "node:path"
import { getViteConfig } from "astro/config"
import { experimental_AstroContainer as AstroContainer } from "astro/container"
import sharp from "sharp"
import { createServer } from "vite"

const ROOT = path.resolve(import.meta.dirname, "..")
const OUTPUT_DIR = path.join(tmpdir(), "mostra-docs-illustrations")
const MIN_TEXT_PX = 11
const PIXEL_RATIO = 2
/** The density at which sharp draws one SVG unit as one pixel. */
const BASE_DENSITY = 72

/**
 * Splits the command's arguments into the component and the widths.
 *
 * @param args - The arguments after the script's path.
 * @returns The component's absolute path and the widths to render, in CSS pixels.
 * @throws When the component or a valid width is missing.
 */
function parseArgs(args: string[]): { file: string; widths: number[] } {
  const [file, ...rawWidths] = args
  const widths = rawWidths.map(Number)
  if (
    !file?.endsWith(".astro") ||
    widths.length === 0 ||
    widths.some((width) => !(width > 0))
  ) {
    throw new Error(
      "Usage: node scripts/render-illustration.ts <component.astro> <width>..."
    )
  }
  return { file: path.resolve(file), widths }
}

/**
 * Renders the component to HTML, through a Vite server that opens no port. The server reads no Astro
 * config, as the illustrations need none of its integrations, and keeps its cache apart from `yarn dev`'s.
 *
 * @param file - The component's absolute path.
 * @returns The component's HTML.
 */
async function fetchComponentHtml(file: string): Promise<string> {
  const buildConfig = getViteConfig(
    {
      cacheDir: path.join(OUTPUT_DIR, ".vite"),
      server: { middlewareMode: true, hmr: false, ws: false, watch: null },
      logLevel: "error",
    },
    // Silent, as Astro reports its own dev app, which nothing here needs, when the server closes before
    // that app is ready. An error in the component is thrown below, so it still shows.
    { configFile: false, root: ROOT, logLevel: "silent" }
  )
  const server = await createServer(
    await buildConfig({ mode: "development", command: "serve" })
  )
  try {
    const component = await server.ssrLoadModule(file)
    const container = await AstroContainer.create()
    return await container.renderToString(component.default)
  } finally {
    await server.close()
  }
}

/**
 * Reads the illustrations' styles with the theme's variables filled in, as sharp knows no variables.
 *
 * @returns The styles as plain CSS.
 * @throws When the theme lacks a variable the styles use.
 */
async function fetchStyles(): Promise<string> {
  const { resolve } = createRequire(import.meta.url)
  const [styles, siteTheme, tailwindTheme] = await Promise.all([
    readFile(path.join(ROOT, "src/styles/illustrations.css"), "utf8"),
    readFile(path.join(ROOT, "src/styles/global.css"), "utf8"),
    readFile(resolve("tailwindcss/theme.css"), "utf8"),
  ])
  // The site's theme comes first, as it overrides Tailwind's.
  const theme = siteTheme + tailwindTheme
  return styles.replace(/var\((--[\w-]+)\)/g, (_, name: string) => {
    const value = theme.match(new RegExp(`${name}:\\s*([^;]+);`))?.[1]
    if (!value) {
      throw new Error(`The theme has no ${name}.`)
    }
    return value
  })
}

/**
 * Builds a standalone SVG from the component's HTML and the styles.
 *
 * @param html - The component's HTML.
 * @param styles - The illustrations' styles as plain CSS.
 * @returns The SVG's source.
 * @throws When the component renders no SVG.
 */
function buildStandaloneSvg(html: string, styles: string): string {
  const svg = html.match(/<svg[\s\S]*<\/svg>/)?.[0]
  if (!svg) {
    throw new Error("The component renders no <svg>.")
  }
  // Astro's own attributes go, as some have no value, which an SVG file does not allow.
  return svg
    .replace(/ data-astro-[\w-]+(="[^"]*")?/g, "")
    .replace(
      /^<svg([^>]*)>/,
      (_, attributes: string) =>
        `<svg xmlns="http://www.w3.org/2000/svg"${attributes}><style><![CDATA[text { font-family: Inter, sans-serif; }\n${styles}]]></style>`
    )
}

/**
 * Finds the smallest text of the SVG.
 *
 * @param svg - The SVG's source.
 * @returns The smallest font size in SVG units, or undefined when the SVG has no text.
 */
function findSmallestFontSize(svg: string): number | undefined {
  const sizes = [...svg.matchAll(/font-size="([\d.]+)"/g)].map((match) =>
    Number(match[1])
  )
  return sizes.length > 0 ? Math.min(...sizes) : undefined
}

const { file, widths } = parseArgs(process.argv.slice(2))
const [html, styles] = await Promise.all([
  fetchComponentHtml(file),
  fetchStyles(),
])
const svg = buildStandaloneSvg(html, styles)
const source = Buffer.from(svg)
// The SVG sets no width of its own, so this is its viewBox's.
const { width: viewBoxWidth } = await sharp(source).metadata()
const smallestFontSize = findSmallestFontSize(svg)
const { name } = path.parse(file)
await mkdir(OUTPUT_DIR, { recursive: true })

const svgOutput = path.join(OUTPUT_DIR, `${name}.svg`)
await writeFile(svgOutput, svg)
console.log(svgOutput)

for (const width of widths) {
  const output = path.join(OUTPUT_DIR, `${name}-${width}.png`)
  const pixelWidth = Math.round(width * PIXEL_RATIO)
  // Drawn at the target density rather than scaled after, so lines and text stay sharp.
  await sharp(source, { density: (BASE_DENSITY * pixelWidth) / viewBoxWidth })
    .resize({ width: pixelWidth })
    .flatten({ background: "#ffffff" })
    .png()
    .toFile(output)

  if (smallestFontSize === undefined) {
    console.log(`${output}: no text`)
    continue
  }
  const textPx = (smallestFontSize * width) / viewBoxWidth
  const isTooSmall = textPx < MIN_TEXT_PX
  console.log(
    `${output}: smallest text ${textPx.toFixed(1)} px${isTooSmall ? `, below ${MIN_TEXT_PX} px` : ""}`
  )
  if (isTooSmall) {
    process.exitCode = 1
  }
}
