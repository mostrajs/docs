import type { APIRoute } from "astro"
import { buildOgImageResponse } from "@/components/og-image"
import { shareImageTagline } from "@/lib/shared"

export const prerender = true

export const GET: APIRoute = () =>
  buildOgImageResponse({
    title: "CMS for Medusa.js",
    description: shareImageTagline,
    screenshot: "src/assets/og/home-admin.png",
  })
