import type { APIRoute } from "astro"
import { buildOgImageResponse } from "@/components/og-image"

export const prerender = true

export const GET: APIRoute = () =>
  buildOgImageResponse({
    title: "CMS for Medusa.js",
    // The hero's heading, without the Medusa version that the meta description keeps for search.
    description: "Content for your Medusa store, kept in your Medusa project.",
    screenshot: "src/assets/og/home-admin.png",
  })
