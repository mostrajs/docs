---
{"title": "A change to the CMS docs map lands after the docs", "modules": [], "areas": ["docs-sync"], "topics": ["cloudflare"]}
---

# A change to the CMS docs map lands after the docs

The site builds the CMS docs from `develop` of mostrajs/mostra (`scripts/sync-docs.ts`). Two things in
this repository depend on what that branch holds: the sync, which decides which files become which
pages, and the `meta.json` files, which list the pages of the sidebar. When mostrajs/mostra changes its
docs map, such as new pages, folders, or where the Overview comes from, the two repositories have to
land in a fixed order.

A push to `develop` of mostrajs/mostra that changes `packages/cms/docs/` starts a Cloudflare build of
this site (`.github/workflows/docs-site.yml` there, its `DOCS_DEPLOY_HOOK` step). That build runs this
repository's `develop` as it is, against the new docs:

- **This repository merged first.** The next build syncs the old docs with the new sync and sidebar.
  Pages the sidebar names do not exist yet, and a page the new sync expects, such as `docs/index.md`
  for the Overview, is missing.
- **The docs first, this repository after.** The build the docs start runs the old sync on the new
  docs, and fails when they break what it expects. The old sync made both the README and a new
  `docs/index.md` the Overview, two pages of one route, which stops the sync. Cloudflare keeps the
  previous version, so the site stays as it was. The merge of this repository's PR then builds the new
  docs with the new sync.

Merge the docs change into `develop` of mostrajs/mostra, then merge the matching change here. Run the
sync against that branch before the merge, `node scripts/sync-docs.ts`, and against docs not merged yet
with `CMS_DOCS_DIR=<path to mostrajs/mostra>`.
