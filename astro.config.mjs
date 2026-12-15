// @ts-check
import { defineConfig } from "astro/config"
import tailwindcss from "@tailwindcss/vite"
import fumadocs from "@fumadocs/astro"

/**
 * Adds the page of all illustrations, `/preview/illustrations`, in `astro dev` only, so the built site
 * does not have it.
 *
 * @type {import("astro").AstroIntegration}
 */
const illustrationsPreview = {
  name: "illustrations-preview",
  hooks: {
    "astro:config:setup": ({ command, injectRoute }) => {
      if (command === "dev") {
        injectRoute({
          pattern: "/preview/illustrations",
          entrypoint: "./src/preview/illustrations.astro",
        })
      }
    },
  },
}

export default defineConfig({
  site: "https://mostrajs.com",
  // Each page is a file, docs/cms/fields.html, so that Cloudflare serves /docs/cms/fields as linked,
  // without redirecting it to a trailing slash.
  build: { format: "file" },
  integrations: [
    fumadocs({
      // Naming a collection replaces the default one, so the docs are listed too.
      collections: {
        docs: { dir: "content/docs" },
        tutorials: { dir: "content/tutorials" },
      },
      components: "./src/components/mdx.tsx",
      includeProcessedMarkdown: true,
    }),
    illustrationsPreview,
  ],
  vite: {
    plugins: [tailwindcss()],
  },
})
