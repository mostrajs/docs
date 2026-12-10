# Resources: the tutorials, the blog, and the comparisons

**Date:** 2026-12-05
**Status:** active
**Task:** MOS-39
**Area:** frontend
**Related:** [main-spec](./2026-12-05-main-spec.md)

## TLDR

The site shows what Mostra is and what it does, but nothing teaches a task from start to end, nothing
tells what changed and why, and nothing answers "why not Payload or Sanity". This sub-spec adds a
Resources menu, after Developers, with three sections (user, 2026-12-05):

- **Tutorials** at `/tutorials/<slug>` - one task step by step, such as "How to build product pages with
  Mostra". Not "Guides", as the docs already have the User guide.
- **Blog** at `/blog/<slug>` - releases, announcements, decisions, and opinion.
- **Compare** at `/compare/<tool>` - a page for each tool, kept up to date in place, with facts checked
  against the tool's docs, its version, and the date of the check (BRAND.md).

They ship in that order. The tutorials come first, one for each use case: product pages, pages, and settings. Each takes
the code off its use case.

The main spec decides how each is built: the blog and the comparisons are MDX in Astro content
collections, rendered in `MarketingLayout`. The tutorials are MDX rendered by Fumadocs, as a source of
their own next to the docs.

## Decisions

User, 2026-12-07:

- **A use case shows, a tutorial builds.** The two never show the same thing:

  | | Use case | Tutorial |
  |---|---|---|
  | Question | What can I build with Mostra, and what do I gain? | How do I build it, step by step? |
  | Reader | Still chooses a CMS | Has chosen Mostra and has the editor open |
  | Holds | A clip, an example from the demo store, the editor's work in the Admin | The complete code and commands, what to expect after each step, common errors |
  | Code | None, not even a short config | All of it, ready to run |
  | Ends with | A link to its tutorial | A working result in the reader's project |

  The test for a text: if the reader has to do something on their computer, it belongs in a tutorial.
- **"How it works" leaves the use cases.** Its tabs with the model, the link, the config, and the storefront
  code become material for the tutorials. The other code on a use case leaves too, such as the config of
  "Blocks that know your store" on `/use-cases/pages`.
- **One sub-spec, a phase per section.** Phase 1 has its steps now. The other phases get theirs when they are
  next.
- **The order is tutorials, blog, Compare.** A use case ends with a link to its tutorial, so the tutorials come
  first. The first post can then link to one.
- **The first tutorial is "How to build product pages with Mostra".** It covers the specification and the SEO of a
  product. It has no blocks, as they need an area model and block models. The tutorial about pages teaches them.
- **The first post introduces Mostra, and the first comparisons are Payload and Sanity.**
- **A tutorial shows no code of one storefront.** Everyone can have their own frontend. The backend is complete, and the
  storefront's part is the requests to the Store API, with their answers and what to do with them. They use Medusa's JS
  SDK, which works in any JavaScript frontend. The reader starts from any Medusa project that runs.
- **The tutorials rely on the demo store,** `medusa-backend-demo`. The user tests each solution there while it is built,
  so a tutorial takes its code from there and needs no manual test or project of its own. The shortened code passes the
  type checks and `validateConfig`, and stays as close to the demo store's as it can. The demo store stays on its local
  development build of `@mostrajs/cms`.
- **The header and the footer are the same on every page,** the docs and the tutorials included. A tutorial keeps the
  docs' layout between them, with its sidebar, search, and table of contents.
- **Code leaves a use case when its tutorial goes live,** in the same change.
- **The Resources menu shows every section from the start.** A section without an entry says "Coming soon".
- **One search covers the docs and the tutorials.** Each result says which of the two it comes from.
- **The blog starts with an RSS feed and the author's name.** Tags wait until it has about ten posts.
- **The fix of Getting started gets no release of its own.** It is merged in mostrajs/mostra and goes out with the next
  release of `@mostrajs/cms`. There are at most two releases a week, unless something is urgent (`SDLC.md` of
  mostrajs/mostra).
- **A release gets a post only when it brings something larger,** such as a new feature area. The post links
  GitHub's release notes for the full list, so the changes keep one source.
- **A "Coming soon" item is text, not a link,** so no visitor opens an empty page.
- **There is no `/resources` page.** The menu's item only opens the dropdown, as Product does.
- **All three tutorials are in Phase 1,** one for each use case, before the blog and Compare. Their order is product
  pages, pages, and settings, as the settings name one of the pages as the homepage.
