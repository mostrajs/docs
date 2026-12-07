---
{"title": "A change to the CMS docs map lands after its release", "modules": [], "areas": ["docs-sync"], "topics": ["cloudflare"]}
---

# A change to the CMS docs map lands after its release

The site builds the CMS docs from the latest release tag of mostrajs/cms (`scripts/sync-docs.ts`), not
from its `develop`. Two things in this repository depend on what that tag holds: the sync, which
decides which files become which pages, and the `meta.json` files, which list the pages of the
sidebar. When mostrajs/cms changes its docs map, such as new pages, folders, or where the Overview
comes from, the two repositories have to land in a fixed order.

The release workflow of mostrajs/cms starts a Cloudflare build of this site once it publishes
(`.github/workflows/release.yml`, its `DOCS_DEPLOY_HOOK` step). That build runs this repository's
`develop` as it is, against the new tag:

- **This repository merged first.** The next build syncs the old tag with the new sync and sidebar.
  Pages the sidebar names do not exist yet, and a page the new sync expects, such as `docs/index.md`
  for the Overview, is missing.
- **The release first, this repository after.** The build the release starts runs the old sync on the
  new docs, and fails when they break what it expects. The old sync made both the README and a new
  `docs/index.md` the Overview, two pages of one route, which stops the sync. Cloudflare keeps the
  previous version, so the site stays as it was. The merge of this repository's PR then builds the new
  docs with the new sync.

Merge the docs change into mostrajs/cms, let its release publish, then merge the matching change here.
Run the sync against the release tag before that merge, `node scripts/sync-docs.ts`, and against an
unreleased branch with `CMS_DOCS_DIR=<path to mostrajs/cms>`.
