import { getCollection } from "astro:content"
import { llms, loader } from "fumadocs-core/source"
import { toFumadocsSource } from "@fumadocs/astro/source"
import { docsRoute, tutorialsRoute } from "./shared"

export const source = loader({
  source: toFumadocsSource(
    await getCollection("docs"),
    await getCollection("meta")
  ),
  baseUrl: docsRoute,
})

/** The tutorials, written in this repository, with a sidebar of their own. */
export const tutorialsSource = loader({
  source: toFumadocsSource(
    await getCollection("tutorials"),
    await getCollection("tutorialsMeta")
  ),
  baseUrl: tutorialsRoute,
})

/** The tag of a tutorial's illustration, which Markdown cannot show, with the empty line after it. */
const TUTORIAL_RESULT_TAG = /<TutorialResult [^>]*\/>\n*/g

/**
 * Renders a page as Markdown, under its title and address.
 *
 * @param page - A page of the docs or of the tutorials.
 * @returns The page's Markdown.
 */
const renderPage = async (page: {
  url: string
  data: {
    title?: string
    getText: (type: "raw" | "processed") => Promise<string>
  }
}): Promise<string> => `# ${page.data.title} (${page.url})

${(await page.data.getText("processed")).replace(TUTORIAL_RESULT_TAG, "")}`

export const docsLlms = llms(source, { renderPage })

export const tutorialsLlms = llms(tutorialsSource, { renderPage })