- **The use cases show the Admin only, with no screenshot of a storefront.**
- **The sidebar leads from the docs to the tutorials and back.** In the header, the user guide stays under Developers and
  the tutorials under Resources. Both open the same layout, so its sidebar offers all of it.
- **The public docs say nothing about how Mostra is developed.** That is in `CONTRIBUTING.md` of mostrajs/mostra.

## Problem

- The Resources menu exists only in the main spec. The header has Product and Developers.
- The docs explain each feature on its own. Nothing walks a developer through building one thing, such as
  product pages, from the model to the storefront.
- The use cases fill that gap halfway. "How it works" goes from the model to the storefront, but its code is
  shortened, so a reader cannot build from it.
- The releases live only on GitHub. Nothing on the site says what changed, or why a decision was made.
- A developer who weighs Mostra against Payload or Sanity has no page that states the differences.

## Current State and Evidence

- `src/pages/use-cases/pages.astro`, `product-pages.astro`, and `settings.astro` - each has the steps of
  "How it works" with code, drawn by `src/components/use-cases/how-it-works.astro`.
- `src/pages/use-cases/product-pages.astro` - its code sits in two places: the steps of "How it works", and the
  three examples of "Blocks under the product".
- `src/lib/navigation/constants/site-menus.ts` - the header's menus, Product and Developers, read by
  `site-header.astro` and its mobile panel. Every `NavLink` has a `url`, so a menu cannot show an item
  without a page.
- `src/content.config.ts` - two collections, `docs` and `meta`, both loaded by Fumadocs' loaders.
- `astro.config.mjs` - the Fumadocs integration runs on its default collection, `content/docs`. Its
  `collections` option takes more, each with a folder of its own. It replaces the default, so it has to list
  `docs` too (`@fumadocs/astro` 0.3.0).
- `src/lib/source.ts` - one Fumadocs `loader` over the docs, under `/docs`.
- `src/pages/api/search.ts` - the search index, built by `createFromSource`, which takes one loader.
  `createSearchAPI("advanced", { indexes })` takes pages from any number of them. The search dialog already
  shows the `breadcrumbs` of a result (`fumadocs-core` and `fumadocs-ui` 16.19.7). Only the docs have the search.
- `src/pages/[...path].ts` - serves the `.md` file of each docs page, `/llms.txt`, and `/llms-full.txt`. Each
  `llms()` writes the last two under the same paths, so two sources would collide there.
- `src/pages/sitemap.xml.ts` and `src/pages/og/` - the sitemap and the share images, which each new page
  joins.
- `scripts/sync-docs.ts` - checks the links inside the synced docs only. Nothing checks a link from another
  page of the site to the docs.
- `@mostrajs/cms` 0.3.0 accepts Medusa from 2.22.7 within 2.x.
- **A frontend can cache a product for good.** The demo store read the id of the product's page together with the
  product, with `cache: "force-cache"` and no `revalidate`, which Next.js 16.3.8 keeps with no time limit. A product
  opened before its page exists would stay without one. Since P1.1 the id has a request of its own.
- `@mostrajs/cms` 0.3.0, released on 2026-12-07 - the names that Mostra uses in a model start with `mostra_`, and
  `collectionColumns()` adds its columns. The code on the use cases already follows it.
- In `medusa-backend-demo`, the code to shorten: `content-product-page.ts`, `product-product-page.ts`,
  `api/middlewares.ts`, and `cms/config.ts` in the backend, and `getCmsProductPage` of `lib/data/cms.ts` in the
  storefront. The demo store runs Medusa 2.22.7 and a local build of `@mostrajs/cms`.
- **The store's product routes drop a field they do not list, without an error.** The id of a product's page needs
  `req.allowed` in a middleware on `/store/products*`, as `src/api/middlewares.ts` of the demo store has.
  The code on the use case leaves the middleware out.
- **Getting started does not work as written**, checked on 2026-12-07 on a new project with Medusa 2.22.7 and
  `@mostrajs/cms` 0.2.4. Its model sits in `src/modules/content/index.ts`, and Medusa reads models only from the
  files of `models/`. `db:generate content` answers "Skipped. No changes detected in your models.", no
  `content_page` table appears, and `/store/cms/page` answers 500. With the model in
  `models/content-page.ts`, the same commands create the table, and the Store API returns a published page. The page
  of 0.3.0 still has the model in `index.ts`. The check was not repeated on that version.
