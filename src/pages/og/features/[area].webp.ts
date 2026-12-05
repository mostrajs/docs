import type { APIRoute, GetStaticPaths } from "astro"
import { buildOgImageResponse } from "@/components/og-image"
import { featureAreas } from "@/lib/features/constants/feature-areas"
import type { FeatureArea } from "@/lib/features/types/feature-area"

export const prerender = true

export const getStaticPaths = (() =>
  featureAreas.map((area) => ({
    params: { area: area.slug },
    props: { area },
  }))) satisfies GetStaticPaths

export const GET: APIRoute<{ area: FeatureArea }> = ({ props }) =>
  buildOgImageResponse({
    eyebrow: "Product",
    title: props.area.title,
    description: props.area.summary,
    screenshot: props.area.shareScreenshot,
  })
