# Move the site to Cloudflare

**Date:** 2026-12-07
**Status:** active
**Task:** MOS-54
**Area:** tooling
**Related:** [main-spec](./2026-12-05-main-spec.md)

> Folder: `.ai/specs/site/`

## TLDR

mostrajs.com moves from Netlify to Cloudflare Workers, as static files on the free plan. Netlify has paused
production deploys until about 2 January 2027, because the team's credits are used up. Its remaining
credits only keep the sites online.

The site is first checked on a temporary `workers.dev` address. Then the domain switches, the release hook in
mostrajs/mostra follows, and Netlify goes.

## Problem

- **Nothing new reaches the site.** PR #29, with the `0.3.0` names in the examples, is merged and not
  deployed. The same holds for every later merge and for the docs of the next `@mostrajs/cms` release.
- **The site can go offline.** On 2026-12-07 the team had 27.8 of 30 operational credits, which expire on
  2 January 2027. If they run out sooner, every site of the team shows "Site not available".
- **It would happen again.** The free plan gives 300 credits a month, and a production deploy costs 15. That
  is 20 deploys at most, before any traffic. `develop` had about 29 merges between 2026-11-26 and
  2026-12-07.
- The user does not want to pay for hosting now (user, 2026-12-07).

## Current State and Evidence

### In the repository

- `netlify.toml` - runs `yarn build`, publishes `dist`, sets Node 24, and redirects `/docs` to `/docs/cms`
  with a 301.
- `astro.config.mjs` - static output with no adapter. `build.format: "file"` makes each page a file, such as
  `docs/cms/models.html`.
- `src/layouts/Layout.astro` - adds the Cloudflare Web Analytics script only when Netlify's `CONTEXT` is
  `production`.
- `scripts/sync-docs.ts` - clones the latest release of mostrajs/mostra during the build, so the build needs
  git and network access.
- `dist/` - 326 files, 36 MB in total, the largest about 1.3 MB. All videos are under `/videos/`.
- `.github/workflows/release.yml` in mostrajs/mostra - sends a POST to the secret `NETLIFY_BUILD_HOOK` after
  a release of `@mostrajs/cms`.

### DNS on 2026-12-07

Cloudflare already serves the zone, so the nameservers do not change.

| Record | Value | After the move |
|---|---|---|
| `mostrajs.com` A | `75.2.60.5` (Netlify) | Created by Cloudflare for the Worker |
| `www` CNAME | `mostrajs.netlify.app` | A `192.0.2.1`, proxied, with a redirect rule |
| MX | `mx1`, `mx2`, `mx3.mail.ovh.net` | Unchanged |
| TXT | SPF and Google site verification | Unchanged |

### Cloudflare's free plan, read on 2026-12-07

