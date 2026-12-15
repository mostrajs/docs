import { cmsDocsRoute } from "@/lib/shared"

const userGuideRoute = `${cmsDocsRoute}/user-guide`

/**
 * Writes the title of a docs page for the browser's tab, search engines, and link previews, where the page
 * stands alone. It names the docs or the user guide, as both have pages such as "Media" and "Blocks". The
 * first page of each takes that name alone.
 *
 * @param page - The page's address and its title.
 * @returns The title, such as "Fields | Mostra CMS docs".
 */
export function formatDocsTitle(page: { url: string; title: string }): string {
  const isUserGuide =
    page.url === userGuideRoute || page.url.startsWith(`${userGuideRoute}/`)
  const section = isUserGuide
    ? { name: "Mostra CMS user guide", url: userGuideRoute }
    : { name: "Mostra CMS docs", url: cmsDocsRoute }

  return page.url === section.url
    ? section.name
    : `${page.title} | ${section.name}`
}
