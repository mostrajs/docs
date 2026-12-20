/**
 * Copies the CMS documentation from mostrajs/mostra into content/docs/cms as MDX pages.
 *
 * The plugin's docs/, in packages/cms of the monorepo, stays the one source of the text, written as GitHub Markdown. This
 * script turns each file into a page - the H1 becomes the title, the first sentence the description, a
 * folder of docs/ a folder of the sidebar - and carries what GitHub renders over to the site:
 * - relative links become site routes, or GitHub pages for files that are not docs pages;
 * - the images and videos they point at are copied to public/docs-assets/cms;
 * - GitHub alerts (`> [!NOTE]`) become callouts, and HTML comments are dropped;
 * - a list of properties, each item `- **`name`** (type, optional) - description`, becomes rows of
 *   properties, and each status of a route's **Responses** a row that opens;
 * - on a page of routes, each section puts its examples in code tabs beside its text;
 * - the HTML elements both render the same way are kept, and what MDX would read as syntax is escaped.
 *
 * It fails, writing nothing, when a link points at a missing file or heading, when a page holds HTML
 * the site does not render, or when two files become one route.
 *
 * Source, by precedence:
 * - CMS_DOCS_DIR: the root of a local checkout of mostrajs/mostra, to preview docs not merged yet;
 * - CMS_DOCS_REF: a branch or tag to clone;
 * - otherwise develop, where the docs of a feature are merged once its release is out (SDLC.md of
 *   mostrajs/mostra, "Docs").
 *
 * A checkout with packages/cms/docs is the monorepo. One without it is a release from before the
 * monorepo, mostrajs/cms, whose docs/ sat at the root.
 *
 * Usage: node scripts/sync-docs.ts
 */
import { execFile } from "node:child_process"
import {
  copyFile,
  mkdir,
  mkdtemp,
  readFile,
  readdir,
  rm,
  stat,
  writeFile,
} from "node:fs/promises"
import { tmpdir } from "node:os"
import path from "node:path"
import { promisify } from "node:util"

const REPOSITORY_URL = "https://github.com/mostrajs/mostra"
// The CMS's folder in the monorepo, whose docs/ the pages come from.
const PACKAGE_DIR = "packages/cms"
const EDIT_BRANCH = "develop"
const DOCS_ROUTE = "/docs/cms"
const ASSETS_ROUTE = "/docs-assets/cms"
const GIT_TIMEOUT_MS = 60_000
const GIT_MAX_ATTEMPTS = 3
const GIT_RETRY_DELAY_MS = 2_000
const GIT_TRANSIENT_ERROR =
  /could not resolve host|timed out|connection (reset|refused)|early eof|rpc failed|returned error: (429|502|503|504)/i

/** The files a link may point at that are copied to the site rather than linked on GitHub. */
const MEDIA_EXTENSIONS = new Set([
  ".avif",
  ".gif",
  ".jpeg",
  ".jpg",
  ".mov",
  ".mp4",
  ".png",
  ".svg",
  ".webm",
  ".webp",
])

/** The HTML elements a page may hold: the ones GitHub renders that the site renders the same way. */
const HTML_ELEMENTS = new Set([
  "a",
  "br",
  "details",
  "div",
  "img",
  "kbd",
  "p",
  "picture",
  "source",
  "sub",
  "summary",
  "sup",
  "video",
])
const VOID_HTML_ELEMENTS = new Set(["br", "img", "source"])

/** The HTML attributes a page may use, by their name in HTML, with their name in JSX. */
const HTML_ATTRIBUTES = new Map([
  ["align", "align"],
  ["alt", "alt"],
  ["autoplay", "autoPlay"],
  ["controls", "controls"],
  ["height", "height"],
  ["href", "href"],
  ["loop", "loop"],
  ["media", "media"],
  ["muted", "muted"],
  ["name", "name"],
  ["open", "open"],
  ["playsinline", "playsInline"],
  ["poster", "poster"],
  ["preload", "preload"],
  ["src", "src"],
  ["srcset", "srcSet"],
  ["title", "title"],
  ["type", "type"],
  ["width", "width"],
])
const LINK_ATTRIBUTES = new Set(["href", "poster", "src", "srcset"])

/** The Fumadocs callout type each GitHub alert becomes. */
const ALERT_CALLOUT_TYPES: Record<string, string> = {
  NOTE: "info",
  TIP: "idea",
  IMPORTANT: "info",
  WARNING: "warn",
  CAUTION: "error",
}

