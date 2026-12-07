import type { APIRoute, GetStaticPaths } from "astro"
import { docsLlms, tutorialsLlms } from "@/lib/source"

export const prerender = true

/** The docs' files, then the tutorials'. Both have `/llms.txt` and `/llms-full.txt`. */
const sources = [docsLlms, tutorialsLlms]

export const getStaticPaths = (async () => {
  const files = await Promise.all(sources.map((source) => source.files()))
  return [...new Set(files.flat())].map((path) => ({
    params: { path: decodeURI(path.slice(1)) },
  }))
}) satisfies GetStaticPaths

export const GET: APIRoute = async ({ params }) => {
  const responses = await Promise.all(
    sources.map((source) => source.serve(`/${params.path}`))
  )
  const found = responses.filter((response) => response !== undefined)
  const texts = await Promise.all(found.map((response) => response.text()))

  // A file both sources have is one file on the site, with the docs first.
  return new Response(texts.join("\n\n"), { headers: found[0].headers })
}
