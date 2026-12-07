import type { LayoutTab } from "fumadocs-ui/layouts/shared"
import { cmsDocsRoute } from "@/lib/shared"
import { tutorialsPage } from "@/lib/tutorials/constants/tutorials-page"

/**
 * The switcher over the sidebar of the docs and the tutorials, the same on every page of both. The layout
 * marks the last tab whose address the page is under, so the user guide stands after the CMS docs, which
 * its address starts with.
 */
export const docsTabs: LayoutTab[] = [
  { title: "CMS", description: "@mostrajs/cms", url: cmsDocsRoute },
  {
    title: "CMS user guide",
    description: "For the people who edit content",
    url: `${cmsDocsRoute}/user-guide`,
  },
  {
    title: tutorialsPage.title,
    description: "Build one thing, step by step",
    url: tutorialsPage.route,
  },
]