const CODE_SPAN_PATTERN = /(`+)[\s\S]*?\1/g
// A private-use character, which no docs page contains, marks a placeholder.
const PLACEHOLDER_PATTERN = /(\d+)/g
const LINK_PATTERN = /(!?\[[^\]]*\]\()([^)\s]+)((?:\s+"[^"]*")?\))/g
const HTML_TAG_PATTERN =
  /<(\/?)([a-zA-Z][a-zA-Z0-9-]*)((?:\s+[^\s"'=<>/]+(?:\s*=\s*(?:"[^"]*"|'[^']*'))?)*)\s*(\/?)>/g
const HTML_ATTRIBUTE_PATTERN =
  /([^\s"'=<>/]+)(?:\s*=\s*(?:"([^"]*)"|'([^']*)'))?/g
// What is left of a tag once every readable tag is taken out, such as one with an unquoted value.
const UNREADABLE_HTML_PATTERN = /<\/?[a-zA-Z][a-zA-Z0-9-]*(?=[\s/>])/
const ALERT_PATTERN = /^>\s*\[!(NOTE|TIP|IMPORTANT|WARNING|CAUTION)\]\s*$/
// `- **`limit`** (number, optional) - Documents per page.`: the names in bold, the type, the description.
const PROPERTY_ITEM_PATTERN =
  /^(\s*)- (\*\*[^*]+\*\*(?:, \*\*[^*]+\*\*)*)(?: \(([^()]*)\))?(?: - (.*))?$/
const BOLD_PATTERN = /\*\*([^*]+)\*\*/g
const LIST_ITEM_PATTERN = /^\s*- /
const RESPONSES_LABEL = "**Responses**"
const STATUS_LINE_PATTERN = /^`(\d{3})`$/
// A line that ends a route's part: another bold label, such as **Example**, or a heading.
const PART_END_PATTERN = /^(\*\*[^*]+\*\*|#{1,6}\s.*)$/
const HEADING_PATTERN = /^#{1,6}\s/
const ROUTE_LINE_PATTERN = /^`(GET|POST|DELETE) \/[^`]*`$/
const EXAMPLE_LABEL = "**Example**"
const TAB_FENCE_PATTERN = /^\s*```\S*.*\btab="[^"]*"/

const ROOT_DIR = path.resolve(import.meta.dirname, "..")
const OUTPUT_DIR = path.join(ROOT_DIR, "content/docs/cms")
const ASSETS_DIR = path.join(ROOT_DIR, "public/docs-assets/cms")

const runFile = promisify(execFile)

/** Where the docs come from. */
type DocsSource = {
  /** The root of the checkout. */
  dir: string
  /** The branch or tag the files came from, which links to GitHub point at. */
  ref: string
  /** The CMS's folder in the checkout: `packages/cms`, or empty for a release from before the monorepo. */
  packageDir: string
  cleanup: () => Promise<void>
}

/** One file of the source repository that becomes a page. */
type SourcePage = {
  /** The path in the source repository, such as `packages/cms/docs/guides/caching.md`. */
  sourcePath: string
  /** The page's file under content/docs/cms without its extension, such as `guides/caching`. */
  pagePath: string
  markdown: string
}

/** The route and the heading anchors of each page, by its source path. */
type PageIndex = Map<string, { route: string; anchors: Set<string> }>

/** A line of a page with its HTML comments taken out. */
type MarkdownLine = {
  text: string
  /** True for a line of a fenced code block, its fences included. */
  inFence: boolean
}

/** An item of a list of properties, with the items nested under it. */
type PropertyItem = {
  /** The names in code, such as `limit`, or none for a name in words. */
  names: string[]
  /** A name in words, such as "a filterable field". */
  label?: string
  type?: string
  optional: boolean
  required: boolean
  description: string
  children: PropertyItem[]
}

/** An HTML tag of a page's prose. */
type HtmlTag = {
  closing: boolean
  /** The element's name as written. */
  element: string
  attributes: { name: string; value?: string }[]
  selfClosing: boolean
}

/** A relative link of a page, resolved against the repository. */
type RepositoryLink = {
  href: string
  /** The repository path the link points at; the page itself for an anchor alone. */
  targetPath: string
  anchor?: string
  /** False for a link that is an anchor alone. */
  hasFile: boolean
}

/**
 * Tells whether a git failure is worth another attempt: a network error, a timeout, or a 429 or 5xx
 * answer.
 *
 * @param error - What the git call threw.
 * @returns True for a transient failure.
 */
function isTransientGitError(error: unknown): boolean {
  const failure = error as {
    killed?: boolean
    stderr?: string
    message?: string
  }
  return (
    Boolean(failure.killed) ||
    GIT_TRANSIENT_ERROR.test(`${failure.stderr ?? ""} ${failure.message ?? ""}`)
  )
}

/**
 * Runs git and returns its standard output, retrying a transient failure a bounded number of times.
 *
 * @param args - The git arguments.
 * @returns The command's standard output.
 */
async function fetchGitOutput(args: string[]): Promise<string> {
  for (let attempt = 1; ; attempt++) {
    try {
      const { stdout } = await runFile("git", args, {
        timeout: GIT_TIMEOUT_MS,
        encoding: "utf8",
      })
      return stdout
    } catch (error) {
      if (attempt >= GIT_MAX_ATTEMPTS || !isTransientGitError(error)) {
        throw new Error(
          `git ${args[0]} of ${REPOSITORY_URL} failed after ${attempt} attempt(s)`,
          {
            cause: error,
          }
        )
      }
      await new Promise((resolve) =>
        setTimeout(resolve, GIT_RETRY_DELAY_MS * attempt)
      )
    }
  }
}

/**
 * Finds the CMS's folder in a checkout: the monorepo's package, or the root of a release from before
 * the monorepo.
 *
 * @param dir - The root of the checkout.
 * @returns `packages/cms` when it holds docs/, otherwise empty.
 */
async function findPackageDir(dir: string): Promise<string> {
  try {
    await stat(path.join(dir, PACKAGE_DIR, "docs"))
    return PACKAGE_DIR
  } catch {
    return ""
  }
}

/**
 * Finds the source of the docs, cloning the repository when no local checkout is given.
 *
 * @returns The source directory, the ref its links point at, the CMS's folder in it, and a cleanup for
 * a temporary clone.
 */
async function fetchSourceDir(): Promise<DocsSource> {
  const localDir = process.env.CMS_DOCS_DIR
  if (localDir) {
    const dir = path.resolve(localDir)
    return {
      dir,
      ref: EDIT_BRANCH,
      packageDir: await findPackageDir(dir),
      cleanup: async () => {},
    }
  }

  const ref = process.env.CMS_DOCS_REF || EDIT_BRANCH
  const dir = await mkdtemp(path.join(tmpdir(), "mostra-cms-docs-"))
  await fetchGitOutput([
    "clone",
    "--quiet",
    "--depth",
    "1",
    "--branch",
    ref,
    `${REPOSITORY_URL}.git`,
    dir,
  ])

  return {
    dir,
    ref,
    packageDir: await findPackageDir(dir),
    cleanup: () => rm(dir, { recursive: true, force: true }),
  }
}

/**
 * Reads every Markdown file of the CMS's docs/, its subfolders included. The README is the package's
 * page on npm and GitHub, and docs/index.md is the docs' own first page.
 *
 * @param source - Where the docs come from.
 * @returns The pages, each with its path from the repository's root.
 */
async function fetchSourcePages(source: DocsSource): Promise<SourcePage[]> {
  const docsDir = path.join(source.dir, source.packageDir, "docs")
  const docFiles = (await readdir(docsDir, { recursive: true }))
    .map((filePath) => filePath.split(path.sep).join("/"))
    .filter((filePath) => filePath.endsWith(".md"))
    .sort()

  return Promise.all(
    docFiles.map(async (filePath) => ({
      sourcePath: path.posix.join(source.packageDir, "docs", filePath),
      pagePath: filePath.replace(/\.md$/, ""),
      markdown: await readFile(path.join(docsDir, filePath), "utf8"),
    }))
  )
}

/**
 * Reads the `pages` of a folder's meta.json under content/docs/cms.
 *
 * @param folder - The folder relative to content/docs/cms; empty for the root.
 * @returns The folder's pages, or undefined when it has no meta.json or the file lists no pages.
 */
async function fetchMetaPages(folder: string): Promise<string[] | undefined> {
  try {
    const meta = JSON.parse(
      await readFile(path.join(OUTPUT_DIR, folder, "meta.json"), "utf8")
    ) as { pages?: string[] }
    return meta.pages
  } catch (error) {
    if ((error as NodeJS.ErrnoException).code === "ENOENT") return undefined
    throw error
  }
}

/**
 * Finds the pages the sidebar leaves out: a page, or a folder above it, that a meta.json with
 * `pages` does not name. A folder without such a meta.json shows all its pages.
 *
 * @param pages - Every page of the run.
 * @returns The page paths left out of the sidebar.
 */
async function fetchUnlistedPages(pages: SourcePage[]): Promise<string[]> {
  const listed = await Promise.all(
    pages.map(async (page) => {
      const segments = page.pagePath.split("/")
      // A folder's index page is the folder's own link, so it is listed with the folder.
      if (segments.length > 1 && segments.at(-1) === "index") segments.pop()

      for (let depth = 0; depth < segments.length; depth++) {
        const metaPages = await fetchMetaPages(
          segments.slice(0, depth).join("/")
        )
        if (metaPages?.includes(`./${segments.slice(depth).join("/")}`))
          return true
        if (!isListedInMeta(segments[depth], metaPages)) return false
      }
      return true
    })
  )

  return pages
    .filter((_page, index) => !listed[index])
    .map((page) => page.pagePath)
}

/**
 * Tells whether a folder's meta.json shows one of its pages or subfolders, as Fumadocs reads `pages`.
 *
 * @param name - The page's file name without its extension, or the subfolder's name.
 * @param metaPages - The folder's `pages`; undefined when it lists none.
 * @returns True when the sidebar shows the item.
 */
function isListedInMeta(
  name: string,
  metaPages: string[] | undefined
): boolean {
  if (!metaPages) return true
  if (metaPages.includes(`!${name}`)) return false
  return metaPages.some(
    (entry) =>
      entry === name ||
      entry === `./${name}` ||
      entry === `...${name}` ||
      entry === "..." ||
      entry === "z...a"
  )
}

/**
 * Turns a page's path into its route on the site; an `index` page is its folder's route.
 *
 * @param pagePath - The page's file under content/docs/cms without its extension.
 * @returns The route, such as `/docs/cms/guides`.
 */
function formatPageRoute(pagePath: string): string {
  const slug = pagePath.replace(/(^|\/)index$/, "")
  return slug ? `${DOCS_ROUTE}/${slug}` : DOCS_ROUTE
}

/**
 * Tells whether a line opens or closes a fenced code block.
 *
 * @param line - A Markdown line.
 * @returns True for a line starting with three or more backticks.
 */
function isFenceLine(line: string): boolean {
  return /^\s*```/.test(line)
}

/**
 * Splits the inline code spans out of a line, leaving a numbered placeholder in place of each, so
 * that prose rules never touch code.
 *
 * @param line - A Markdown line outside a fenced block.
 * @returns The line with placeholders, and the text each placeholder stands for, in order.
 */
function splitCodeSpans(line: string): { prose: string; kept: string[] } {
  const kept: string[] = []
  const prose = line.replace(CODE_SPAN_PATTERN, (codeSpan) => {
    kept.push(codeSpan)
    return formatPlaceholder(kept.length - 1)
  })
  return { prose, kept }
}

/**
 * Formats the placeholder that stands for a kept piece of a line.
 *
 * @param index - The position of the piece in its line's kept list.
 * @returns The placeholder.
 */
function formatPlaceholder(index: number): string {
  return `${index}`
}

/**
 * Formats a line back from its placeholders, putting each kept piece where its placeholder is.
 *
 * @param prose - The line with placeholders.
 * @param kept - The pieces the placeholders stand for.
 * @returns The whole line.
 */
function formatMaskedLine(prose: string, kept: string[]): string {
  return prose.replace(
    PLACEHOLDER_PATTERN,
    (_placeholder, index: string) => kept[Number(index)]
  )
}

/**
 * Lists the lines of a page with its HTML comments taken out, as GitHub hides them, and marks the
 * lines of fenced code blocks.
 *
 * @param markdown - The page's Markdown.
 * @returns The lines; a line that held only a comment is left out.
 */
function listMarkdownLines(markdown: string): MarkdownLine[] {
  const lines: MarkdownLine[] = []
  let inFence = false
  let inComment = false

  for (const line of markdown.split("\n")) {
    if (!inComment && isFenceLine(line)) {
      inFence = !inFence
      lines.push({ text: line, inFence: true })
      continue
    }
    if (inFence) {
      lines.push({ text: line, inFence: true })
      continue
    }

    const { prose, kept } = splitCodeSpans(line)
    const hadComment = inComment || prose.includes("<!--")
    let uncommented = ""
    let rest = prose

    while (rest !== "") {
      const marker = inComment ? "-->" : "<!--"
      const markerIndex = rest.indexOf(marker)
      if (markerIndex === -1) {
        if (!inComment) uncommented += rest
        break
      }
      if (!inComment) uncommented += rest.slice(0, markerIndex)
      rest = rest.slice(markerIndex + marker.length)
      inComment = !inComment
    }

    if (hadComment && uncommented.trim() === "") continue
    lines.push({ text: formatMaskedLine(uncommented, kept), inFence: false })
  }

  return lines
}

/**
 * Lists the prose of a page: its lines outside fenced blocks, with the code spans masked.
 *
 * @param markdown - The page's Markdown.
 * @returns One string per line, placeholders in place of code spans.
 */
function listProseLines(markdown: string): string[] {
  return listMarkdownLines(markdown)
    .filter((line) => !line.inFence)
    .map((line) => splitCodeSpans(line.text).prose)
}

/**
 * Parses an HTML tag matched by HTML_TAG_PATTERN.
 *
 * @param groups - The match: the whole tag, the closing slash, the name, the attributes, the
 *   self-closing slash.
 * @returns The tag.
 */
function parseHtmlTag(groups: string[]): HtmlTag {
  return {
    closing: groups[1] === "/",
    element: groups[2],
    attributes: [...groups[3].matchAll(HTML_ATTRIBUTE_PATTERN)].map(
      (attribute) => ({
        name: attribute[1].toLowerCase(),
        value: attribute[2] ?? attribute[3],
      })
    ),
    selfClosing: groups[4] === "/",
  }
}

/**
 * Splits a `srcset` value into its candidates.
 *
 * @param srcset - The attribute's value, such as `a.png 1x, a@2x.png 2x`.
 * @returns Each candidate's URL and its descriptor, empty when it has none.
 */
function splitSrcset(srcset: string): { url: string; descriptor: string }[] {
  return srcset
    .split(",")
    .map((candidate) => candidate.trim())
    .filter((candidate) => candidate !== "")
    .map((candidate) => {
      const [url, ...descriptor] = candidate.split(/\s+/)
      return { url, descriptor: descriptor.join(" ") }
    })
}

/**
 * Lists the link targets of a page, outside code: Markdown links and images, and the link attributes
 * of its HTML.
 *
 * @param markdown - The page's Markdown.
 * @returns The targets as written in the source.
 */
function listLinkTargets(markdown: string): string[] {
  return listProseLines(markdown).flatMap((prose) => [
    ...[...prose.matchAll(LINK_PATTERN)].map((match) => match[2]),
    ...[...prose.matchAll(HTML_TAG_PATTERN)].flatMap((match) =>
      parseHtmlTag(match).attributes.flatMap((attribute) => {
        if (!LINK_ATTRIBUTES.has(attribute.name) || !attribute.value) return []
        return attribute.name === "srcset"
          ? splitSrcset(attribute.value).map((candidate) => candidate.url)
          : [attribute.value]
      })
    ),
  ])
}

/**
 * Turns inline Markdown into the plain text a reader sees.
 *
 * @param markdown - Inline Markdown, such as a heading's text.
 * @returns The text without links, code marks and emphasis.
 */
function formatPlainText(markdown: string): string {
  return markdown
    .replace(/\[([^\]]*)\]\([^)]*\)/g, "$1")
    .replace(/`+/g, "")
    .replace(/\*\*|__/g, "")
    .trim()
}

/**
 * Turns a heading's text into its anchor, as github-slugger does for Fumadocs and GitHub.
 *
 * @param headingText - The heading's inline Markdown, without the leading `#`.
 * @returns The anchor without the `#`.
 */
function formatHeadingSlug(headingText: string): string {
  return formatPlainText(headingText)
    .toLowerCase()
    .replace(/[^\p{L}\p{M}\p{N}\p{Pc} -]/gu, "")
    .replace(/ /g, "-")
}

/**
 * Lists the anchors of every heading in a page, numbering repeats the way github-slugger does.
 *
 * @param markdown - The page's Markdown.
 * @returns The anchors, without the `#`.
 */
function listHeadingSlugs(markdown: string): Set<string> {
  const slugs = new Set<string>()
  const occurrences = new Map<string, number>()

  for (const line of listMarkdownLines(markdown)) {
    const heading = !line.inFence && line.text.match(/^#{1,6}\s+(.*)$/)
    if (!heading) continue

    const slug = formatHeadingSlug(heading[1])
    const count = occurrences.get(slug) ?? 0
    occurrences.set(slug, count + 1)
    slugs.add(count === 0 ? slug : `${slug}-${count}`)
  }

  return slugs
}

/**
 * Builds the index the links are checked and rewritten against: each source path with its route and
 * its anchors.
 *
 * @param pages - Every page of the run.
 * @returns The pages by their source path.
 */
function buildPageIndex(pages: SourcePage[]): PageIndex {
  return new Map(
    pages.map((page) => [
      page.sourcePath,
      {
        route: formatPageRoute(page.pagePath),
        anchors: listHeadingSlugs(page.markdown),
      },
    ])
  )
}

/**
 * Splits a relative link into the repository path it points at and its anchor. A link starting with
 * `/` is read from the repository's root, as GitHub reads it.
 *
 * @param href - The link's target as written in the source.
 * @param page - The page holding the link.
 * @returns The link resolved against the repository.
 */
function splitHref(href: string, page: SourcePage): RepositoryLink {
  const [filePart, anchor] = href.split("#") as [string, string | undefined]
  const filePath = normalizeHrefPath(filePart)
  const targetPath = !filePath
    ? page.sourcePath
    : filePath.startsWith("/")
      ? path.posix.normalize(filePath.slice(1))
      : path.posix.normalize(
          path.posix.join(path.posix.dirname(page.sourcePath), filePath)
        )
  return { href, targetPath, anchor, hasFile: filePath !== "" }
}

/**
 * Brings the file part of a link to the path it names, decoding escapes such as `%20`.
 *
 * @param filePart - The link's target before its anchor.
 * @returns The decoded path, or the text as written when it holds a malformed escape.
 */
function normalizeHrefPath(filePart: string): string {
  try {
    return decodeURI(filePart)
  } catch {
    return filePart
  }
}

/**
 * Tells whether a link target carries a scheme, such as `https:` or `mailto:`.
 *
 * @param href - The link's target.
 * @returns True for a link that leaves the repository.
 */
function isAbsoluteHref(href: string): boolean {
  return /^[a-z][a-z0-9+.-]*:/i.test(href)
}

/**
 * Tells whether a repository path is an image or a video the site serves itself.
 *
 * @param targetPath - A path in the source repository.
 * @returns True for a file with a media extension.
 */
function isMediaPath(targetPath: string): boolean {
  return MEDIA_EXTENSIONS.has(path.posix.extname(targetPath).toLowerCase())
}

/**
 * Turns the repository path of an image or a video into its path under the site's assets, from the
 * CMS's folder, so a file keeps its URL whether the package sits at the root or in packages/cms.
 *
 * @param targetPath - A media file's path in the source repository.
 * @param packageDir - The CMS's folder in the checkout.
 * @returns The path under public/docs-assets/cms and its route.
 */
function formatAssetPath(targetPath: string, packageDir: string): string {
  return packageDir ? path.posix.relative(packageDir, targetPath) : targetPath
}

/**
 * Lists the links of a page that stay in the repository, resolved against it.
 *
 * @param page - The source page.
 * @returns The relative links, in their order.
 */
function listRepositoryLinks(page: SourcePage): RepositoryLink[] {
  return listLinkTargets(page.markdown)
    .filter((href) => !isAbsoluteHref(href))
    .map((href) => splitHref(href, page))
}

/**
 * Lists the images and videos the pages point at, which the site copies.
 *
 * @param pages - Every page of the run.
 * @returns The repository paths of the media files, each once.
 */
function listMediaPaths(pages: SourcePage[]): string[] {
  return [
    ...new Set(
      pages.flatMap((page) =>
        listRepositoryLinks(page)
          .filter((link) => link.hasFile && isMediaPath(link.targetPath))
          .map((link) => link.targetPath)
      )
    ),
  ]
}

/**
 * Finds which of the files the pages link to exist in the source directory.
 *
 * @param sourceDir - The root of a mostrajs/mostra checkout.
 * @param pages - Every page of the run.
 * @returns The repository paths that exist; a path outside the repository never does.
 */
async function fetchExistingPaths(
  sourceDir: string,
  pages: SourcePage[]
): Promise<Set<string>> {
  const targetPaths = new Set(
    pages.flatMap((page) =>
      listRepositoryLinks(page)
        .filter((link) => link.hasFile)
        .map((link) => link.targetPath)
    )
  )

  const existing = await Promise.all(
    [...targetPaths].map(async (targetPath) => {
      if (targetPath === ".." || targetPath.startsWith("../")) return undefined
      try {
        await stat(path.join(sourceDir, targetPath))
        return targetPath
      } catch {
        return undefined
      }
    })
  )

  return new Set(existing.filter((targetPath) => targetPath !== undefined))
}

/**
 * Finds the links of a page that point at a file the repository does not have, or at a heading its
 * target page does not have.
 *
 * @param page - The source page.
 * @param pageIndex - Every page by its source path.
 * @param existingPaths - The linked repository paths that exist.
 * @returns One message per broken link, empty when every link resolves.
 */
function findBrokenLinks(
  page: SourcePage,
  pageIndex: PageIndex,
  existingPaths: Set<string>
): string[] {
  return listRepositoryLinks(page).flatMap((link) => {
    const target = pageIndex.get(link.targetPath)
    if (link.hasFile && !target && !existingPaths.has(link.targetPath)) {
      return [
        `${page.sourcePath}: "${link.href}" points at no file of the repository`,
      ]
    }
    if (target && link.anchor && !target.anchors.has(link.anchor)) {
      return [
        `${page.sourcePath}: "${link.href}" points at no heading of ${link.targetPath}`,
      ]
    }
    return []
  })
}

/**
 * Finds the HTML of a page the site does not carry over: an element or an attribute outside the
 * allowed lists, or a tag the sync cannot read.
 *
 * @param page - The source page.
 * @returns One message per problem, empty when every tag is carried over.
 */
function findHtmlProblems(page: SourcePage): string[] {
  return listProseLines(page.markdown).flatMap((prose) => {
    const tagProblems = [...prose.matchAll(HTML_TAG_PATTERN)]
      .map(parseHtmlTag)
      .filter((tag) => !tag.closing)
      .flatMap((tag) => [
        ...(HTML_ELEMENTS.has(tag.element.toLowerCase())
          ? []
          : [
              `${page.sourcePath}: <${tag.element}> is no HTML element the site renders; put it in a code span`,
            ]),
        ...tag.attributes
          .filter((attribute) => !HTML_ATTRIBUTES.has(attribute.name))
          .map(
            (attribute) =>
              `${page.sourcePath}: the ${attribute.name} attribute of <${tag.element}> is not carried to the site`
          ),
      ])
    const unreadable = prose
      .replace(HTML_TAG_PATTERN, "")
      .match(UNREADABLE_HTML_PATTERN)

    return unreadable
      ? [
          ...tagProblems,
          `${page.sourcePath}: "${unreadable[0]}" opens a tag the sync cannot read; quote its attribute values`,
        ]
      : tagProblems
  })
}

/**
 * Finds the files that would become the same route, such as `docs/guides.md` and
 * `docs/guides/index.md`.
 *
 * @param pages - Every page of the run.
 * @returns One message per shared route, empty when every route is unique.
 */
function findRouteCollisions(pages: SourcePage[]): string[] {
  const sourcePathsByRoute = new Map<string, string[]>()
  for (const page of pages) {
    const route = formatPageRoute(page.pagePath)
    sourcePathsByRoute.set(route, [
      ...(sourcePathsByRoute.get(route) ?? []),
      page.sourcePath,
    ])
  }

  return [...sourcePathsByRoute]
    .filter(([, sourcePaths]) => sourcePaths.length > 1)
    .map(
      ([route, sourcePaths]) =>
        `${sourcePaths.join(" and ")} would both become ${route}`
    )
}

/**
 * Turns a link of a source page into the link the site serves: a docs page becomes its route, an
 * image or a video its copy on the site, any other file of the repository its page on GitHub.
 *
 * @param href - The link's target as written in the source.
 * @param page - The page holding the link.
 * @param pageIndex - Every page by its source path.
 * @param source - Where the docs come from: the ref links to GitHub point at, and the CMS's folder.
 * @returns The target for the site.
 */
function prepareHref(
  href: string,
  page: SourcePage,
  pageIndex: PageIndex,
  source: DocsSource
): string {
  if (isAbsoluteHref(href)) return href

  const { targetPath, anchor, hasFile } = splitHref(href, page)
  if (!hasFile) return href
  if (isMediaPath(targetPath)) {
    return encodeURI(
      `${ASSETS_ROUTE}/${formatAssetPath(targetPath, source.packageDir)}`
    )
  }

  const suffix = anchor ? `#${anchor}` : ""
  const target = pageIndex.get(targetPath)
  return target
    ? `${target.route}${suffix}`
    : `${REPOSITORY_URL}/blob/${source.ref}/${encodeURI(targetPath)}${suffix}`
}

/**
 * Prepares an HTML tag for MDX: its attributes under their JSX names, its links rewritten, and a void
 * element self-closed.
 *
 * @param tag - A tag whose element and attributes are allowed.
 * @param mapHref - Turns a link target into the site's.
 * @returns The tag as JSX; empty for the closing tag of a void element.
 */
function prepareHtmlTag(
  tag: HtmlTag,
  mapHref: (href: string) => string
): string {
  const element = tag.element.toLowerCase()
  const isVoid = VOID_HTML_ELEMENTS.has(element)
  if (tag.closing) return isVoid ? "" : `</${element}>`

  const attributes = tag.attributes.map((attribute) => {
    const name = HTML_ATTRIBUTES.get(attribute.name) ?? attribute.name
    if (attribute.value === undefined) return ` ${name}`

    const value = !LINK_ATTRIBUTES.has(attribute.name)
      ? attribute.value
      : attribute.name === "srcset"
        ? splitSrcset(attribute.value)
            .map((candidate) =>
              [mapHref(candidate.url), candidate.descriptor]
                .filter((part) => part !== "")
                .join(" ")
            )
            .join(", ")
        : mapHref(attribute.value)
    return value.includes('"') ? ` ${name}='${value}'` : ` ${name}="${value}"`
  })

  return `<${element}${attributes.join("")}${tag.selfClosing || isVoid ? " /" : ""}>`
}

/**
 * Makes prose safe for MDX by escaping the characters it reads as JSX or expressions.
 *
 * @param text - Prose outside code.
 * @returns The text with `{`, `}` and `<` escaped.
 */
function sanitizeMdxProse(text: string): string {
  return text.replace(/[{}<]/g, (character) => `\\${character}`)
}

/**
 * Prepares one line outside a fenced block for MDX: rewrites its links, turns its HTML into JSX and
 * escapes its prose, leaving its code spans as they are.
 *
 * @param line - A Markdown line.
 * @param mapHref - Turns a link target into the site's.
 * @returns The line for the MDX page.
 */
function prepareLine(line: string, mapHref: (href: string) => string): string {
  const { prose: codeless, kept } = splitCodeSpans(line)
  const prose = codeless.replace(HTML_TAG_PATTERN, (...groups: string[]) => {
    kept.push(prepareHtmlTag(parseHtmlTag(groups), mapHref))
    return formatPlaceholder(kept.length - 1)
  })
  let result = ""
  let lastIndex = 0

  for (const match of prose.matchAll(LINK_PATTERN)) {
    result += sanitizeMdxProse(prose.slice(lastIndex, match.index))
    result += `${sanitizeMdxProse(match[1])}${mapHref(match[2])}${match[3]}`
    lastIndex = match.index + match[0].length
  }
  result += sanitizeMdxProse(prose.slice(lastIndex))

  return formatMaskedLine(result, kept)
}

/**
 * Formats a value as a JSX attribute expression, which carries any character a string literal could not.
 *
 * @param value - The value.
 * @returns The expression, such as `{"number"}`.
 */
function formatJsxValue(value: unknown): string {
  return `{${JSON.stringify(value)}}`
}

/**
 * Finds the end of the list that starts at a line: the first line after it that is not an item.
 *
 * @param lines - The page's lines.
 * @param start - The index of the list's first item.
 * @returns The index after the list's last item.
 */
function findListEnd(lines: MarkdownLine[], start: number): number {
  let end = start

  while (
    end < lines.length &&
    !lines[end].inFence &&
    LIST_ITEM_PATTERN.test(lines[end].text)
  ) {
    end++
  }

  return end
}

/**
 * Splits the type of a property from its flags: `string, optional` gives the type `string`.
 *
 * @param typeText - The text in the item's parentheses.
 * @returns The type, without code marks, and whether the property is optional or required.
 */
function splitPropertyType(typeText: string): {
  type?: string
  optional: boolean
  required: boolean
} {
  const parts = typeText.replaceAll("`", "").split(", ")
  const flag = parts.at(-1)
  const optional = flag === "optional"
  const required = flag === "required"
  const typeParts = optional || required ? parts.slice(0, -1) : parts
  const type = typeParts.join(", ")

  return { type: type || undefined, optional, required }
}

/**
 * Reads one item of a list of properties.
 *
 * @param match - The item's match of `PROPERTY_ITEM_PATTERN`.
 * @returns The item, with no children yet.
 */
function parsePropertyItem(match: RegExpMatchArray): PropertyItem {
  const [, , namesText, typeText, description = ""] = match
  const bolds = [...namesText.matchAll(BOLD_PATTERN)].map((bold) => bold[1])
  const names = bolds
    .filter((bold) => /^`[^`]+`$/.test(bold))
    .map((bold) => bold.slice(1, -1))
  const label = bolds.find((bold) => !/^`[^`]+`$/.test(bold))

  return {
    names,
    label,
    ...splitPropertyType(typeText ?? ""),
    description,
    children: [],
  }
}

/**
 * Reads a list as a list of properties: every item names a property in bold, and every item of the
 * first level gives its type in parentheses. Two spaces of indent nest an item.
 *
 * @param lines - The list's lines.
 * @returns The items of the first level, or undefined when the list is not a list of properties.
 */
function parsePropertyList(lines: MarkdownLine[]): PropertyItem[] | undefined {
  const items: PropertyItem[] = []
  const parents: PropertyItem[] = []

  for (const line of lines) {
    const match = line.text.match(PROPERTY_ITEM_PATTERN)
    if (!match) return undefined

    const depth = Math.floor(match[1].length / 2)
    if (depth === 0 && match[3] === undefined) return undefined
    if (depth > parents.length) return undefined

    const item = parsePropertyItem(match)
    parents.length = depth
    if (depth === 0) items.push(item)
    else parents[depth - 1].children.push(item)
    parents.push(item)
  }

  return items
}

/**
 * Formats a list of properties as the site's rows of properties.
 *
 * @param items - The items.
 * @param mapHref - Turns a link target into the site's.
 * @returns The lines of the MDX.
 */
function formatPropertyList(
  items: PropertyItem[],
  mapHref: (href: string) => string
): string[] {
  return [
    "<PropertyList>",
    ...items.flatMap((item) => formatProperty(item, mapHref)),
    "</PropertyList>",
  ]
}

/**
 * Formats one property as a row, with its description and the properties nested under it.
 *
 * @param item - The property.
 * @param mapHref - Turns a link target into the site's.
 * @returns The lines of the MDX.
 */
function formatProperty(
  item: PropertyItem,
  mapHref: (href: string) => string
): string[] {
  const attributes = [`names=${formatJsxValue(item.names)}`]
  if (item.label) attributes.push(`label=${formatJsxValue(item.label)}`)
  if (item.type) attributes.push(`type=${formatJsxValue(item.type)}`)
  if (item.optional) attributes.push("optional")
  if (item.required) attributes.push("required")

  const description = item.description
    ? ["", prepareLine(item.description, mapHref), ""]
    : []
  const children = item.children.length
    ? ["", ...formatPropertyList(item.children, mapHref), ""]
    : []

  return [
    `<Property ${attributes.join(" ")}>`,
    ...description,
    ...children,
    "</Property>",
  ]
}

/**
 * Finds the end of a status of a route's responses: the next status, the next part of the route, or
 * the end of the page.
 *
 * @param lines - The page's lines.
 * @param start - The index of the line after the status.
 * @returns The index after the status's last line.
 */
function findStatusEnd(lines: MarkdownLine[], start: number): number {
  let end = start

  while (end < lines.length) {
    const line = lines[end]
    const endsStatus =
      !line.inFence &&
      (STATUS_LINE_PATTERN.test(line.text) || PART_END_PATTERN.test(line.text))
    if (endsStatus) break
    end++
  }

  return end
}

/**
 * Prepares the body of a page for MDX, line by line, turning each GitHub alert into a callout.
 *
 * @param lines - The page's lines.
 * @param mapHref - Turns a link target into the site's.
 * @returns The lines of the MDX body.
 */
function prepareBody(
  lines: MarkdownLine[],
  mapHref: (href: string) => string
): string[] {
  const body: string[] = []
  let inResponses = false

  for (let index = 0; index < lines.length; index++) {
    const line = lines[index]

    if (!line.inFence && PART_END_PATTERN.test(line.text)) {
      inResponses = line.text === RESPONSES_LABEL
    }

    const status =
      inResponses && !line.inFence && line.text.match(STATUS_LINE_PATTERN)
    if (status) {
      const end = findStatusEnd(lines, index + 1)
      body.push(
        `<ApiResponse status=${formatJsxValue(status[1])}>`,
        "",
        ...prepareBody(lines.slice(index + 1, end), mapHref),
        "",
        "</ApiResponse>"
      )
      index = end - 1
      continue
    }

    // A list starts at an item of the first level.
    if (!line.inFence && line.text.startsWith("- ")) {
      const end = findListEnd(lines, index)
      const properties = parsePropertyList(lines.slice(index, end))
      if (properties) {
        body.push(...formatPropertyList(properties, mapHref))
        index = end - 1
        continue
      }
    }

    const alert = !line.inFence && line.text.match(ALERT_PATTERN)
    if (!alert) {
      body.push(line.inFence ? line.text : prepareLine(line.text, mapHref))
      continue
    }

    const quoted: string[] = []
    while (
      index + 1 < lines.length &&
      !lines[index + 1].inFence &&
      lines[index + 1].text.startsWith(">")
    ) {
      index++
      quoted.push(lines[index].text.replace(/^>\s?/, ""))
    }

    body.push(
      `<Callout type="${ALERT_CALLOUT_TYPES[alert[1]]}">`,
      "",
      ...prepareBody(listMarkdownLines(quoted.join("\n")), mapHref),
      "",
      "</Callout>"
    )
  }

  return body
}

/**
 * Tells whether a page documents routes: a line of it holds a method and a path alone, such as
 * `GET /store/cms/:collection`.
 *
 * @param lines - The page's lines.
 * @returns True for a page of routes.
 */
function isRoutesPage(lines: MarkdownLine[]): boolean {
  return lines.some(
    (line) => !line.inFence && ROUTE_LINE_PATTERN.test(line.text)
  )
}

/**
 * Splits a page's lines into sections, each from a heading to the next one. The lines before the
 * first heading are a section too.
 *
 * @param lines - The page's lines.
 * @returns The sections, in order.
 */
function splitSections(lines: MarkdownLine[]): MarkdownLine[][] {
  const sections: MarkdownLine[][] = [[]]

  for (const line of lines) {
    if (!line.inFence && HEADING_PATTERN.test(line.text)) sections.push([])
    sections[sections.length - 1].push(line)
  }

  return sections.filter((section) => section.length > 0)
}

/**
 * Splits a section into its text and its examples. An example is a run of code blocks with a tab,
 * such as `tab="JS SDK"`. The **Example** label is left out, as the column of examples names them.
 *
 * @param section - The section's lines.
 * @returns The text's lines, and each example's lines.
 */
function splitExamples(section: MarkdownLine[]): {
  text: MarkdownLine[]
  examples: MarkdownLine[][]
} {
  const text: MarkdownLine[] = []
  const examples: MarkdownLine[][] = []
  let lastBlockEnd = -1

  for (let index = 0; index < section.length; index++) {
    const line = section[index]
    if (!line.inFence && line.text === EXAMPLE_LABEL) continue
    if (!line.inFence || !TAB_FENCE_PATTERN.test(line.text)) {
      text.push(line)
      continue
    }

    let end = index + 1
    while (end < section.length && !isFenceLine(section[end].text)) end++
    const block = section.slice(index, end + 1)
    const followsBlock = section
      .slice(lastBlockEnd + 1, index)
      .every((between) => between.text.trim() === "")
    if (lastBlockEnd >= 0 && followsBlock)
      examples[examples.length - 1].push(...block)
    else examples.push(block)
    lastBlockEnd = end
    index = end
  }

  return { text, examples }
}

/**
 * Prepares the body of a page of routes: each section with examples puts its text in one column and
 * its examples in another, as an API reference does.
 *
 * @param lines - The page's lines.
 * @param mapHref - Turns a link target into the site's.
 * @returns The lines of the MDX body.
 */
function prepareRoutesBody(
  lines: MarkdownLine[],
  mapHref: (href: string) => string
): string[] {
  return splitSections(lines).flatMap((section) => {
    const [first, ...rest] = section
    const hasHeading = !first.inFence && HEADING_PATTERN.test(first.text)
    const heading = hasHeading ? [prepareLine(first.text, mapHref), ""] : []
    const { text, examples } = splitExamples(hasHeading ? rest : section)
    if (examples.length === 0)
      return [...heading, ...prepareBody(text, mapHref), ""]

    const exampleLines = examples.flatMap((example) => [
      "<div>",
      "",
      ...example.map((line) => line.text),
      "",
      "</div>",
    ])

    return [
      ...heading,
      "<ApiSection>",
      "<ApiSectionText>",
      "",
      ...prepareBody(text, mapHref),
      "",
      "</ApiSectionText>",
      "<ApiSectionExample>",
      ...exampleLines,
      "</ApiSectionExample>",
      "</ApiSection>",
      "",
    ]
  })
}

/**
 * Splits a page into the text of its H1 and its other lines.
 *
 * @param page - The source page.
 * @returns The H1's text, empty when there is none, and the remaining lines.
 */
function splitTitle(page: SourcePage): {
  heading: string
  lines: MarkdownLine[]
} {
  const lines: MarkdownLine[] = []
  let heading = ""

  for (const line of listMarkdownLines(page.markdown)) {
    if (!line.inFence && !heading && /^#\s+/.test(line.text)) {
      heading = formatPlainText(line.text.replace(/^#\s+/, ""))
      continue
    }
    lines.push(line)
  }

  return { heading, lines }
}

/**
 * Finds the first sentence of a page's first paragraph of prose, for its description.
 *
 * @param lines - The page's lines without its H1.
 * @returns The sentence as plain text, or undefined when the page opens with no prose.
 */
function findDescription(lines: MarkdownLine[]): string | undefined {
  const paragraph = lines
    .map((line) => line.text)
    .join("\n")
    .split(/\n\s*\n/)
    .map((block) => block.trim())
    .find(
      (block) =>
        block !== "" &&
        !/^(#|```|\||[-*] |\d+\. |>|<)/.test(block) &&
        !/^`[^`]*`$/.test(block)
    )
  if (!paragraph) return undefined

  const text = formatPlainText(paragraph.replace(/\s*\n\s*/g, " "))
  return text.match(/^.*?[.!?](?=\s|$)/)?.[0] ?? text
}

/**
 * Prepares the MDX file of a page: its front matter and its body.
 *
 * @param page - The source page.
 * @param pageIndex - Every page by its source path.
 * @param source - Where the docs come from.
 * @returns The content of the MDX file.
 */
function preparePageFile(
  page: SourcePage,
  pageIndex: PageIndex,
  source: DocsSource
): string {
  const { heading, lines } = splitTitle(page)
  const description = findDescription(lines)
  const mapHref = (href: string) => prepareHref(href, page, pageIndex, source)
  const routesPage = isRoutesPage(lines)
  const body = routesPage
    ? prepareRoutesBody(lines, mapHref)
    : prepareBody(lines, mapHref)

  const frontMatter = [
    "---",
    `title: ${JSON.stringify(heading)}`,
    ...(description ? [`description: ${JSON.stringify(description)}`] : []),
    `source: ${JSON.stringify(page.sourcePath)}`,
    "---",
  ]

  return `${[...frontMatter, ...body].join("\n").trimEnd()}\n`
}

/**
 * Finds what stops a page from being synced: a missing title, a broken link, or HTML the site does
 * not carry over.
 *
 * @param page - The source page.
 * @param pageIndex - Every page by its source path.
 * @param existingPaths - The linked repository paths that exist.
 * @returns One message per problem, empty when the page can be synced.
 */
function findPageProblems(
  page: SourcePage,
  pageIndex: PageIndex,
  existingPaths: Set<string>
): string[] {
  const missingTitle = !splitTitle(page).heading
  return [
    ...(missingTitle
      ? [`${page.sourcePath}: has no H1 to take the title from`]
      : []),
    ...findBrokenLinks(page, pageIndex, existingPaths),
    ...findHtmlProblems(page),
  ]
}

/**
 * Syncs the pages and the media they show, then reports the pages the sidebar does not name. Writes
 * nothing when a page has a problem.
 */
async function main(): Promise<void> {
  const source = await fetchSourceDir()

  try {
    const pages = await fetchSourcePages(source)
    const pageIndex = buildPageIndex(pages)
    const existingPaths = await fetchExistingPaths(source.dir, pages)
    const problems = [
      ...findRouteCollisions(pages),
      ...pages.flatMap((page) =>
        findPageProblems(page, pageIndex, existingPaths)
      ),
    ]

    if (problems.length > 0) {
      console.error(
        `sync-docs: ${problems.length} problem(s) in ${REPOSITORY_URL}@${source.ref}:`
      )
      for (const problem of problems) console.error(`  - ${problem}`)
      process.exitCode = 1
      return
    }

    await mkdir(OUTPUT_DIR, { recursive: true })
    for (const filePath of await readdir(OUTPUT_DIR, { recursive: true })) {
      if (filePath.endsWith(".mdx")) await rm(path.join(OUTPUT_DIR, filePath))
    }
    for (const page of pages) {
      const outputPath = path.join(OUTPUT_DIR, `${page.pagePath}.mdx`)
      await mkdir(path.dirname(outputPath), { recursive: true })
      await writeFile(outputPath, preparePageFile(page, pageIndex, source))
    }

    const mediaPaths = listMediaPaths(pages)
    await rm(ASSETS_DIR, { recursive: true, force: true })
    for (const mediaPath of mediaPaths) {
      const outputPath = path.join(
        ASSETS_DIR,
        formatAssetPath(mediaPath, source.packageDir)
      )
      await mkdir(path.dirname(outputPath), { recursive: true })
      await copyFile(path.join(source.dir, mediaPath), outputPath)
    }

    const unlisted = await fetchUnlistedPages(pages)
    if (unlisted.length > 0) {
      console.warn(
        `sync-docs: not named by a meta.json of content/docs/cms, so not in the sidebar: ${unlisted.join(", ")}`
      )
    }

    console.log(
      `sync-docs: ${pages.length} pages and ${mediaPaths.length} media files from ${REPOSITORY_URL}@${source.ref}`
    )
  } finally {
    await source.cleanup()
  }
}

await main()
