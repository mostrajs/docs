import type { APIRoute, GetStaticPaths, InferGetStaticPropsType } from "astro"
import { buildOgImageResponse } from "@/components/og-image"
import { cmsDocsRoute, shareImageTagline } from "@/lib/shared"
import { source } from "@/lib/source"

export const prerender = true

export const getStaticPaths = (() => {
  return source.getPages().map((page) => ({
    params: { slug: decodeURI(page.slugs.join("/")) || undefined },
    props: { page },
  }))
}) satisfies GetStaticPaths

export const GET: APIRoute<InferGetStaticPropsType<typeof getStaticPaths>> = ({
  props: { page },
}) =>
  buildOgImageResponse({
    eyebrow: "Documentation",
    title: page.data.title,
    // The overview's description is the README's opening sentence, with the Medusa version: its image
    // takes the home page's line instead, as the overview is as often shared as the home page.
    description:
      page.url === cmsDocsRoute ? shareImageTagline : page.data.description,
  })
