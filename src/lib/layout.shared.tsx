import type { BaseLayoutProps } from "fumadocs-ui/layouts/shared"
import { appName, cmsDocsRoute, cmsRepository } from "./shared"

/**
 * Builds the options the home and docs layouts share: the site's name, the link to the docs, and the
 * GitHub link.
 *
 * @returns The shared layout options.
 */
export function baseOptions(): BaseLayoutProps {
  return {
    nav: {
      title: appName,
    },
    links: [{ text: "Docs", url: cmsDocsRoute, active: "nested-url" }],
    githubUrl: cmsRepository.url,
  }
}
