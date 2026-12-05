import type { APIRoute } from "astro"
import { buildOgImageResponse } from "@/components/og-image"

export const prerender = true

export const GET: APIRoute = () =>
  buildOgImageResponse({
    title: "Features",
    description: "Everything Mostra does today, and what comes soon",
    screenshot: "src/assets/home/feature-blocks.png",
  })
