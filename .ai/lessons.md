# Lessons

This catalog indexes the focused lessons of this repository. Route the task first, then read only
records whose areas or topics match the work.

## How to use this catalog

1. Add every matching area: `site`, `docs-sync`, `tooling`.
2. Use topics to narrow cross-cutting concerns such as `fumadocs`, `astro` or `cloudflare`.
3. Open only the linked records that match; do not bulk-read `.ai/lessons/`.

Add a lesson as one kebab-case record in `.ai/lessons/` plus one row here. Hard safety and
workflow rules belong in `AGENTS.md`; a lesson carries the evidence, the failure mode, and the
durable rule.

## site

- [Astro drops the space between a link and the next line](lessons/astro-drops-the-space-between-a-link-and-the-next-line.md) - area:site; topic:astro,ui
- [A Fumadocs root folder takes no index page by itself](lessons/a-fumadocs-root-folder-takes-no-index-page-by-itself.md) - area:site; topic:fumadocs
- [Fumadocs menus open under the whole navigation](lessons/fumadocs-menus-open-under-the-whole-navigation.md) - area:site; module:site; topic:fumadocs,ui

## docs-sync

- [A change to the CMS docs map lands after the docs](lessons/a-change-to-the-cms-docs-map-lands-after-the-docs.md) - area:docs-sync; topic:cloudflare

## tooling

- [astro dev keeps entries parsed with an old schema](lessons/astro-dev-keeps-entries-parsed-with-an-old-schema.md) - area:tooling; module:site; topic:astro,tooling
- [yarn typecheck skips .astro files](lessons/yarn-typecheck-skips-astro-files.md) - area:tooling; topic:astro,tooling
