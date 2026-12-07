---
{"title": "astro dev keeps entries parsed with an old schema", "modules": ["site"], "areas": ["tooling"], "topics": ["astro", "tooling"]}
---

# astro dev keeps entries parsed with an old schema

The tutorials got a new required frontmatter field, `heading`, while `yarn dev` was running. The schema in
`src/content.config.ts` and the MDX files changed in the same second. From then on, every tutorial had
`undefined` in its `<title>` and an empty `h1` in `yarn dev`, while `yarn build` was correct.

`.astro/data-store.json`, the content cache of `yarn dev`, held both entries without `heading`, next to the
digest of the new `content.config.ts`. Astro reads an entry again only when the digest of its file changes, and
clears the cache only when the digest of the config changes. Both already matched, so neither a reload nor a
restart would have read the files again. The build keeps its own cache, in `node_modules/.astro/`.

Rule: when a field is `undefined` in `yarn dev` and right in `yarn build`, the cache is stale and the code is
not at fault. Change the content of the entry's file, or stop `yarn dev`, delete `.astro/data-store.json`, and
start it again. Do not add a fallback for the field, as the schema already requires it.
