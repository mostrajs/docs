import type { APIRoute, GetStaticPaths, InferGetStaticPropsType } from "astro"
import { buildOgImageResponse } from "@/components/og-image"
import { tutorialsSource } from "@/lib/source"

export const prerender = true

/** The illustration of what each tutorial builds, by the tutorial's slug. */
const ILLUSTRATIONS: Record<string, string> = {
  pages: "build-page",
  "product-pages": "first-publish",
  settings: "default-seo",
}

export const getStaticPaths = (() =>
  tutorialsSource.getPages().map((page) => ({
    params: { slug: page.slugs.join("/") },
    props: { page },
  }))) satisfies GetStaticPaths

export const GET: APIRoute<InferGetStaticPropsType<typeof getStaticPaths>> = ({
  props: { page },
}) =>
  buildOgImageResponse({
    eyebrow: "Tutorial",
    title: page.data.heading,
    description: page.data.description,
    illustration: ILLUSTRATIONS[page.slugs.join("/")],
  })
