import type { APIRoute, GetStaticPaths, InferGetStaticPropsType } from "astro"
import { buildOgImageResponse } from "@/components/og-image"
import { tutorialsSource } from "@/lib/source"

export const prerender = true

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
  })
