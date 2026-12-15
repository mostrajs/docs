import type { APIRoute } from "astro"
import { buildOgImageResponse } from "@/components/og-image"
import { tutorialsPage } from "@/lib/tutorials/constants/tutorials-page"

export const prerender = true

export const GET: APIRoute = () =>
  buildOgImageResponse({
    title: tutorialsPage.title,
    description: tutorialsPage.summary,
    illustration: "tutorial",
  })