- [Build limits](https://developers.cloudflare.com/workers/ci-cd/builds/limits-and-pricing/) - 3,000 build
  minutes a month, one build at a time, 20 minutes per build. The whole CI run of this repository takes about
  one minute.
- [Static files](https://developers.cloudflare.com/workers/static-assets/billing-and-limitations/) - requests
  are free and unlimited. The [limits](https://developers.cloudflare.com/workers/platform/limits/) are 20,000
  files and 25 MiB per file. The 25 MiB limit is for one file, not for the whole site.
- [Build image](https://developers.cloudflare.com/workers/ci-cd/builds/build-image/) - Node 24 by default, and
  the Yarn version comes from `packageManager` in `package.json`.
- [Range requests](https://developers.cloudflare.com/workers/static-assets/billing-and-limitations/#range-requests) -
  static files always come back whole, with a 200. Cloudflare names Safari's video playback as a client that
  needs ranges, and gives a small Worker script as the fix.
- [HTML handling](https://developers.cloudflare.com/workers/static-assets/routing/advanced/html-handling/) -
  `/file` serves `file.html`. `/file/` and `/file.html` redirect to `/file` with a 307.
- [Custom domains](https://developers.cloudflare.com/workers/configuration/routing/custom-domains/) -
  Cloudflare creates the DNS record and the certificate.

### The first build on Cloudflare, 2026-12-07

The user connected the repository as a Worker named `docs`, before `wrangler.jsonc` existed.
The Worker is in the account that holds the `mostrajs.com` zone, which the domain switch needs, and preview
builds are off (user, 2026-12-07).

- **The build passed** - Node 24.22.1, Yarn 4.19.0, the docs of `@mostrajs/cms@0.3.0`, and 42 pages. It took
  about two minutes with the setup, so 3,000 minutes are enough for over 1,000 builds a month.
- **The deploy failed** - without a config file, `wrangler` tried to set up the project by itself and to add
  the `@astrojs/cloudflare` adapter. A static site does not need the adapter. With `wrangler.jsonc` in the
  repository, this setup does not run.
- **Yarn refused `wrangler` 4.171.1** - the version was an hour old, and Yarn's `npmMinimalAgeGate` blocks
  packages younger than one day. Version 4.171.0, from 2026-12-03, passes.

## Target Behavior

- A merge into `develop` builds the site and publishes it. A pull request gets no preview, as today.
- A release of `@mostrajs/cms` rebuilds the site.
- A failed build leaves the published site as it was.
- Mail on the domain works as before.
- Every address in the table below answers as described:

| Address | Netlify today | Cloudflare |
|---|---|---|
| `/`, `/docs/cms`, `/docs/cms/models` | 200 | 200 |
| `/docs` | 301 to `/docs/cms` | 301 to `/docs/cms` |
| `/docs/cms/`, `/docs/cms/models/` | 301 to the address without the slash | 307 to the address without the slash |
| `/docs/cms/models.html` | 200 | 307 to `/docs/cms/models` |
| `/docs/cms/models.md`, `/llms.txt`, `/sitemap.xml` | 200 | 200 |
| An unknown address | 404 | 404 with the site's `404.html` |
| A video with a `Range` header | 206 | 206 |
| `www.mostrajs.com` | 301 to `mostrajs.com` | 301 to `mostrajs.com` |

The 307 is fixed by Cloudflare. It is acceptable, because the site links to addresses without a slash and
each page names its canonical address.

## Proposed Solution

One Worker, `docs`, serves `dist/`. Workers Builds, Cloudflare's CI, is connected to `mostrajs/docs`
and runs `yarn build`, then `npx wrangler deploy`.

### `wrangler.jsonc`

```jsonc
{
  "$schema": "node_modules/wrangler/config-schema.json",
  "name": "docs",
  "main": "src/worker/worker.ts",
  "compatibility_date": "2026-12-07",
  "workers_dev": true,
  "preview_urls": false,
  "assets": {
    "directory": "./dist",
    "binding": "ASSETS",
    "html_handling": "auto-trailing-slash",
    "not_found_handling": "404-page",
    "run_worker_first": ["/videos/*"]
  }
}
```

The domain is added in the dashboard, so that no deploy can take it over before the check. Phase 3 records it
in this file.

### The video script

`src/worker/worker.ts` runs first for `/videos/*` only. It reads the file through `env.ASSETS` and answers by
the request:

| Request | Answer |
|---|---|
| No `Range` header | The file as `env.ASSETS` returns it |
| One valid range: `bytes=0-99`, `bytes=100-`, or `bytes=-100` | 206 with those bytes, `Content-Range`, and `Accept-Ranges` |
| A range that starts past the end of the file | 416 with `Content-Range: bytes */<size>` |
| Several ranges, a malformed range, or an `If-Range` that does not match the `ETag` | 200 with the whole file |

The script passes any other request to `env.ASSETS` unchanged. Cloudflare can run it for an address that
matches no file, and the visitor still has to get `404.html`.

### Redirects and analytics

- **`public/_redirects`** - holds `/docs /docs/cms 301` and `/docs/ /docs/cms 301`. Netlify reads the same
  format, so the file works on both hosts during the move.
- **`Layout.astro`** - loads the analytics when `CONTEXT` is `production` or `WORKERS_CI_BRANCH` is
  `develop`. Phase 3 removes the Netlify half.

### Alternatives Considered

- **Cloudflare Pages:** needs no `wrangler.jsonc`, and gives 500 builds a month. Cloudflare now tells new
  static sites to start with Workers. Pages also defaults to Node 22. Its docs do not mention range requests,
  and one test on a Pages site returned a 200 for a CSS file. It would probably need the same video script.
- **Wait for January on Netlify:** free, but nothing is published for almost four weeks, and 20 deploys a
  month are too few.
- **Pay for Netlify:** rejected (user, 2026-12-07).
- **Fewer deploys on Netlify:** merging in batches saves credits, but a release of the docs would still wait
  for them.

## Contracts

- **Public addresses** - the table in "Target Behavior".
- **Release hook** - a Cloudflare deploy hook for `develop`, a secret URL that takes a POST. mostrajs/mostra
  keeps it in the secret `DOCS_DEPLOY_HOOK`, a name that does not depend on the host. It never goes into a
  repository.
- **Data** - none. The site stores nothing.

## Edge Cases and Failure Scenarios

| Scenario | Expected behavior | Verification |
|---|---|---|
| The docs sync fails during a build | The build stops and the last version stays live | Workers Builds shows the failed build, and the site answers as before |
| Two merges land close together | The second build waits for the first | The build list in the dashboard |
| The release hook fails | The release step fails after the package is published | Start the build by hand in Cloudflare |
| The video script passes 100,000 runs in a day | Videos answer 429 and the pages keep working. A page shows the video's poster | The Worker's metrics |
| An address is written in capital letters | 404, because Cloudflare matches the exact case | Accepted, as the site links in lower case |

## Risks, Rollout, and Rollback

| Risk / failure scenario | Severity | Affected area | Mitigation | Residual risk |
|---|---|---|---|---|
| Netlify takes the sites offline before the switch | high | the whole site | Do phases 1 and 2 in December, and open the live site only when needed | Other Codee sites on the team stay exposed |
| The site is unreachable between removing the old record and adding the new one | medium | the whole site | Add the domain right after removing the record, at a quiet hour | A few minutes, longer where DNS is cached |
| A mail record is changed by mistake | high | mail on the domain | Export the zone first, and touch only the apex A and `www` records | None once compared with the export |
| Videos do not play in Safari | medium | the home page and the use cases | The video script, checked in Safari before the switch | None once checked |
| Cloudflare adds its own analytics script next to the site's | low | visit counts | Set Web Analytics to "Enable with JS Snippet installation" | None once checked |
| The old host is gone when a rollback is needed | medium | the rollback | Delete the Netlify site only after every check passes on the domain | No way back to Netlify. An earlier version in Cloudflare can still be restored |

**Rollout:** the repository builds on both hosts first. The domain switches only after every check passes on
the `workers.dev` address.

**Rollback:**

- **A broken deploy** - roll back to an earlier version in Cloudflare, then fix it in a pull request.
- **A failed move** - no longer possible to undo, as the user deleted the Netlify site after the checks passed on
  `mostrajs.com` (user, 2026-12-07).

## Dependencies

- Access to the settings of the `mostrajs` GitHub organization.
- `wrangler` as a dev dependency. Without it, each build downloads the newest version, and a new major version
  could break a deploy (user, 2026-12-07).
- The user's approval for the change in mostrajs/mostra.

## Acceptance Criteria

- [x] `mostrajs.com` is served by Cloudflare and shows the `mostra_` names on `/use-cases/pages`.
- [x] Every address in "Target Behavior" answers as the table says.
- [ ] The videos play in Safari on macOS and on iOS.
- [ ] Search in the docs finds a page.
- [ ] Each page has one analytics script, and a visit shows in Web Analytics.
- [x] A merge into `develop` is published with no manual step.
- [ ] The release hook starts a build.
- [x] The MX and TXT records equal the ones read before the switch.
- [x] No file outside `.ai/specs/` names Netlify, except `yarn.lock`.

## Phasing

### Phase 1 - The site runs on a temporary address

**Goal:** Cloudflare builds and serves the site on `workers.dev`. `mostrajs.com` does not change.

**Prerequisites:** None.

**Exit gate:** every check of P1.4 passes.

### Phase 2 - The domain switches

**Goal:** visitors of `mostrajs.com` get the site from Cloudflare.

**Prerequisites:** Phase 1.

**Exit gate:** the checks of P1.4 pass on `mostrajs.com`, and the mail records are unchanged.

### Phase 3 - The release hook moves and Netlify goes

**Goal:** a release rebuilds the site on Cloudflare, and nothing depends on Netlify.

**Prerequisites:** Phase 2. P3.1 should land before the next release of `@mostrajs/cms`.

**Exit gate:** all acceptance criteria are met.

## Implementation Plan

### Phase 1

1. **P1.1 - The repository builds for both hosts**
   - **Outcome:** one commit works on Netlify and on Cloudflare.
   - **Areas:** `wrangler.jsonc`, `public/_redirects`, `src/layouts/Layout.astro`, `package.json`, `.gitignore`
   - **Changes:** add the two files, extend the analytics condition, add `wrangler` 4.171.0 to `devDependencies`,
     and ignore `.wrangler/`. The user runs `yarn install`. `netlify.toml` stays.
   - **Verification:** the gate of `SDLC.md`. `dist/_redirects` exists. A build with
     `WORKERS_CI_BRANCH=develop` has the analytics script, and a plain build does not.

2. **P1.2 - The video script**
   - **Outcome:** a video answers a range request with a 206.
   - **Areas:** `src/worker/worker.ts`
   - **Changes:** the script of "The video script".
   - **Verification:** `yarn lint` and `yarn typecheck` here. Each row of its table with `curl` in P1.4.

3. **P1.3 - The project on Cloudflare** (the user, in the dashboard)
   - **Outcome:** the site is live on `docs.dark-meadow-226e.workers.dev`.
   - **Areas:** Cloudflare, **Workers & Pages**
   - **Changes:** the Worker `docs` is connected to `mostrajs/docs`, with the branch `develop`, the build command
     `yarn run build`, and the deploy command `npx wrangler deploy`. Preview builds are off. What is left is to
     merge the pull request of P1.1 and P1.2, which starts a build.
   - **Verification:** the build log ends with a successful deploy and shows no automatic setup.

4. **P1.4 - The check on the temporary address**
   - **Outcome:** proof that the site can take the domain.
   - **Areas:** the `workers.dev` address
   - **Changes:** none.
   - **Verification:** `curl` for each address in "Target Behavior" except `www`, and for each row of the
     video table. The user checks the videos in Safari on macOS and on iOS, the theme, and the docs search.

### Phase 2

1. **P2.1 - The domain** (the user, in the dashboard)
   - **Outcome:** `mostrajs.com` points at the Worker.
   - **Areas:** the DNS of `mostrajs.com`, the Worker's **Domains & Routes**
   - **Changes:** export the zone. Delete the apex A record, and add `mostrajs.com` as a Custom Domain at once.
   - **Verification:** the checks of P1.4 on `mostrajs.com`. `dig` shows the same MX and TXT records.

2. **P2.2 - The `www` address** (the user, in the dashboard)
   - **Outcome:** `www.mostrajs.com` redirects to `mostrajs.com`.
   - **Areas:** the DNS of `mostrajs.com`, the redirect rules
   - **Changes:** replace the `www` CNAME with a proxied A record `192.0.2.1`. Add a 301 redirect to
     `https://mostrajs.com` that keeps the path and the query.
   - **Verification:** `curl -I https://www.mostrajs.com/docs/cms` returns a 301 to the same path.

3. **P2.3 - Analytics and Netlify's builds** (the user, in both dashboards)
   - **Outcome:** visits are counted once, and Netlify uses no credits on builds of this site.
   - **Areas:** Cloudflare Web Analytics, the build settings of the Netlify site
   - **Changes:** set Web Analytics to the manual snippet. The builds in Netlify ended with the site (P3.3).
   - **Verification:** the source of a live page has one analytics script.

### Phase 3

1. **P3.1 - The release hook**
   - **Outcome:** a release of `@mostrajs/cms` rebuilds the site on Cloudflare.
   - **Areas:** Cloudflare **Deploy Hooks**, the secrets and `.github/workflows/release.yml` of mostrajs/mostra
   - **Changes:** the user creates a hook for `develop` and saves its URL as `DOCS_DEPLOY_HOOK`. A pull request
     in mostrajs/mostra changes the step and its comment to the new secret.
   - **Verification:** the user sends one POST to the hook, and a build starts. The next release confirms the
     step.

2. **P3.2 - Netlify leaves the repository**
   - **Outcome:** the repository describes Cloudflare only.
   - **Areas:** `netlify.toml`, `wrangler.jsonc`, `src/layouts/Layout.astro`, `astro.config.mjs`, `README.md`,
     `SDLC.md`, `AGENTS.md`, `CODE_REVIEW.md`, `.gitignore`, `.ai/lessons.md`, `.ai/lessons/`,
     `.ai/agentic.config.json`, `sub-resources`
   - **Changes:** delete `netlify.toml` and the Netlify half of the analytics condition. Record the domain in
     `wrangler.jsonc` as a route with `custom_domain: true`, and set `workers_dev` to `false`. Rewrite the
     deploy and rollback parts of `SDLC.md`. Rename the lesson topic `netlify` to `cloudflare`.
   - **Verification:** the gate of `SDLC.md`. `git grep -i netlify` finds only specs and `yarn.lock`. After the
     merge, `mostrajs.com` answers and the `workers.dev` address does not.

3. **P3.3 - Netlify goes** (the user)
   - **Outcome:** one host.
   - **Areas:** the Netlify site, the secrets of mostrajs/mostra
   - **Changes:** delete the site `mostrajs` in Netlify and the secret `NETLIFY_BUILD_HOOK`.
   - **Verification:** `mostrajs.com` answers, and the secret is not in the list.

## Short Tracker

- `done` - Phase 1, except the check of the videos in Safari
- `done` - Phase 2 / P2.1 and P2.2: `mostrajs.com` and `www.mostrajs.com` answer from Cloudflare
- `in_progress` - Phase 3 / P3.1 and P3.2: the pull requests in mostrajs/mostra and in this repository
- `pending` - Phase 3 / P3.1: one build started by the release hook
- `pending` - Checks by the user: the videos in Safari, the docs search, and a visit in Web Analytics
- `done` - Phase 3 / P3.3: the Netlify site and its secret are deleted

## Short Changelog

- 2026-12-07 - The domain switched, and the Netlify site is deleted at once instead of after two weeks (user).
- 2026-12-07 - Approved, with `wrangler` as a dev dependency, and phase 1 started (user).
- 2026-12-07 - Workers, as the user connected the repository as the Worker `docs`. The build passed, and the
  deploy waits for `wrangler.jsonc`.
- 2026-12-07 - Spec opened (user).
