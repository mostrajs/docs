import type { BaseLayoutProps } from "fumadocs-ui/layouts/shared"

/** The section a page of the Fumadocs layout is in, named over its sidebar: the docs or the tutorials. */
export type DocsSection = { title: string; url: string }

/**
 * Builds the options of the Fumadocs layout: the section's name over the sidebar, which opens the section's
 * first page. The site's header has the wordmark, the GitHub link and the theme, so the layout shows none.
 *
 * @param section - The section the page is in.
 * @returns The layout's options.
 */
export function baseOptions(section: DocsSection): BaseLayoutProps {
  return {
    nav: { title: section.title, url: section.url },
    themeSwitch: { enabled: false },
  }
}
