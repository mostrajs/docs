import type { BaseLayoutProps } from "fumadocs-ui/layouts/shared"
import { MostraWordmark } from "@/components/mostra-wordmark"
import { cmsDocsRoute, cmsRepository } from "./shared"

/**
 * Builds the options the home and docs layouts share: the Mostra wordmark, the link to the docs, and
 * the GitHub link.
 *
 * @returns The shared layout options.
 */
export function baseOptions(): BaseLayoutProps {
  return {
    nav: {
      title: <MostraWordmark />,
    },
    links: [{ text: "Docs", url: cmsDocsRoute, active: "nested-url" }],
    githubUrl: cmsRepository.url,
  }
}
