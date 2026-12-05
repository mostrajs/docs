# The home page, the feature pages, and the use cases, told as a product

**Date:** 2026-12-05
**Status:** active
**Area:** frontend
**Related:** [main-spec](./2026-12-05-main-spec.md)

## TLDR

A visitor has to understand what Mostra is from the home page, what it does from the feature pages, and
what to build with it from the use cases. The site presents Mostra as a product that completes Medusa,
never as a plugin.

This sub-spec gives the site more product content, on the pattern of Payload's and Sanity's sites:

- **Features** - a page `/features` with every feature by area: what works today, and what comes soon,
  marked "Coming soon". It replaces the roadmap page.
- **Feature pages** - a screenshot under the header, more sections from the demo store, each with a docs
  link, and the area's features at the end.
- **Use cases** - a page for each thing you build with Mostra: Pages, Product pages, and Settings first.
- **Home page** - the install command in the hero, the use cases under it, the path from the config to
  the Admin and on to the Store API, and the areas with screenshots.
- **Roadmap** - it leaves the site. The footer links the roadmap the user keeps on GitHub.

## Problem

- The home page explains Mostra in a hero and a code panel, then sends the visitor to four text cards.
  Nothing on it says what to build with Mostra.
- The feature pages hold one to three sections each, and the Fields page holds only the field types.
- The roadmap is a second list of the product next to the feature pages, with its own links and lines.
  The user wants one place that shows the product, today and soon.
- The site calls Mostra a plugin in five files, though the user presents it as a product.

## Decisions

The user decided these on 2026-12-05:

- **Use cases, not case studies** - a use case is a kind of thing you build, as on Payload's site. A case
  study is the story of a named customer's project, and joins the site when Mostra can show its
  customers' projects.
- **Pages first** - Pages is the foundation of the use cases. The first are Pages, Product pages, and
  Settings. A blog comes later, as the demo store has no blog models yet.
- **Product pages is a use case, not a feature** - a page for each Medusa product is something you
  build, so it leaves `/features` and gets a use-case page (user, 2026-12-05). The coming "Content on
  product and category pages" leaves `/features` too, and the Product pages use case names it as
  coming soon.
- **A page for each use case** - under `/use-cases/<slug>`.
- **Install command in the hero** - `npm install @mostrajs/cms` with the switch of package managers that
  Get started has.
- **Features replace the roadmap** - `/features` lists every feature by area, today's and the coming
  ones, each shown for what it is. `/roadmap`, its cards, its links, and the "Coming next" lines leave.
- **Roadmap on GitHub** - the footer's "Roadmap" links the roadmap the user creates on GitHub.
- **A product, not a plugin** - the site never calls Mostra a plugin. It is a product that completes
  Medusa.js. The docs keep the word only where the setup needs it, such as `plugins` in
  `medusa-config.ts`.
- **No FAQ, no customer proof** - neither Payload's nor Sanity's pages have an FAQ. Mostra has no
  customer logos, numbers, or quotes it can show yet, and BRAND.md allows only true and checkable
  numbers.
- **One framework, two layouts** - the site stays in Astro. The product's pages get a layout of their
  own, and Fumadocs keeps the docs. This comes first (user).
- **Ready-made fields for Medusa's data** - Mostra will ship a set of option hooks and field components
  for the Medusa data we judge important, such as products and categories, so a project picks them in a
  field's config with no code of its own. A project still registers its own with `defineOptionsHook`
  and `defineFieldComponent` for what the set lacks. Today each project writes them all, as the demo's
  `use-product-options.ts` does. The work needs a spec in mostrajs/cms (user, 2026-12-05).
- **Areas by purpose** - the features are grouped by who uses them and why, as Sanity groups its own,
  since the site speaks to editors and leads as much as to developers: Editing (`/features/editing`),
  Publishing (`/features/publishing`), Customization (`/features/customization`), and Storefront. Fields
  and Admin leave as areas, as everything happens in the Admin (user, 2026-12-05).
- **No copy of Mercur** - Payload and Sanity are references for the layout only.

## Current State and Evidence

- [sub-site-structure](./ended/2026-12-05-sub-site-structure.md) - the pages, the menus, and the
  branch this work builds on. Its walk through `yarn build` and `yarn preview`, its copy review, and its
  commits move here.
- `src/pages/index.astro` - the home page: hero, trust strip, why Medusa, code to Admin, the four area
  cards, get started, and community.
- `src/pages/features/` - Editing has three rows and a card. Fields has the field types. Admin has two
  rows and two cards. Storefront has the Admin to storefront section and a card.
- `src/components/product-page.astro` - the frame of an area page and of `/developers`. It draws the
  "Coming next" line of an area from `listRoadmapItems`.
- `src/lib/roadmap/` - the eight roadmap cards, their type, and `listRoadmapItems`. `src/pages/roadmap.astro`,
  `src/components/roadmap/roadmap-card.astro`, and `src/pages/og/roadmap.webp.ts` draw them.
- `src/lib/layout.shared.tsx` - the Product menu's "Coming next" column and `roadmapLink`, which the
  navigation and the docs' sidebar show.
