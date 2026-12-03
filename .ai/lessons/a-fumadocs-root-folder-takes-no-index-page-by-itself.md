---
{"title": "A Fumadocs root folder takes no index page by itself", "modules": [], "areas": ["site"], "topics": ["fumadocs"]}
---

# A Fumadocs root folder takes no index page by itself

A folder of `content/docs/` takes its `index.mdx` as its own page: the sidebar shows the folder as a link
to it, and the page is not listed again among the folder's children. A folder whose `meta.json` sets
`"root": true`, which Fumadocs shows as a tab of its own, does not. The page tree builder in
`fumadocs-core` picks the index page with `meta.pagesIndex || (meta.root ?? isGlobalRoot ? undefined :
"index")`, so a root folder has no index unless its `meta.json` names one.

The CMS user guide is such a folder, `content/docs/cms/user-guide/`, a tab beside the CMS docs. Its
`meta.json` lists `"index"` first in `pages`. Without it, the guide's first page is missing from the
tab, while the sync still builds it.

List `"index"` in the `pages` of every `meta.json` that sets `"root": true`.