- [Payload's guides](https://payloadcms.com/posts/guides) and [blog](https://payloadcms.com/blog), read
  on 2026-12-05 - about 21 step-by-step guides and about 82 posts, both under "Resources".

- `src/components/docs.tsx` - the switcher over the sidebar's search lists the root folders of one source. The docs show
  CMS and CMS user guide. The tutorials have no root folder, so they show no switcher, and neither source links the
  other. `tabs` of the layout also takes a list of tabs that are in no page tree, each with a `url`, and marks the last
  one whose `url` the page is under (`fumadocs-ui` 16.19.7).

## Target Behavior

- The header and its mobile panel show Resources after Developers, with two columns. "Learn" has Tutorials and
  Blog. "Compare" has Mostra vs Payload and Mostra vs Sanity.
- An item whose page does not exist yet is text with a "Coming soon" label, and takes no keyboard focus.
- The footer has a Resources column with the pages that exist, and no "Coming soon" items.
- `/tutorials` lists the tutorials, each with its title and one sentence.
- `/tutorials/product-pages` takes a reader from a running Medusa project to a product page that editors fill in and the
  Store API returns, with its specification and SEO. It names the versions of Mostra and Medusa it is written for, and
  the date.
- A search in the docs or in a tutorial finds both, and each result starts with "Docs" or "Tutorials".
- The switcher over the sidebar's search has CMS, CMS user guide, and Tutorials on every page of the docs and the
  tutorials, and marks the one the page is in. Tutorials opens `/tutorials`.
- `/use-cases/product-pages` shows no code. Its own content ends with a link to its tutorial, and only the cards of
  the other use cases follow.
- `/tutorials/pages` and `/tutorials/settings` do the same for the other two use cases. `/use-cases/pages` and
  `/use-cases/settings` keep their code until then.

## Proposed Solution

### The tutorials

- **Content** - `content/tutorials/<slug>.mdx`, written in this repository. The frontmatter has Fumadocs' `title`
  and `description`, `heading`, and `writtenFor` with `cms`, `medusa`, and `date`, all required. `title` is the short
  name in the sidebar, the list, and the search, the same as the use case's. `heading` is the full title, on the page
  and in search engines.
- **Source** - `collections` in `astro.config.mjs` lists `docs` and `tutorials`, and `src/content.config.ts` gets the
  second one. A second `loader`, `tutorialsSource`, sits in `src/lib/source.ts`, under `tutorialsRoute`. The docs'
  `source` does not change.
- **Page** - `src/pages/tutorials/[slug].astro` renders the `Docs` island with the tutorials' own page tree. Its
  GitHub link opens the MDX file in mostrajs/docs.
- **Index** - `src/pages/tutorials/index.astro`, in the `product-page.astro` frame, with `link-card-grid.astro`.
- **Search** - `src/pages/api/search.ts` builds one index from both sources with `createSearchAPI`. The first
  breadcrumb is "Docs" or "Tutorials". The docs keep their groups after it, through Fumadocs'
  `getBreadcrumbItems`.
- **Switcher** - `docs.tsx` gives the layout one list of three tabs in place of the tabs of the page tree: CMS, CMS user
  guide, and Tutorials, each with a short description. The order matters, as the user guide's address is under that of
  CMS. A new package of Mostra adds its tab to the list.
- **Markdown files** - `src/pages/[...path].ts` also serves the `.md` file of each tutorial, which the page's copy
  button reads. `/llms.txt` and `/llms-full.txt` hold the docs, then the tutorials.

### The first tutorial

It uses the fields the use case shows, so the two share their screens: `region`, `altitude`, and `process`, then
`seo_title` and `seo_description`. After each step it says what the reader should see.

1. What you build, and what you need: a Medusa project that runs, with a product in it.
2. Install `@mostrajs/cms` in the backend.
3. Add the model in `src/modules/content/models/content-product-page.ts`, with a unique `product_id` and
   `collectionColumns()`, and the module's `index.ts`.
4. Link the product to its page with a read-only link.
5. Allow the link on the store's product routes, in `src/api/middlewares.ts`.
6. Write the config, with a tab for the product, the specification, and the SEO, and register it.
7. Create the tables. The reader should see a new migration file.
8. Fill in a product's page in the Admin and publish it.
9. Read the page from any storefront, with two requests of the JS SDK. The first reads the id of the product's page, and
   the second reads the page. The tutorial shows the answer of each.
10. Show it: the fields that are filled in next to the product's own, and the SEO in the page's title and description.
    This step has no code. It says to keep both requests out of a cache without a time limit.
11. Common errors: "Skipped. No changes detected in your models.", a page that is still a draft and answers 404, and a
    link that the product route does not allow.

A new file is shown in full. Of `medusa-config.ts`, the tutorial shows only the parts to add.

The text follows `codee-technical-writing`. It explains only what the task needs, and links the docs for the rest.

### The tutorials about pages and settings

Both follow the first one: the backend in full, the Admin, then the requests to the Store API, with no code of one
storefront. Their code comes from `medusa-backend-demo`. What each builds is a proposal until the user reads it:

- **"How to build pages from blocks with Mostra"**, at `/tutorials/pages` - a `page` collection with a title, a slug, and
  one area of blocks. It has two blocks, a hero and featured products, which picks a category with the built-in hook
  `mostra:product-categories`. It explains the area model, which the first tutorial leaves out. The reader gets a page
  by its slug, with its blocks in order, and reads `mostra_block_type` to choose a component for each.
- **"How to add site settings with Mostra"**, at `/tutorials/settings` - a singleton with the homepage and the default SEO.
  It builds on the pages of the second tutorial, and says so at the start. Picking the homepage needs an options hook in
  the Admin, as the demo store's `use-page-options.ts`. The reader gets the settings, then the page they name.

### The menu

`NavLink` stays a link. A new type next to it, `ComingSoonItem`, has a `text` and `status: "coming-soon"`, the
value `Feature` already uses. A menu's column takes both. `src/lib/navigation/constants/resource-links.ts` holds the
items of the two columns, and the footer takes the links from it.

### The use case

`/use-cases/product-pages` loses "How it works" and the code of "Blocks under the product". Its sections, in order:

1. The hero and the example cards, as today.
2. Two rows, each with a screenshot of the Admin: the form with its tabs, and the blocks under the product.
3. "Coming soon", as today.
4. The link to the tutorial, a new section. It reads a new field of `UseCase`, `tutorialUrl`.
5. "More to build with Mostra", as today.

The other two use cases change the same way with their tutorials: "How it works" and every other code block leave,
screenshots take their place, and the link to the tutorial comes before "More to build with Mostra". With the last one,
`how-it-works.astro` and `block-examples.ts` leave too, with the code tabs that only they used.

### Alternatives Considered

- **The tutorials inside the docs' source:** the sync owns `content/docs/cms/`, and the docs' sidebar would mix
  reference pages with tutorials. The main spec already gives them a source of their own.
- **The tutorials in `packages/cms/docs/`:** a correction would wait for a release of `@mostrajs/cms`.
- **The storefront of Medusa's DTC Starter:** the reader would see the result in a store, but the code fits only that
  storefront (user).

## Edge Cases and Failure Scenarios

| Scenario | Expected behavior | Verification |
|---|---|---|
| A tutorial has no `writtenFor` | The build fails and names the file | Remove it locally and run `yarn build` |
| A product has no page, or its page is a draft | The function of the tutorial returns `null`, and the storefront shows the product alone | The code, compared with the demo store's |
| A frontend caches the product before its page exists | The tutorial says which requests need a time limit | Read the text of step 10 |
| A visitor moves through the menu with the keyboard | The focus skips "Coming soon" items | By hand, in the header and the mobile panel |
| A tutorial and a docs page match the same search | Both show, each with its own first breadcrumb | Search "product" in `yarn preview` |

## Risks, Rollout, and Rollback

| Risk / failure scenario | Severity | Affected area | Mitigation | Residual risk |
|---|---|---|---|---|
| A release of Mostra or Medusa breaks the tutorial's code | high | the tutorials | The page names the versions it is written for, and the date | It stays broken until someone repeats the check |
| The tutorial misses a step that the demo store already has, such as a table or an import | medium | the tutorials | P1.2 compares the steps with the demo store's files | No one runs the tutorial from an empty project before it ships |
| The tutorial uses something that only the demo store's development build has | medium | the tutorials | P1.2 checks the tutorial against the code of the latest release | The release itself is not run |
| Shortening the code breaks something that works in the demo store | low | the tutorials | The type checks, `validateConfig`, and a comparison with the demo store's code | The short form itself is not run |
| The tutorial links Getting started while that page is still wrong | high | the first tutorial | The fix goes out with the next release, and Phase 1 is merged after it | None once released |
| A docs release renames a page or a heading a tutorial links | medium | the tutorials | Every link is opened before the merge | Nothing checks it later, as for the product pages today |
| "Coming soon" stays in the menu for months | low | the menu | The blog and Compare are the next phases | The user can remove an item in one line |

**Rollout:** a merge into `develop` deploys the site. Each phase is one pull request (user, 2026-12-07). In Phase 1, the
three tutorials, the menu, and the use cases without code go live together.

**Rollback:** roll back to the previous version in Cloudflare, then revert the pull request. No data changes.

## Dependencies

- The fix of Getting started in mostrajs/mostra, without a changeset, as it changes only the docs. The site syncs the
  docs from the latest release, so the fix shows there after the next one. It is a change of another
  repository, with its own approval.
- Three new screenshots of the demo store's Admin: the blocks of a product page, for P1.6, the featured products block,
  for P1.8, and the product page settings, for P1.10. The form with its tabs has one,
  `src/assets/features/customization-tabs.png`.

## Acceptance Criteria

- [ ] The code of each tutorial passes the type checks, and `validateConfig` accepts its config.
- [ ] Every new file of a tutorial is complete, and no code depends on one storefront.
- [ ] No use case has code, and each links its tutorial.
- [ ] The Resources menu works on a wide screen, on a phone, and with the keyboard.
- [ ] The switcher in the sidebar leads from any page of the docs to the tutorials, and back, on a wide screen and on a phone.
- [ ] One search finds the docs and the tutorials, and tells them apart.
- [ ] The tutorials are in the sitemap and `/llms.txt`, and each has a share image and a `.md` file.

## Phasing

### Phase 1 - The tutorials

**Goal:** a developer builds product pages, pages, and settings from the tutorials, and the use cases only show them.

**Prerequisites:** the release that carries the fix of Getting started, before the merge. The work itself does not wait
for it. The screenshots of "Dependencies", before P1.6, P1.8, and P1.10.

**Exit gate:** every acceptance criterion, and the validation gate of SDLC.md.

### Phase 2 - The blog

**Goal:** `/blog` with the post that introduces Mostra, its author, and an RSS feed. Blog becomes a link in the menu.

**Prerequisites:** Phase 1, as the post links the tutorial and the menu exists.

**Exit gate:** the post is live, a feed reader accepts the feed, and the validation gate passes.

### Phase 3 - Compare

**Goal:** `/compare/payload` and `/compare/sanity`, with an index at `/compare`. Both become links in the menu.

**Prerequisites:** Phase 1, for the menu.

**Exit gate:** every fact about the other tool has a source, its version, and the date of the check, and the
validation gate passes.

## Implementation Plan

`yarn typecheck` does not read `.astro` files
([lesson](../../lessons/yarn-typecheck-skips-astro-files.md)). Each step that changes one also checks by hand the
props, slugs, and keys it passes, and its report says so.

### Phase 1

1. **P1.1 - The tutorial's code, checked on the demo store**
   - **Outcome:** the code of the tutorial, taken from a store where it works.
   - **Areas:** `medusa-backend-demo`: `lib/data/cms.ts` and `products/[handle]/page.tsx` in the storefront. The user
     runs its installs and its apps.
   - **Changes:** the demo store reads the id of a product's page in a request of its own, as step 9 of the tutorial
     does. Its build of `@mostrajs/cms` does not change. Then shorten its code to the fields of "The first tutorial".
   - **Verification:** `validateConfig` accepts the shortened config with the shortened model, in a temporary unit test.
     All of the code passes a typecheck.

2. **P1.2 - The tutorials' source and page**
   - **Outcome:** `/tutorials/product-pages` renders the full tutorial.
   - **Areas:** `astro.config.mjs`, `src/content.config.ts`, `src/lib/source.ts`, `src/lib/shared.ts`,
     `src/pages/tutorials/[slug].astro`, `content/tutorials/product-pages.mdx`.
   - **Changes:** both collections in the config, the schema of the new one, the second loader, the page with the line
     of `writtenFor`, and the text with the code of P1.1.
   - **Verification:** `yarn build`, and the docs' pages are still in `dist/`. Compare each step with the demo store's
     files. `writtenFor` names the latest release of
     `@mostrajs/cms`, so check in the code of its tag that it has everything the tutorial uses. Open each link of the
     page.

3. **P1.3 - The index and the generated files**
   - **Outcome:** `/tutorials`, with the sitemap, the share images, and the Markdown files.
   - **Areas:** `src/pages/tutorials/index.astro`, `src/pages/sitemap.xml.ts`, `src/pages/og/tutorials.webp.ts`,
     `src/pages/og/tutorials/[slug].webp.ts`, `src/pages/[...path].ts`.
   - **Changes:** as "The tutorials" describes.
   - **Verification:** after `yarn build`, `dist/` has each file, and `/llms.txt` lists the docs and the tutorial.

4. **P1.4 - One search**
   - **Outcome:** the search finds the docs and the tutorials.
   - **Areas:** `src/pages/api/search.ts`.
   - **Changes:** `createSearchAPI` over both sources, with the first breadcrumb of each.
   - **Verification:** in `yarn preview`, search "product" from a docs page and from the tutorial.

5. **P1.5 - The Resources menu**
   - **Outcome:** the menu in the header, the mobile panel, and the footer.
   - **Areas:** `src/lib/navigation/types/coming-soon-item.ts`, `src/lib/navigation/types/site-menu.ts`,
     `src/lib/navigation/constants/resource-links.ts`, `src/lib/navigation/constants/site-menus.ts`,
     `src/components/coming-soon-label.astro`, `src/components/site-header.astro`, `src/components/site-footer.astro`.
   - **Changes:** as "The menu" describes. The footer's grid takes a fourth column. The header and the footer move to
     `Layout.astro`, so the docs and the tutorials have them too, and `global.css` lets the whole page scroll there.
   - **Verification:** by hand at phone and desktop width, in both themes, and with the keyboard.

6. **P1.6 - The product pages use case without code**
   - **Outcome:** `/use-cases/product-pages` shows the editor's work and links the tutorial.
   - **Areas:** `src/pages/use-cases/product-pages.astro`, `src/lib/use-cases/types/use-case.ts`,
     `src/lib/use-cases/constants/use-cases.ts`, `src/assets/use-cases/`.
   - **Changes:** as "The use case" describes.
   - **Verification:** the page has no code block, and `yarn lint`, `yarn typecheck`, `yarn format:check`, and
     `yarn build` pass.

7. **P1.7 - The tutorial about pages**
   - **Outcome:** `/tutorials/pages`, with code that passes its checks.
   - **Areas:** `content/tutorials/pages.mdx`, `content/tutorials/meta.json`. The code comes from `content-page.ts`,
     `content-area.ts`, `content-block-hero.ts`, `content-block-featured-products.ts`, and `cms/config.ts` of the demo
     store.
   - **Changes:** as "The tutorials about pages and settings" describes.
   - **Verification:** the checks of P1.1 and P1.2, and the function that reads a page runs against the demo store.

8. **P1.8 - The pages use case without code**
   - **Outcome:** `/use-cases/pages` shows the editor's work and links the tutorial.
   - **Areas:** `src/pages/use-cases/pages.astro`, `src/lib/use-cases/constants/use-cases.ts`,
     `src/lib/use-cases/constants/block-examples.ts`, `src/assets/use-cases/`.
   - **Changes:** as "The use case" describes. `block-examples.ts` leaves, as only this page reads it.
   - **Verification:** as P1.6.

9. **P1.9 - The tutorial about settings**
   - **Outcome:** `/tutorials/settings`, with code that passes its checks.
   - **Areas:** `content/tutorials/settings.mdx`, `content/tutorials/meta.json`. The code comes from
     `content-site-settings.ts`, `cms/config.ts`, `use-page-options.ts`, and `cms-extensions.ts` of the demo store.
   - **Changes:** as "The tutorials about pages and settings" describes.
   - **Verification:** as P1.7, with the function that reads the homepage.

10. **P1.10 - The settings use case without code**
    - **Outcome:** `/use-cases/settings` shows the editor's work and links the tutorial.
    - **Areas:** `src/pages/use-cases/settings.astro`, `src/lib/use-cases/constants/use-cases.ts`,
      `src/components/use-cases/how-it-works.astro`, `src/assets/use-cases/`.
    - **Changes:** as "The use case" describes. `how-it-works.astro` leaves, as no page uses it any more.
    - **Verification:** as P1.6, and no use case has a code block.

11. **P1.11 - One switcher for the docs and the tutorials**
    - **Outcome:** the sidebar leads from the docs and the user guide to the tutorials, and back.
    - **Areas:** `src/components/docs.tsx`, `src/lib/navigation/constants/`.
    - **Changes:** as "Switcher" in "The tutorials" describes.
    - **Verification:** by hand at phone and desktop width, and with the keyboard. On `/docs/cms/models`,
      `/docs/cms/user-guide/blocks`, and `/tutorials/pages`, the switcher marks the right tab and opens the other two.

## Short Tracker

- `pending` - the next release of `@mostrajs/cms`, which carries the fix of Getting started. The fix is merged
  ([mostrajs/mostra#50](https://github.com/mostrajs/mostra/pull/50)).
- `done` - the three screenshots of the Admin, for P1.6, P1.8, and P1.10, in `media-generator/output/`.
- `done` - Phase 1 / P1.1: the demo store's fix is committed, and the shortened code passes its checks.
- `done` - Phase 1 / P1.2 to P1.5: the first tutorial, the index, the generated files, the search, the Resources menu, and
  the shared header and footer.
- `done` - Phase 1 / P1.6, P1.8, and P1.10: the three use cases without code, each with a link to its tutorial.
- `done` - Phase 1 / P1.7 and P1.9: the tutorials about pages and settings. Their code passes the type
  checks and `validateConfig`, and their functions run against the demo store.
- `done` - Phase 1 / P1.11: one switcher for the docs and the tutorials.
- `done` - the docs' sidebar without Development and Tests. Their text moves to `CONTRIBUTING.md` of
  mostrajs/mostra ([mostrajs/mostra#51](https://github.com/mostrajs/mostra/pull/51)), and the pages leave the site with the next release of `@mostrajs/cms`.

## Short Changelog

- 2026-12-07 - Development and Tests leave the docs' sidebar (user).
- 2026-12-07 - P1.6, P1.8, P1.10, and P1.11 are done. The user read the tutorials. The merge waits for the
  release of `@mostrajs/cms`.
- 2026-12-07 - The use cases show no storefront, only the Admin (user). The three screenshots are taken.
- 2026-12-07 - P1.11 added: the sidebar leads from the docs to the tutorials and back (user).
- 2026-12-07 - The site's container is 1280px wide, as on medusajs.com (user). A tutorial has a short `title` for the
  sidebar and a full `heading`. P1.7 and P1.9 are done.
- 2026-12-07 - The tutorials about pages and settings move from Phase 4 to Phase 1, as P1.7 to P1.10. The
  whole phase is one pull request (user).
- 2026-12-07 - The docs and the tutorials get the site's header and footer (user).
- 2026-12-07 - A tutorial shows no code of the starter's storefront, as everyone can have their own frontend. It ends
  with the requests to the Store API (user).
- 2026-12-07 - A tutorial relies on the demo store, where the user already tests each solution, and gets no manual test
  of its own (user). P1.1 is done.
- 2026-12-07 - Approved with its three assumptions, now decisions, and P1.1 started (user).
- 2026-12-07 - The fix of Getting started waits for the next release, with none of its own (user).
- 2026-12-07 - The tutorials are checked on the demo store, not on a new project. It stays on its development build
  of `@mostrajs/cms` (user).
- 2026-12-07 - Corrected after a review. The tutorial reads a product's page past the starter's cache and follows
  `@mostrajs/cms` 0.3.0. The use case has its order of sections, and Phase 4 is two pull requests (user).
- 2026-12-07 - The Open Questions are answered (user), and the spec is written in full. The tutorials ship first. The
  menu shows every section from the start, against the proposal. Getting started turned out not to create its table.
- 2026-12-07 - A use case shows no code, and a tutorial holds all of it (user). Q2 proposes product pages as the
  first tutorial. Q8 to Q10 added.
- 2026-12-05 - The skeleton, with its Open Questions.
