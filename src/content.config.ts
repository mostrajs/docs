import { defineCollection } from "astro:content"
import { z } from "astro/zod"
import { metaLoader, pageLoader } from "@fumadocs/astro/loaders"
import { pageSchema } from "fumadocs-core/source/schema"

export const collections = {
  docs: defineCollection({
    loader: pageLoader(),
    // `source` is the file in mostrajs/cms a synced page comes from, for its "Edit on GitHub" link.
    schema: pageSchema.extend({ source: z.string().optional() }),
  }),
  meta: defineCollection({ loader: metaLoader() }),
  tutorials: defineCollection({
    loader: pageLoader("tutorials"),
    // `title` is the short name the sidebar, the list and the search show, the same as its use case's.
    // `heading` is the full title, on the page and in search engines. `writtenFor` is the versions the code
    // is for and the day it was written. `buildsOn` is the slug of the tutorial whose project this one needs.
    schema: pageSchema.extend({
      heading: z.string(),
      description: z.string(),
      buildsOn: z.string().optional(),
      writtenFor: z.object({
        cms: z.string(),
        medusa: z.string(),
        date: z.coerce.date(),
      }),
    }),
  }),
  tutorialsMeta: defineCollection({ loader: metaLoader("tutorials") }),
}
