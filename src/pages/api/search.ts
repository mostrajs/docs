import type { APIRoute } from "astro"
import { getBreadcrumbItems } from "fumadocs-core/breadcrumb"
import {
  type AdvancedIndex,
  createSearchAPI,
} from "fumadocs-core/search/server"
import { source, tutorialsSource } from "@/lib/source"

/**
 * Builds the search index of one source. A result shows its breadcrumbs, so they start with the section
 * the page is in, then name its group in the sidebar.
 *
 * @param pages - The docs or the tutorials.
 * @param section - The section's name, such as `Docs`.
 * @returns An index for each page.
 */
const buildIndexes = (
  pages: typeof source | typeof tutorialsSource,
  section: string
): Promise<AdvancedIndex[]> =>
  Promise.all(
    pages.getPages().map(async (page) => ({
      id: page.url,
      url: page.url,
      title: page.data.title,
      description: page.data.description,
      breadcrumbs: [
        section,
        ...getBreadcrumbItems(page.url, pages.getPageTree(), {
          includeSeparator: true,
        }).map((item) => String(item.name)),
      ],
      structuredData: await page.data.structuredData(),
    }))
  )

const server = createSearchAPI("advanced", {
  // https://docs.orama.com/docs/orama-js/supported-languages
  language: "english",
  indexes: async () => [
    ...(await buildIndexes(source, "Docs")),
    ...(await buildIndexes(tutorialsSource, "Tutorials")),
  ],
})

export const GET: APIRoute = () => server.staticGET()