- `src/components/home/copy-command.tsx` - the install command with its package managers and its copy
  button, an island that Get started uses.
- `src/components/features/admin-to-storefront.astro` - the Store API request for the homepage and its
  answer, as two code panels.
- The demo's config, `medusa-backend-demo/apps/backend/src/cms/config.ts` - the collections `page`,
  `site_settings` (a singleton that names the homepage and holds the default SEO), `product_page`, and
  `product_settings`.
- `medusa-backend-demo/.marketing/formats/` - compositions the site does not use yet, such as
  `home-add-block-highlight`, `home-editor-to-sections`, `pages-search-highlight`,
  `product-pages-filter`, `draft-to-pending-changes`, `coffee-seo-highlight`,
  `coffee-specification-to-brewing`, `cms-pages-create-zoom`, and `cms-settings-seo-highlight`.
- The site's text calls Mostra a plugin in `get-started.astro`, `code-to-admin.astro`,
  `field-types.astro`, `developers.astro`, and `storefront.astro`.
- `node_modules/fumadocs-ui/dist/layouts/home/slots/header.js` (fumadocs-ui 16.19.7) - every `menu`
  opens in one shared positioner anchored to the whole list of links and as wide as it, so a menu's
  panel cannot start under its own item.
- `node_modules/fumadocs-ui/dist/provider/base.js` - `RootProvider` wraps the docs in `next-themes`'
  `ThemeProvider` with `attribute: "class"`, `defaultTheme: "system"`, and `enableSystem`, which store
  the choice under `theme` in `localStorage`.
