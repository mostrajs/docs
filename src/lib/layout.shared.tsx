import type { BaseLayoutProps } from "fumadocs-ui/layouts/shared"
import { MostraWordmark } from "@/components/mostra-wordmark"
import { cmsRepository } from "./shared"

/**
 * Builds the options of the docs' Fumadocs layout: the Mostra wordmark, which leads to the home page,
 * and the GitHub link. The product's pages draw their own header, `site-header.astro`.
 *
 * @returns The docs' layout options.
 */
export function baseOptions(): BaseLayoutProps {
  return {
    nav: {
      title: <MostraWordmark />,
    },
    githubUrl: cmsRepository.url,
  }
}
