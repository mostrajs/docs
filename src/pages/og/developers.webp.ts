import type { APIRoute } from "astro"
import { buildOgImageResponse } from "@/components/og-image"
import { developersPage } from "@/lib/developers/constants/developers-page"

export const prerender = true

export const GET: APIRoute = () =>
  buildOgImageResponse({
    title: developersPage.title,
    description: developersPage.summary,
    illustration: "developers",
  })