- [Payload's site](https://payloadcms.com), read on 2026-12-05 - use-case cards with screenshots under
  the hero, each opening a page of its own. A feature page is a series of sections, each with a
  heading, one to three sentences, a screenshot or code, and "Read Docs", then a grid of feature cards
  linked to the docs. The roadmap is a link to GitHub Discussions.
- [Sanity's site](https://www.sanity.io), read on 2026-12-05 - the Studio page ends on a grid of 28
  features in four groups, each linked to the docs. Its [commerce page](https://www.sanity.io/ecommerce)
  walks through four numbered stages.

## Target Behavior

Every text below is a draft. The user reviews it at the end of each phase.

### Features

`/features` has the title "Features | Mostra" and shows "Features" as its `h1`, one sentence, then a
section per area. Each section has the area's title as an `h2`, a link to the area's page, and a grid of
feature cards (user, 2026-12-05):

- **A feature that works today** - its title, one line, a list of what it lets you do, and "Read the
  docs". A capability of today has a check. A coming one has muted text and a "Coming soon" label, and
  its package when it is not `@mostrajs/cms`.
- **A feature that comes as a whole** - a dashed border, a "Coming soon" label, its title, and one line,
  with no docs link.

Every feature and capability has an anchor of its own, `/features#<slug>`. One capability is one thing
we plan, even when several ship together. A card's title says what you get, and a capability says what
you can do or see, in plain words and not the names of the code (user, 2026-12-05). The capabilities'
wording is in `features.ts`.

| Area | Feature | Today | Coming soon |
|---|---|---|---|
| Editing | Page builder | areas of blocks, blocks inside blocks, block types in your config | |
| Editing | Rich text editor | Markdown shortcuts, Markdown view, full screen, drag to reorder, text formats and rules | Blocks inside rich text |
| Editing | Images and files | upload, file types for each field, your own provider | Media library (`@mostrajs/media`) |
| Editing | Content lists | filters and sorting, search, a page or a drawer | Your own components in tables, Choose the columns, Thumbnails, Filter by a linked document |
| Publishing | Drafts, publishing, and history | drafts, publish and unpublish, discard changes, version history, edit conflicts | Draft preview, Autosave |
| Publishing | Errors before you save | errors as the editor types, error counts on each tab, server checks, your own rules | |
| Customization | Fields for any content | text, numbers, dates, switches, selects, relationships with their titles in lists, slugs, safe links | Pick linked documents with no code of your own |
| Customization | Your own fields | your own field components, options from your own code | Ready-made fields for Medusa's data |
| Customization | Your Content section | routes, table buttons, singletons, sections and tabs, hints | |
| Storefront | Store API | select fields, pagination, lookup by slug, blocks in order | Content translations |
| Storefront | Rich text in your storefront | a React component, HTML, a storefront without Medusa's backend | |
| Storefront | Storefront menus | | the whole feature |

Product pages, and content on product and category pages, are a use case, not features.

### Feature pages

Each area page shows, from top to bottom:

1. The area's title and summary, and a screenshot of the area under them.
2. Its sections: the rows of today, and new rows.
3. "Everything in <area>": the area's grid of `/features`, today's features first, with "See all
   features".
4. "Get started" and "Read the docs".

The "Coming next" line leaves, as the grid shows the same features.

Today's rows (user, 2026-12-05): Editing has the blocks and the Content section, with the user guide's
card. Publishing has drafts and errors as the editor types. Customization has the field types, the
product picker as an example of your own fields, and the singletons and routes. Storefront has the
Admin to storefront section and the rendering card.

| Page | Screenshot under the header | New rows |
|---|---|---|
| Editing | `home-editor-to-sections` | Add a block where you need it (`home-add-block-highlight`), Search and filters (`pages-search-highlight`), Media and SEO (`coffee-seo-highlight`) |
| Publishing | `draft-to-pending-changes` | Create and publish a page (`cms-pages-create-zoom`) |
| Customization | `coffee-specification` | A form in tabs (`coffee-specification-to-brewing`) |
| Storefront | None, as its first section is code | Rich text in React, as code from the docs' rendering page |

Each new row has a heading, one or two sentences, and a link to its docs page, as the rows of today.

### Use cases

Each use case has a page at `/use-cases/<slug>` with the title, a summary, and a screenshot under them,
then numbered steps, each with a heading, one or two sentences, code or a screenshot, and a docs link.
The page ends with "Built from", a list of the features it uses, each linked to its card on
`/features`, then "Get started" and "Read the docs".

| Use case | Summary | Steps | Built from |
|---|---|---|---|
| Pages (`/use-cases/pages`) | A homepage, landing pages, and guides, made of blocks your editors arrange | 1. Model: the demo's page model and its collection in the config, as code. 2. Edit: `home-add-block-highlight`. 3. Publish: `draft-to-pending-changes`. 4. Deliver: the Store API request and answer of `admin-to-storefront.astro`. | Pages built from blocks, Drafts and publishing, Version history, The Store API |
| Product pages (`/use-cases/product-pages`) | A page for each Medusa product, with its specification, notes, and SEO, linked to the product it describes | 1. Model: the demo's `product_page` model and its collection, as code. 2. Pick the product: `coffee-product-picker-highlight`. 3. Edit in tabs: `coffee-specification-to-brewing`. 4. Deliver: the Store API read of a product's page by its product, as code. Then "Coming soon": a document for each product, category, and collection, edited on its page in the Admin. | Options from a hook, Forms in sections and tabs, Media, The Store API |
| Settings (`/use-cases/settings`) | One place for what every page shares: the homepage, the default SEO, and shared texts | 1. Model: the demo's `site_settings` singleton in the config, as code. 2. Edit: `cms-settings-seo-highlight`. 3. Point at a page: the homepage field, `cms-settings`. 4. Deliver: the Store API request for the site settings, as code. | Singletons, Options from a hook, Media, The Store API |

The code comes from the demo's model files and `config.ts`, trimmed to what the step shows.

### Home page

The home page shows, from top to bottom:

1. **Hero** - its heading, sentence, and video, with the install command and its package managers
   between the sentence and the buttons.
2. **Trust strip.**
3. **What you build** - the two use cases as cards with a screenshot, each opening its page.
4. **Why Medusa.**
5. **Code to Admin** - the config next to the form, then a second row: the Store API's answer for the
   same content, with a link to the Storefront page.
6. **What Mostra adds to your store** - the four areas as cards with a screenshot, and a link to
   `/features`.
7. **Get started**, **Community**, and the footer.

### Marketing layout

The product's pages leave Fumadocs' `HomeLayout` and its `Home` island for `MarketingLayout`, an Astro
layout of their own (main spec, "Architecture"). The docs keep Fumadocs. A visitor sees the same theme
on both sides.

- **Header** - the Mostra wordmark, the menus, then on the right GitHub, the theme switch, and "Get
  started". It stays at the top as the page scrolls.
- **Menus** - each opens a small dropdown that starts under its own item, centered on it. A dropdown
  holds plain links in at most two short columns, under small uppercase headings, with no sentence and
  no descriptions. It opens on hover, and on a click or Enter on its toggle button, and closes on
  Escape, which returns the focus to the toggle, and on a click outside.
- **Phone** - a menu button opens a panel with the same links, grouped by menu, and the theme switch.
- **Theme** - the switch writes `next-themes`' `theme` key in `localStorage` and sets the `dark` class
  on `<html>`. A script in the head applies the saved theme before the page draws, and again after each
  page change of `ClientRouter`.
- **Search** - the docs keep their search. The product's pages have none for now.
- **Not found** - the 404 page renders in `MarketingLayout`, with links to the home page and the docs.

### Navigation and footer

The navigation holds less (user, 2026-12-05).

```
            Product ▾      Developers ▾      Resources ▾ (later)            GitHub
        ┌──────────────────────────────────────┐
        │ USE CASES        FEATURES            │
        │ Pages            Page builder        │
        │ Settings         Drafts and versions │
        │                  Rich text           │
        │                  Store API           │
        │                  All features        │
        └──────────────────────────────────────┘
```

- **Product** - "Use cases": Pages, Product pages, and Settings, from Phase 4. "Features": the strongest features by name
  (user, 2026-12-05): Page builder (`/features/editing#blocks`), Drafts and history
  (`/features/publishing#drafts`), Rich text editor (`/features#rich-text`), and Store API
  (`/features/storefront#store-api`), then "All features" (`/features`). The
  areas themselves are not menu items: `/features` and the footer lead to their pages.
- **Developers** - its item opens `/developers`. "Docs": Getting started, Developer docs, User guide,
  Store API. "Community": Releases, Share an idea, Ask a question.
- **Phone** - each menu is a group of the same links in the mobile menu.
- The Roadmap link leaves the navigation and the docs' sidebar.
- **Footer** - "Product": the four areas, "All features", Pages, and Settings. "Community": "Roadmap"
  links the user's roadmap on GitHub. Until its address exists, the footer shows no Roadmap link.

### Text

- **Never a plugin** - each sentence that calls Mostra a plugin names Mostra instead. For example, "The
  plugin draws the form" becomes "Mostra draws the form", and "Mostra is a Medusa plugin, so your routes
  ..." becomes "Mostra runs inside Medusa, so your routes ...".
- **BRAND.md** - "Names" gains the rule: Mostra is a product that completes Medusa.js, and the site never
  calls it a plugin. The docs keep the word only where the setup names it.

### Visuals to generate later

Phases 3 and 4 use the demo's compositions that exist today (user, 2026-12-05). The user's new media
generator makes these later. Each replaces its file under the same name, with no change to the code:

| Page | What is missing | File it would take |
|---|---|---|
| `/features/storefront` | A screenshot under the header: a storefront page next to its document in the Admin | `src/assets/features/storefront-header.png`, passed as `headerImage` |
| `/features/editing` | The rich text editor's tools: Markdown shortcuts, the Markdown view, full screen, and the drag handle, as a clip | `public/videos/editing-rich-text.mp4`, with a poster |
| `/features/editing` | The clip of adding a block, encoded as WebM next to its MP4, as the hero's is | `public/videos/editing-add-text-block.webm` |
| `/features/publishing` | The warning of an edit conflict, discarding changes, and restoring a version | `src/assets/features/publishing-conflict.png`, `publishing-restore.png` |
| `/features/customization` | Your own field component in a form, such as a custom picker, and the table buttons that open related content | `src/assets/features/customization-own-field.png`, `customization-table-buttons.png` |
| `/use-cases/pages` | A clip of building a page from blocks and publishing it, shorter than the hero's | `public/videos/use-case-pages.mp4` |
| `/use-cases/product-pages` | The product's page on the storefront, next to its document | `src/assets/use-cases/product-pages-storefront.png` |
| `/use-cases/settings` | Picking the homepage in the relationship field | `src/assets/use-cases/settings-homepage.png` |
| The coming features | Media library, Storefront menus, Draft preview, and the table's own components, once they work | one file each, when each ships |
| The home page's areas | A screenshot for each area's card, the Storefront one first, so the cards can show them as the use cases do | `src/assets/features/storefront-header.png`, then the cards through `ScreenshotCardGrid` |

## Proposed Solution

### Data

| File | Holds |
|---|---|
| `src/lib/features/types/feature.ts` | `Feature`: `slug`, `title`, `summary`, `area`, `capabilities`, `status`, and `docsUrl`, which a feature that works today has. `FeatureCapability`: `slug`, `title`, `status`, and `package` when it is not `@mostrajs/cms` |
| `src/lib/features/constants/features.ts` | `features`, the table of Target Behavior, in the order each area shows its cards |
| `src/lib/features/list-features.ts` | `listFeatures(area)`, the area's features, those that work today first |
| `src/lib/use-cases/types/use-case.ts` | `UseCase`: `slug`, `title`, `summary`, `route`, and an optional `shareScreenshot` |
| `src/lib/use-cases/constants/use-cases.ts` | `useCases`: Pages, then Settings |
| `src/lib/shared.ts` | gains `useCasesRoute`, and `githubRoadmapUrl` once the user gives its address. Loses `roadmapRoute`. |

`src/lib/roadmap/` is deleted. Its eight cards become the coming features of `features.ts`.

### Components and pages

| File | Role |
|---|---|
| `src/components/features/feature-grid.astro` | One area's features: the cards of today, then the coming ones. `/features` and each area page use it. |
| `src/pages/features/index.astro` | `/features` |
| `src/pages/og/features.webp.ts` | Its share image |
| `src/components/product-page.astro` | Gains an optional screenshot under the summary. The "Coming next" line gives way to the area's `FeatureGrid`. |
| `src/components/use-cases/use-case-step.astro` | One numbered step: a heading, text, a docs link, and either a code panel or a screenshot |
| `src/pages/use-cases/pages.astro`, `src/pages/use-cases/settings.astro` | The two use cases, inside `ProductPage` |
| `src/pages/og/use-cases/[slug].webp.ts` | Their share images |
| `src/components/screenshot-card-grid.astro` | Moved from `components/features/`, as the home page uses it too |
| `src/components/home/use-case-cards.astro` | The home page's "What you build" |
| `src/components/home/feature-areas.astro` | Its cards gain screenshots, through `ScreenshotCardGrid` |
| `src/layouts/MarketingLayout.astro` | The product's pages: `Layout`, the header, the page, and the footer, with the theme script in the head |
| `src/components/site-header.astro` | The header, its dropdowns, its mobile panel, and its theme switch, with one small script and no island |
| `src/lib/navigation/constants/site-menus.ts` | `siteMenus`, the menus' items and columns, which the header and the mobile panel read |
| `src/components/site-footer.astro` | `home-footer.astro`, renamed, as it serves every product page |

`baseOptions()` keeps only what the docs need: the wordmark, the GitHub link, and the docs' own links.
`MenuPanel`, `src/components/home.tsx`, and its `Home` and `NotFound` islands leave.

These leave: `src/pages/roadmap.astro`, `src/components/roadmap/`, `src/pages/og/roadmap.webp.ts`,
`src/components/features/next-on-roadmap.astro`, and `roadmapLink` with its place in `docs.tsx`.

The screenshots are copied from the demo's `.marketing/formats/` under fixed names into
`src/assets/features/` and `src/assets/use-cases/`. Those of today stay in `src/assets/home/`.

### Alternatives Considered

- **Keep `/roadmap` next to `/features`** - lost. The user wants one place that shows the product, and
  the roadmap lives on GitHub.
- **A use-case page with free sections, as Payload's** - lost. Numbered steps from model to storefront,
  as Sanity's commerce page has, show how the pieces build the result.
- **One page for every use case** - lost by the user's choice, so each can grow.

## Contracts

- New addresses: `/features`, `/use-cases/pages`, and `/use-cases/settings`, each with a share image
  under `/og/` and an entry in the sitemap.
- `/roadmap` and `/og/roadmap.webp` leave. A link to `/roadmap` answers 404, as the page went live only
  on this branch.
- A coming feature's anchor is its slug, `/features#<slug>`.
- Every docs link points at a page that `scripts/sync-docs.ts` builds, so `yarn build` checks it.

## Edge Cases and Failure Scenarios

| Scenario | Expected behavior | Verification |
|---|---|---|
| A release ships a coming feature | Its status becomes `available` with its docs link, by the rule in SDLC.md | The user's check at each release |
| An area has no coming feature | Its grid shows today's cards only | `yarn preview` |
| `githubRoadmapUrl` has no address yet | The footer shows no Roadmap link | `yarn preview` |
| A demo screenshot changes after a release | The site keeps its copy until someone retakes it | Retake and copy again |
| JavaScript is off | Every page shows. The install command shows as text without its switch. | `yarn preview` with JavaScript off |

## Risks, Rollout, and Rollback

| Risk / failure scenario | Severity | Affected area | Mitigation | Residual risk |
|---|---|---|---|---|
| A coming feature slips, and the site promises it | medium | `/features`, area pages | Only work under way or with a written spec is listed, and no date shows | It may stay "Coming soon" for months |
| A use case's code drifts from the demo | low | use-case pages | The code is trimmed from the demo's files, and each step links its docs page | Checked by eye at each update |
| The word "plugin" comes back in a new text | low | the site | The rule in BRAND.md | Checked in each copy review |

**Rollout:** the work stays on `feat/site-structure`, after the work of sub-site-structure. Each phase
can land in `develop` on its own, when the user asks, and the merge deploys it.

**Rollback:** revert the phase's merge commit on `develop`.

## Dependencies

- [BRAND.md](../../../BRAND.md) and `codee-ui-copy` for every text.
- The demo's compositions in `.marketing/formats/`.
- The address of the user's roadmap on GitHub, for the footer.

## Acceptance Criteria

- [ ] `/features` shows the four areas with their cards. Each card of today opens its docs page, and each
      coming card shows "Coming soon" with no link.
- [ ] `/roadmap` and every link to it are gone, and the area pages show their grid in place of "Coming
      next".
- [ ] Each area page shows its screenshot under the header and its new rows.
- [ ] `/use-cases/pages` and `/use-cases/settings` show their numbered steps and "Built from".
- [ ] The home page shows its sections in the order of Target Behavior, with the install command in the
      hero.
- [ ] Each dropdown of the navigation opens under its own item, with plain links in at most two columns.
- [ ] The Product menu and the footer list the use cases and "All features".
- [ ] No text on the site calls Mostra a plugin, and BRAND.md states the rule.
- [ ] The pages work in light and dark themes, at phone width, and with JavaScript off.
- [ ] The user has reviewed every new text.
- [ ] `yarn lint`, `yarn typecheck`, and `yarn format:check` pass, and `yarn build` passes when the user
      runs it.

## Phasing

### Phase 1 - The marketing layout

**Goal:** every product page renders in `MarketingLayout`, with the site's own header and dropdowns, and
the docs keep Fumadocs.

**Prerequisites:** None.

**Exit gate:** the user walks through the home page, an area page, `/developers`, the docs, and a page
that does not exist in `yarn preview`, on a desktop and a phone, in both themes. Lint, typecheck, and
format pass.

### Phase 2 - Features in place of the roadmap

**Goal:** `/features` lists the product today and soon, the roadmap leaves the site, and no text calls
Mostra a plugin.

**Prerequisites:** the spec is approved.

**Exit gate:** the user walks through `/features`, the area pages, and the menus in `yarn preview`, and
reviews the copy. Lint, typecheck, and format pass.

### Phase 3 - Richer feature pages

**Goal:** each area page has its screenshot under the header and its new rows.

**Prerequisites:** Phase 2, as the pages show the area's grid.

**Exit gate:** the gate of Phase 2, for the area pages.

### Phase 4 - Use cases

**Goal:** the Pages and Settings pages, and their place in the Product menu and the footer.

**Prerequisites:** Phase 2, as "Built from" links the features' cards.

**Exit gate:** the gate of Phase 2, for the two pages.

### Phase 5 - The home page

**Goal:** the home page of Target Behavior.

**Prerequisites:** Phase 4, as the home page shows the use cases.

**Exit gate:** every acceptance criterion is met, and `yarn build` passes when the user runs it.

## Implementation Plan

### Phase 1

1. **P1.1 - The menus as data, and the theme script**
   - **Outcome:** `siteMenus`, and the script that applies the saved theme.
   - **Areas:** `src/lib/navigation/constants/site-menus.ts`, `src/layouts/MarketingLayout.astro`
   - **Changes:** `siteMenus` holds Product (the four areas, and the Roadmap until Phase 2 removes it)
     and Developers (its page, "Docs", and "Community"), built from `featureAreas`, `docsLinks`,
     `communityLinks`, and `developersPage`. The layout's head runs an inline script that reads `theme`
     from `localStorage` and sets the `dark` class, on load and on `astro:after-swap`.
   - **Verification:** `yarn typecheck` passes.

2. **P1.2 - The header**
   - **Outcome:** the header of Target Behavior, "Marketing layout".
   - **Areas:** `src/components/site-header.astro`
   - **Changes:** draw the wordmark, the menus with their dropdowns, GitHub, the theme switch, "Get
     started", and the mobile panel, in Astro. A dropdown shows on hover through CSS. One
     script, run on `astro:page-load`, toggles a dropdown and the mobile panel on click, closes them on
     Escape and on a click outside, keeps `aria-expanded` true to the state, and writes the theme.
   - **Verification:** the checks of the exit gate that concern the header.

3. **P1.3 - The pages move to `MarketingLayout`**
   - **Outcome:** the home page, the area pages, `/developers`, the roadmap, and the 404 page render in
     the new layout, and the `Home` island is gone.
   - **Areas:** `src/layouts/MarketingLayout.astro`, `src/components/product-page.astro`,
     `src/pages/index.astro`, `src/pages/roadmap.astro`, `src/pages/404.astro`, `src/components/home.tsx`,
     `src/components/home-footer.astro`, `src/components/navigation/menu-panel.tsx`,
     `src/lib/layout.shared.tsx`
   - **Changes:** each page renders in `MarketingLayout` in place of `Layout` and `Home`.
     `home-footer.astro` becomes `site-footer.astro`, renamed with `git mv` before its content changes.
     Delete `home.tsx` and `MenuPanel`. `baseOptions()` drops the menus.
   - **Verification:** the exit gate of Phase 1.

### Phase 2

1. **P2.1 - The features as data**
   - **Outcome:** `Feature`, `features`, and `listFeatures`, with the table of Target Behavior.
   - **Areas:** `src/lib/features/`
   - **Changes:** write the table. Each feature of today takes the docs link its area page uses. The
     coming ones take the roadmap's cards, with "Relationship picker" in place of "Relationships between
     collections".
   - **Verification:** `yarn typecheck` passes.

2. **P2.2 - The grid and `/features`**
   - **Outcome:** `/features` of Target Behavior, with its share image and its sitemap entry.
   - **Areas:** `src/components/features/feature-grid.astro`, `src/pages/features/index.astro`,
     `src/pages/og/features.webp.ts`, `src/pages/sitemap.xml.ts`
   - **Changes:** the grid draws a card of today as a link and a coming card with a dashed border and
     the "Coming soon" label. The page draws a section per area.
   - **Verification:** the user opens `/features` in `yarn preview`, in both themes and at phone width.

3. **P2.3 - The roadmap leaves**
   - **Outcome:** no page, link, line, or data of the roadmap remains, and the area pages show their grid.
   - **Areas:** `src/lib/roadmap/`, `src/pages/roadmap.astro`, `src/components/roadmap/`,
     `src/pages/og/roadmap.webp.ts`, `src/components/features/next-on-roadmap.astro`,
     `src/components/product-page.astro`, `src/lib/navigation/constants/site-menus.ts`,
     `src/lib/layout.shared.tsx`, `src/components/docs.tsx`,
     `src/components/site-footer.astro`, `src/pages/sitemap.xml.ts`, `src/lib/shared.ts`, `SDLC.md`
   - **Changes:** delete the files. `ProductPage` draws the area's `FeatureGrid`. The Product menu loses
     the Roadmap and gains "All features" under the areas. The docs'
     sidebar shows no link. SDLC.md's rule names `features.ts`: a release that ships a coming feature
     makes it `available` with its docs link.
   - **Verification:** `grep -rn roadmap src` finds only `githubRoadmapUrl`. Lint and typecheck pass.

4. **P2.4 - Never a plugin**
   - **Outcome:** the texts of Target Behavior, "Text", and the rule in BRAND.md.
   - **Areas:** `get-started.astro`, `code-to-admin.astro`, `field-types.astro`, `developers.astro`,
     `storefront.astro`, `BRAND.md`
   - **Changes:** rewrite each sentence that calls Mostra a plugin. Add the rule to BRAND.md, "Names".
   - **Verification:** `grep -rni plugin src` finds no text a visitor reads. The exit gate of Phase 2.

### Phase 3

1. **P3.1 - The screenshots**
   - **Outcome:** the compositions of Target Behavior, "Feature pages", in `src/assets/features/`.
   - **Areas:** `src/assets/features/`
   - **Changes:** copy each composition's `og` `@2x` file from the demo under a fixed name, such as
     `editing-header.png` or `admin-search.png`.
   - **Verification:** each file opens and shows the composition the table names.

2. **P3.2 - The screenshot under the header**
   - **Outcome:** `ProductPage` draws an optional screenshot under the summary.
   - **Areas:** `src/components/product-page.astro`, the three area pages that have one
   - **Changes:** take the screenshot and its `alt` text as props, drawn with `<Picture>` as the rows'
     screenshots are.
   - **Verification:** the screenshot shows on Editing, Fields, and Admin, and not on Storefront.

3. **P3.3 - The new rows**
   - **Outcome:** each area page shows its new rows.
   - **Areas:** `src/pages/features/`
   - **Changes:** add the rows of Target Behavior with `FeatureRow`. Storefront's row shows code, from
     the docs' rendering page, in a `CodePanel` beside its text.
   - **Verification:** the exit gate of Phase 3.

### Phase 4

1. **P4.1 - The use cases as data, and their step**
   - **Outcome:** `UseCase`, `useCases`, `useCasesRoute`, and `UseCaseStep`.
   - **Areas:** `src/lib/use-cases/`, `src/lib/shared.ts`, `src/components/use-cases/use-case-step.astro`
   - **Changes:** the step draws its number, heading, text, docs link, and either a `CodePanel` or a
     screenshot.
   - **Verification:** `yarn typecheck` passes.

2. **P4.2 - Pages and Settings**
   - **Outcome:** the two pages of Target Behavior, with their share images and sitemap entries.
   - **Areas:** `src/pages/use-cases/`, `src/pages/og/use-cases/[slug].webp.ts`, `src/assets/use-cases/`,
     `src/pages/sitemap.xml.ts`
   - **Changes:** copy the steps' screenshots from the demo. Trim each step's code from the demo's model
     files and `config.ts`. "Built from" links each feature's card on `/features`.
   - **Verification:** the user walks through both pages in `yarn preview`. Every docs link opens its
     page.

3. **P4.3 - The menu and the footer**
   - **Outcome:** the Product menu's "Use cases" column and the footer of Target Behavior.
   - **Areas:** `src/lib/navigation/constants/site-menus.ts`, `src/components/site-footer.astro`
   - **Changes:** add the Product menu's "Use cases" column from `useCases`. Add the footer's
     links, and "Roadmap" once `githubRoadmapUrl` exists.
   - **Verification:** the exit gate of Phase 4.

### Phase 5

1. **P5.1 - The install command in the hero**
   - **Outcome:** the hero shows the command with its package managers.
   - **Areas:** `src/components/home/hero.astro`
   - **Changes:** place `CopyCommand` between the sentence and the buttons, with the options of Get
     started.
   - **Verification:** the command copies, and shows as text with JavaScript off.

2. **P5.2 - What you build, and the areas with screenshots**
   - **Outcome:** "What you build" under the trust strip, and the area cards with screenshots and "All
     features".
   - **Areas:** `src/components/home/use-case-cards.astro`, `src/components/home/feature-areas.astro`,
     `src/components/screenshot-card-grid.astro`, `src/pages/index.astro`
   - **Changes:** move `ScreenshotCardGrid` to `src/components/`. Draw both sections with it.
   - **Verification:** each card opens its page.

3. **P5.3 - From the Admin to the Store API**
   - **Outcome:** Code to Admin gains its second row, the Store API's answer.
   - **Areas:** `src/components/home/code-to-admin.astro`
   - **Changes:** add a row with the answer for the same content, in a `CodePanel`, and a link to the
     Storefront page.
   - **Verification:** the exit gate of Phase 5.

## Short Tracker

- `done` - the spec's Phase 1 first, at the user's word on 2026-12-05.
- `done` - Phase 1 / P1.1 to P1.3 built: `MarketingLayout`, `site-header.astro`, `siteMenus`, the theme
  script, `site-footer.astro`, and the 404 page. The `Home` island and `MenuPanel` are gone. Lint,
  typecheck, and format pass.
- `done` - Phase 1's exit gate: the user accepted the new layout and header (2026-12-05).
- `done` - Phase 2 / P2.1 to P2.4 built: `features.ts` with 12 features, 41 capabilities of today and 9 coming,
  `FeatureGrid`, `/features` with its image and sitemap entry, "All features" in the menu and the
  footer, the roadmap gone from the code and the docs, the area pages ending on their grid, the word
  "plugin" gone from the site's text, and the rule in BRAND.md and SDLC.md. Lint, typecheck, and format
  pass.
- `done` - Phase 2's exit gate: the user walked through `/features`, the area pages, and the menus, and
  shaped the features' copy, areas, and grid with the author (2026-12-05).
- `done` - Phase 3 built with the demo's compositions of today: a screenshot under the header of
  Editing, Publishing, and Customization; new rows on Editing (adding a block as a clip, search,
  images), Customization (a form in tabs), and Storefront (rich text in React, as code). `FeatureRow`
  shows an image, a clip that plays muted in a loop and pauses for reduced motion, or code. What is
  missing is listed in "Visuals to generate later". Lint, typecheck, and format pass.
- `done` - Phase 4 built: `/use-cases/pages`, `/use-cases/product-pages`, and `/use-cases/settings`,
  four steps each with the demo's code and screenshots, "Built from" linking each feature on
  `/features`, the Product menu's "Use cases" column, the footer, the share images, and the sitemap.
  A step is a `FeatureRow` with an eyebrow, in place of a `UseCaseStep` of its own. Lint, typecheck,
  and format pass.
- `done` - the exit gates of Phases 3 and 4, and `yarn build` and `yarn preview` passed for the user
  (2026-12-05). The work is committed in `f8d738d`, `63e5028`, and `077b2a5`.
- `done` - Phase 5 built: the install command in the hero, "What you build with Mostra" with the three
  use cases and their screenshots, Code to Admin's second row with the Store API's answer, and "See all
  features" under the areas. Two changes from the plan: the area cards stay text until Storefront has a
  screenshot, and `ScreenshotCardGrid` stays in `components/features/`, as the home page reads it one
  way only. Lint, typecheck, and format pass.
- `done` - Get started becomes a closing section, "Start in four steps": a sentence, the install
  command, Get started, and Read the docs on the left, and the four steps of the docs' "First collection" in a card on the
  right, in the same order and in the home page's own words (user). The license stays in the trust strip and the footer. The steps' code stays
  on the docs' Getting started page (user, 2026-12-05).
- `in_progress` - Phase 5's exit gate: the user's walk through the home page.
- `pending` - the footer's Roadmap link, once the user's roadmap on GitHub has an address.
- `pending` - from sub-site-structure: the user's walk through the site, the review of its copy, and
  its commits. Its moves stay staged with their import fixes alone, for a commit of their own.

## Short Changelog

- 2026-12-05 - Get started on the home page is a short closing section, as Payload's and Sanity's are,
  and the code of its steps stays in the docs (user).
- 2026-12-05 - Phase 5: the home page shows the install command, the use cases, and the Store API's answer
  (user).
- 2026-12-05 - "Drawer" comes back in place of "side panel", as Medusa UI, the docs, and the config's
  `edit: "drawer"` name it, and BRAND.md lists the word (user).
- 2026-12-05 - A review of the copy against BRAND.md, `codee-ui-copy`, and the writing rules: one name for
  the side panel, "storefront" for the site and "store" for the business, no "easy", sentences of 25
  words at most, code in backticks in a capability, titles that name the product, and Content capitalized
  and not bold, which BRAND.md now says (user).
- 2026-12-05 - Phases 3 and 4 use the demo's compositions of today, and list what the new media
  generator should make later (user).
- 2026-12-05 - The areas become Editing, Publishing, Customization, and Storefront, by who uses a feature
  and why. A feature card's anchor differs from the rows' anchors of its area page (user).
- 2026-12-05 - The summaries of the features and the areas are plain sentences about what editors and the
  store get, such as "Forms that fit your content, built from Mostra's fields or your own components"
  (user).
- 2026-12-05 - "Customize your forms" shows both roads: your own field components and options, and the
  coming ready-made fields for Medusa's data (user).
- 2026-12-05 - Checked against the code of mostrajs/cms: lists already show linked documents by title,
  while the form still needs a hook for its picker. Ready-made fields for Medusa's products and
  categories join the coming capabilities (user).
- 2026-12-05 - The features and capabilities are named in plain words, such as "Nest blocks, such as cards
  inside a grid" for "Blocks inside blocks" (user).
- 2026-12-05 - A feature card lists what it lets you do, today's and the coming ones: 12 cards in place
  of 26 (user).
- 2026-12-05 - Navigation joins the coming features, as part of `@mostrajs/cms` (user).
- 2026-12-05 - "Your own columns in content tables" becomes three coming features, one for each thing it
  brings, though they ship together: "Your own components in tables", "Choose the columns of a table",
  and "Thumbnails in tables" (user).
- 2026-12-05 - Product pages, and the coming content on product and category pages, leave `/features`
  for the Product pages use case (user).
- 2026-12-05 - The Product menu names the strongest features and the use cases, not the areas (user).
- 2026-12-05 - One framework, two layouts: the marketing layout becomes Phase 1, and the Popover step
  leaves (user).
- 2026-12-05 - The navigation's dropdowns start under their own item, with plain links only (user).
- 2026-12-05 - The skeleton, then the user's answers: Pages and Settings first, a page per use case, the
  install command, `/features` in place of the roadmap, the roadmap on GitHub, and never a plugin. The
  full spec follows.
