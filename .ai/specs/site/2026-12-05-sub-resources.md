# Resources: the blog, the tutorials, and the comparisons

**Date:** 2026-12-05
**Status:** review
**Area:** frontend
**Related:** [main-spec](./2026-12-05-main-spec.md)

## TLDR

The site shows what Mostra is and what it does, but nothing teaches a task from start to end, nothing
tells what changed and why, and nothing answers "why not Payload or Sanity". This sub-spec adds a
Resources menu, after Developers, with three sections (user, 2026-12-05):

- **Blog** at `/blog/<slug>` - releases, announcements, decisions, and opinion.
- **Tutorials** at `/tutorials/<slug>` - one task step by step, such as "How to build a blog with
  Mostra". Not "Guides", as the docs already have the User guide.
- **Compare** at `/compare/<tool>` - a page for each tool, kept up to date in place, with facts checked
  against the tool's docs, its version, and the date of the check (BRAND.md).

The main spec decides how each is built: the blog and the comparisons are MDX in Astro content
collections, rendered in `MarketingLayout`. The tutorials are MDX rendered by Fumadocs, as a source of
their own next to the docs.

## Open Questions

- Q1. **One sub-spec or three?** The blog, the tutorials, and the comparisons can each ship and roll back
  alone. Proposal: one sub-spec with a phase per section, as they share the menu and nothing else is
  large. The other way is three sub-specs, with the menu in the first.
- Q2. **What ships first in each section?** An empty section cannot go live. Proposal:
  - Blog: one post that introduces Mostra.
  - Tutorials: "How to build a blog with Mostra". The demo store has no blog models yet, so the
    tutorial builds them from scratch.
  - Compare: Payload and Sanity.
- Q3. **Does a section show in the menu before its first entry?** Proposal: no. The Resources menu lists
  only the sections that have at least one entry, and the menu itself shows once one section has one.
- Q4. **Does Resources have a page of its own, `/resources`, as Developers has `/developers`?**
  Proposal: no. Each section has its index page (`/blog`, `/tutorials`, `/compare`), and the menu's item
  only opens the dropdown, as Product does.
- Q5. **Do the blog's release posts repeat GitHub's release notes?** Proposal: a post only for a release
  worth a story, such as a new feature area. It links the release notes for the full list, so the
  changes keep one source.
- Q6. **Do the tutorials share the docs' search?** Proposal: yes, one search over the docs and the
  tutorials, with a tag for each, so a visitor who searches a task finds both.
- Q7. **Does the blog need an RSS feed, authors, and tags in the first version?** Proposal: an RSS feed
  and the author's name, no tags until the blog has about ten posts.

## Problem

- The Resources menu exists only in the main spec. The header has Product and Developers.
- The docs explain each feature on its own. Nothing walks a developer through building one thing, such as
  a blog, from the config to the storefront.
- The releases live only on GitHub. Nothing on the site says what changed, or why a decision was made.
- A developer who weighs Mostra against Payload or Sanity has no page that states the differences.

## Current State and Evidence

- `src/lib/navigation/constants/site-menus.ts` - the header's menus, Product and Developers, read by
  `site-header.astro` and its mobile panel.
- `src/content.config.ts` - two collections, `docs` and `meta`, both loaded by Fumadocs' loaders.
- `src/lib/source.ts` - one Fumadocs `loader` over the docs, under `/docs`.
- `src/pages/sitemap.xml.ts` and `src/pages/og/` - the sitemap and the share images, which each new page
  joins.
- [Payload's guides](https://payloadcms.com/posts/guides) and [blog](https://payloadcms.com/blog), read
  on 2026-12-05 - about 21 step-by-step guides and about 82 posts, both under "Resources".

## Target Behavior

To write after the answers to the Open Questions.

## Short Tracker

- `pending` - the answers to the Open Questions, then the full spec.

## Short Changelog

- 2026-12-05 - The skeleton, with its Open Questions.
