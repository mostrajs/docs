import type { APIRoute, GetStaticPaths, InferGetStaticPropsType } from "astro"
import { buildOgImageResponse, type OgImageProps } from "@/components/og-image"
import { shareImageTagline } from "@/lib/shared"
import { source } from "@/lib/source"

export const prerender = true

/** The illustration of a page that has none of its own below: a config, and the form it gives the Admin. */
const DEFAULT_ILLUSTRATION = "developers"

/** The illustrations of the pages whose subject one of the site's illustrations shows, by the page's slug. */
const ILLUSTRATIONS: Record<string, string> = {
  "cms/getting-started": "first-collection",
  "cms/models": "own-models",
  "cms/blocks": "pages",
  "cms/drafts": "publishing",
  "cms/relationships": "product-pages",
  "cms/store-api": "storefront",
  "cms/rich-text/rendering": "storefront",
  "cms/workflows": "workflow",
  "cms/events-and-hooks": "workflow",
  "cms/user-guide": "editing",
  "cms/user-guide/blocks": "editing",
  "cms/user-guide/documents": "first-publish",
  "cms/user-guide/media": "editing",
  "cms/user-guide/rich-text-editor": "editing",
}

/**
 * The texts an image shows in place of the page's own, by the page's slug: the overview's title says
 * nothing outside the docs, and the descriptions of the API pages are too long to stand beside a picture.
 */
const TEXTS: Record<string, Pick<OgImageProps, "title" | "description">> = {
  cms: { title: "Mostra CMS docs", description: shareImageTagline },
  "cms/store-api": {
    title: "Store API",
    description: "The routes that serve published documents to a storefront",
  },
  "cms/admin-api": {
    title: "Admin API",
    description: "The reference of the plugin's Admin routes",
  },
}

export const getStaticPaths = (() => {
  return source.getPages().map((page) => ({
    params: { slug: decodeURI(page.slugs.join("/")) || undefined },
    props: { page },
  }))
}) satisfies GetStaticPaths

export const GET: APIRoute<InferGetStaticPropsType<typeof getStaticPaths>> = ({
  props: { page },
}) => {
  const slug = page.slugs.join("/")
  const { title, description } = TEXTS[slug] ?? page.data

  return buildOgImageResponse({
    isDocs: true,
    title,
    description,
    illustration: ILLUSTRATIONS[slug] ?? DEFAULT_ILLUSTRATION,
  })
}
