# Structure of mostrajs.com: navigation, feature pages, and roadmap

**Date:** 2026-12-05
**Status:** done
**Area:** frontend
**Related:** [main-spec](../2026-12-05-main-spec.md)

> Folder: `.ai/specs/site/ended/`. Written as one spec for the whole change on 2026-12-05, then closed
> by the user the same day as a sub-spec of the site module, when the work moved on to
> [sub-site-content](../2026-12-05-sub-site-content.md).

## TLDR

The site is one long home page and the docs. Its navigation shows the Mostra wordmark, one "Docs" link,
and GitHub. A developer or an agency lead sees one plugin, with no sign of how far it reaches or where it
goes next.

This spec turns the site into a product site:

- **Feature pages** - four pages, one per area: Editing, Fields, Admin, and Storefront, and a page for
  developers. They take the sections that make the home page long today.
- **Home page** - a shorter page that leads to the four areas.
- **Roadmap** - a page of cards for the work that comes soon, written by hand in this repository.
- **Navigation** - a Product menu, a Developers menu, a Roadmap link, and GitHub. The docs show the Roadmap
  link too.
- **Footer** - columns, with a "Releases" link to GitHub Releases.

Each area page ends with a "Coming next" line that links to its cards on the roadmap. The roadmap shows
no shipped work and has no voting. Ideas go to GitHub Discussions, as the home page already invites.

## Problem

- The home page holds eleven sections. A visitor who wants one topic, such as what the Store API returns,
  scrolls past the rest.
- The navigation has one link to the docs. The user guide for editors is reachable only from inside the
  docs.
- Nothing on the site says what comes next. Seven releases in eight days show that Mostra moves fast, and
  the site does not show it.

## Decisions

The user decided these on 2026-12-05:

- **One spec** - the whole change is one spec, delivered in phases.
- **Feature pages** - one page per area under `/features/<area>`: Editing, Fields, Admin, and
  Storefront. Media joins Fields until `@mostrajs/media` ships. Developers is no feature area and has
  its own page at `/developers`.
- **Home page** - it keeps the hero, the trust strip, why Medusa, code to Admin, get started, and
  community. A new section of four area cards replaces the feature rows, more features, Admin to
  storefront, field types, and capabilities, which move to the area pages.
- **Navigation** - Features menu, Docs menu, Roadmap, and GitHub. The blog joins after its first post.
- **Docs menu** - it adds the user guide for editors.
- **Docs** - the docs' sidebar shows the Roadmap link.
- **Roadmap** - it speaks only of the future: one grid of cards, each with a title, one sentence, its
  area, and its package. A card for work under way carries "In progress".
- **Roadmap source** - we write the cards by hand, in English. The first ones come from the Mostra
  Roadmap list in ClickUp, each status checked against the specs of mostrajs/cms, as ClickUp lags behind
  them.
- **Packages** - the roadmap covers future packages too. The media library is a package of its own,
  `@mostrajs/media`.
- **No changelog page** - GitHub Releases holds the release notes, and the footer links to them.

## Current State and Evidence

- `src/pages/index.astro` - the home page lists eleven sections, from the hero to community, inside the
  `Home` island.
- [The home page's spec](../../ended/homepage/2026-11-29-main-spec.md) - each feature, field type, and
  capability links to its docs page, so the page never becomes a second source of the docs' details. The
  area pages keep that rule.
- `src/components/home/features.astro` - four rows built with `feature-row.astro`: the Content section,
  blocks, drafts, and product pages.
- `src/components/home/more-features.astro` - the paragraph "Shaped by your own models", then three cards
  with a screenshot: singletons, routes, and validation.
- `src/components/home/capabilities.astro` - six cards with a link: validation, Store API, workflows,
  Admin extensions, translations, and media providers.
- `src/components/home/field-types.astro` and `admin-to-storefront.astro` - one section each. The second
  draws two code panels with `code-panel.astro`, which `code-to-admin.astro` and `get-started.astro` use
  too.
- `src/lib/layout.shared.tsx` - `baseOptions()` gives both layouts the wordmark, one "Docs" link, and
  `githubUrl`.
- `src/components/docs.tsx` - the docs layout, from `fumadocs-ui/layouts/spacious`, sets `links={[]}`.
- `node_modules/fumadocs-ui/dist/layouts/spacious/slots/sidebar.js` - the spacious layout draws every
  link that is not an icon at the top of the sidebar, above the page tree.
- `node_modules/fumadocs-ui/dist/layouts/shared/index.d.ts` (fumadocs-ui 16.19.7) - `LinkItemType`
  takes a `menu` whose items have `text`, `description`, and `url`. A menu may have a `url` of its own.
- `node_modules/fumadocs-ui/dist/layouts/home/slots/header.js` - the home layout draws a `menu` as a
  dropdown of cards, one to three columns wide. On a phone it draws the menu as a group of links under
  its title. When a menu has a `url`, its trigger is a link too.
- [Layout Links](https://fumadocs.dev/docs/ui/layouts/links) - documents the `menu` type with `text`,
  `description`, and `url`.
- `src/components/home/home-footer.astro` - the footer holds "Built by Codee", Docs, GitHub, and the MIT
  license, in one row.
- `src/components/og-image.tsx` and `src/pages/og/home.webp.ts` - `buildOgImageResponse` draws a share
  image from an eyebrow, a title, a description, and an optional screenshot.
- `src/pages/sitemap.xml.ts` - the sitemap lists `/` and every docs page, and nothing else.
- `src/lib/shared.ts` - holds the site's routes, the package's address, and `cmsDiscussions`.
- [mostrajs/cms](https://github.com/mostrajs/cms), read on 2026-12-05 - seven releases, from v0.1.0 on
  2026-11-26 to v0.2.2 on 2026-12-03. The repository has 12 stars, no issues, and one welcome post in
  Discussions.
- [Payload's site](https://payloadcms.com), read on 2026-12-05 - a "Product" menu with use cases,
  features, and case studies, then Docs, GitHub, and "Get Started". A feature page such as
  [Localization](https://payloadcms.com/localization) has a heading, screenshots, code, and "Read Docs"
  links, and ends in a demo form. The roadmap is a
  [Discussions category](https://github.com/payloadcms/payload/discussions/categories/roadmap), and the
  footer links GitHub Releases.
- [Mercur's site](https://www.mercurjs.com), read on 2026-12-05 - features, editions, integrations, case
  studies, and comparison pages. No roadmap or changelog was found. The user asked not to copy it.

## Target Behavior

The texts below are drafts. The user reviews them in P3.3, before the last phase lands.

### Areas

| Slug | Title | Summary | Share screenshot |
|---|---|---|---|
| `editing` | Editing | Pages built from blocks, drafts and versions, and errors shown as the editor types | `feature-blocks.png` |
| `fields` | Fields | Thirteen field types, from a slug to rich text, media, and relationships | `field-rich-text.png` |
| `admin` | Admin | A Content section in the Medusa Admin, with singletons, routes, and product pages | `feature-content.png` |
| `storefront` | Storefront | Published content from the Store API, and rich text your storefront renders | None |

The screenshots are in `src/assets/home/`. An area with none gets a share image of text only.

### Navigation

The home layout's navigation shows Product, Developers, Roadmap, and the GitHub icon. Each menu opens one
panel, laid out as Payload's: a sentence with a link on the left, then columns of plain links under
small uppercase headings. The panel holds no cards and no descriptions (user, 2026-12-05).

| Menu | Sentence and link | Columns |
|---|---|---|
| Product | "A CMS that keeps your content in your Medusa project", Get started | "What it does": the four areas. "Coming next": the first four roadmap cards, then "See the roadmap". |
| Developers | "Docs for the developers who set up Mostra, and a guide for the people who edit content", Read the docs | "Docs": Getting started, Developer docs, User guide, Store API. "Community": Releases, Share an idea, Ask a question. |

The Developers trigger opens `/developers`. On a phone the sentence is left out, and the columns stack in
the mobile menu. The docs' sidebar shows one "Roadmap" link above the page tree.

### Feature pages

Each page at `/features/<area>` shows, from top to bottom:

1. The area's title as the `h1`, and its summary.
2. The area's sections, below.
3. "Coming next:" with the title of each roadmap card of the area, each linked to the card, then "See
   the roadmap". An area with no cards shows no line.
4. "Get started" and "Read the docs".

| Page | Sections, in order | From |
|---|---|---|
| Editing | Rows: pages built from blocks, drafts and versions, errors as the editor types. A card grid "For your editors" with the user guide's card. | `features.astro`, `more-features.astro`, new card |
| Fields | The field types section | `field-types.astro` |
| Admin | Rows: the Content section, product pages. A screenshot grid "More in the Admin": singletons, content arranged your way. | `features.astro`, `more-features.astro` |
| Storefront | The Admin to storefront section. A card grid "More for your storefront" with the rendering card. | `admin-to-storefront.astro`, new card |

The page for developers, at `/developers`, has the same frame, with the title "Developers" and the
summary "Content as your own data models, with validation, workflows, and Admin extensions". It shows
"Shaped by your own models", then a card grid "For your own code": validation, workflows, Admin
extensions, translations, and media providers. It is no feature area (user, 2026-12-05), so it has no
"Coming next" line. The Developers menu's trigger opens it, and the footer's Developers column links it
as "Overview".

The row "Errors as the editor types" takes the text of its card in `more-features.astro`, with the link
"See how validation works" to `/docs/cms/validation`. The capabilities card for the Store API is dropped,
as the Storefront page's section covers it.

The two new cards:

| Card | Text | Link |
|---|---|---|
| A guide for your editors | The user guide shows editors how to work with documents, blocks, rich text, and media | `/docs/cms/user-guide` |
| Rich text in your storefront | Render a rich text field with the plugin's React component, or as HTML, in a storefront without Medusa's backend | `/docs/cms/rich-text/rendering` |

### Home page

The home page shows, from top to bottom: the hero, the trust strip, why Medusa, code to Admin, the four
area cards under "What Mostra adds to your store", get started, community, and the footer. Each area card
has the area's title and summary, and opens its page.

### Roadmap page

`/roadmap` has the title "Roadmap | Mostra" and shows:

1. "Roadmap" as the `h1`, and the sentence "What we are building next in Mostra. A card marked In
   progress is under way."
2. A grid of cards. Each card has an anchor of its own (`/roadmap#<slug>`), its title, its sentence, its
   area linked to the area's page, and its package in a code span. A card for work under way carries an
   "In progress" label. These cards come first, then the rest, each group in the order of the data.
3. "Missing something your store needs?", and "Share an idea" linked to the Ideas category of GitHub
   Discussions.

The first cards:

| Slug | Title | Sentence | Area | Package | Status |
|---|---|---|---|---|---|
| `relationships` | Relationships between collections | A field picks a document of another collection, such as a post's category, and every save checks that it still exists | Fields | `@mostrajs/cms` | In progress |
| `draft-preview` | Draft preview | Open a draft on your storefront before you publish it, through a short-lived link from the Admin | Editing | `@mostrajs/cms` | Planned |
| `autosave` | Autosave | A collection saves the editor's changes while they type, as one version for each editing session | Editing | `@mostrajs/cms` | Planned |
| `rich-text-blocks` | Blocks inside rich text | Put a block with fields, such as a product card, between the paragraphs of an article | Fields | `@mostrajs/cms` | Planned |
| `content-translations` | Content translations | Serve content in the language your storefront asks for, through Medusa's Translation module | Storefront | `@mostrajs/cms` | Planned |
| `product-content` | Content on product and category pages | Give each product, category, and collection a document of its own, edited on its page in the Admin | Admin | `@mostrajs/cms` | Planned |
| `table-columns` | Your own columns in content tables | Draw a column with your own component, choose the columns a table shows, and see images as thumbnails | Admin | `@mostrajs/cms` | Planned |
| `media-library` | Media library | Browse the files you uploaded, and use one file in many documents | Fields | `@mostrajs/media` | Planned |

Their evidence in mostrajs/cms, on 2026-12-05: `sub-relations` has Phase 1 done and the picker next.
`sub-draft-read`, `sub-autosave`, and `sub-rich-text-blocks` are in review. `sub-cms-translations` is a
draft. D35 of the CMS main spec, `sub-admin-blocks-export`, and `sub-admin-table-cells` are pending. The
media library is the user's plan of 2026-12-05.

These items stay off the roadmap:

- **Rich text** - the editor additions are released in 0.2.0 and 0.2.1. Images and links to products are
  deferred (`sub-rich-text`, 3e and 3f).
- **Block areas** - what remains lays out a block's form, which an editor does not see as a feature.
- **Config check at start, package name and README** - work on the plugin itself.
- **Every ClickUp item in `backlog` or `idea`** - the roadmap lists only the work that comes soon.

### Footer

The footer shows three columns and a bottom row:

- **Product** - the four areas.
- **Docs** - Getting started, Developer docs, User guide, and Store API.
- **Community** - Roadmap, Releases (GitHub Releases), Share an idea, Ask a question, GitHub, and npm.
- **Bottom row** - "Built by Codee" and the MIT license.

## Proposed Solution

### Data

The areas, the roadmap's cards, and the docs links are typed tables in TypeScript. The navigation, the
footer, the home page, the area pages, and the roadmap read the same tables, so a title changes in one
place.

| File | Holds |
|---|---|
| `src/lib/features/types/feature-area.ts` | `FeatureAreaSlug`, the union of the four slugs, and `FeatureArea`: `slug`, `title`, `summary`, `route`, and an optional `shareScreenshot` |
| `src/lib/features/constants/feature-areas.ts` | `featureAreas`, the four areas in the order the menu shows them |
| `src/lib/features/get-feature-area.ts` | `getFeatureArea(slug)`, which returns the area and throws when the slug names none |
| `src/lib/roadmap/types/roadmap-item.ts` | `RoadmapItem`: `slug`, `title`, `summary`, `area` (a `FeatureAreaSlug`), `package` (`"cms"` or `"media"`), and `status` (`"in-progress"` or `"planned"`) |
| `src/lib/roadmap/constants/roadmap-items.ts` | `roadmapItems`, the cards of the table above |
| `src/lib/navigation/types/nav-link.ts` | `NavLink`: `text` and `url` |
| `src/lib/navigation/constants/docs-links.ts` | `docsLinks`, the four links of the Docs menu and the footer's Docs column |
| `src/lib/navigation/constants/community-links.ts` | `communityLinks`: Releases, Share an idea, and Ask a question, for the Docs menu and the footer |
| `src/lib/roadmap/list-roadmap-items.ts` | `listRoadmapItems(area?)`, the cards with the work under way first, for the roadmap page, the "Coming next" lines, and the Features menu |
| `src/lib/shared.ts` | gains `featuresRoute`, `roadmapRoute`, and `cmsReleasesUrl`, next to the site's other routes |

`lib/roadmap` imports the slug type from `lib/features`, and `lib/features` imports nothing of
`lib/roadmap`.

### Components and pages

| File | Role |
|---|---|
| `src/components/navigation/menu-panel.tsx` | `MenuPanel`, the open panel of a menu, passed to Fumadocs as a `custom` item that spans the menu's grid |
| `src/components/roadmap/roadmap-card.astro` | One card of the roadmap |
| `src/pages/roadmap.astro` | The roadmap page |
| `src/pages/og/roadmap.webp.ts` | The roadmap's share image |
| `src/components/code-panel.astro` | Moved from `home/`, as the home page and the Storefront page use it |
| `src/components/home-footer.astro` | Moved from `home/`, as the home page, the roadmap, and the area pages use it |
| `src/components/link-card-grid.astro` | A section of cards with a heading and a link each, from the markup of `capabilities.astro`. The home page's area cards and the area pages use it. With `surface`, the section takes the background of its own that the capabilities had, which the home page's area cards use. |
| `src/components/features/feature-row.astro` | Moved from `home/`. Its title becomes an `h2`, as it now sits under the page's `h1`. |
| `src/components/features/field-types.astro` | Moved from `home/` |
| `src/components/features/admin-to-storefront.astro` | Moved from `home/` |
| `src/components/features/own-models.astro` | `more-features.astro`, moved and keeping only "Shaped by your own models" |
| `src/components/features/screenshot-card-grid.astro` | A section of cards with a screenshot each, from the markup of `more-features.astro` |
| `src/components/features/next-on-roadmap.astro` | The "Coming next" line of one area |
| `src/components/product-page.astro` | The frame of an area page and of the page for developers: `Layout`, the `Home` island, the header, a slot for the sections, the "Coming next" line of an area, the closing links, and the footer |
| `src/lib/developers/constants/developers-page.ts` | `developersPage`: the title, summary, and route of `/developers` |
| `src/pages/developers.astro` | The page for developers |
| `src/pages/og/developers.webp.ts` | Its share image, text only |
| `src/pages/features/<area>.astro` | One file per area, which lists its sections inside `FeatureAreaPage` |
| `src/pages/og/features/[area].webp.ts` | The share image of each area |
| `src/components/home/feature-areas.astro` | The home page's four area cards, through `link-card-grid.astro` |

`features.astro` and `capabilities.astro` are deleted. Their rows and cards become the props that the
area pages pass to `FeatureRow`, `LinkCardGrid`, and `ScreenshotCardGrid`. The screenshots stay in
`src/assets/home/`.

Imports go one way. `components/home/` reads `components/link-card-grid.astro`, and
`components/features/` reads `components/code-panel.astro` and `components/home-footer.astro`. Neither
folder reads the other.

### Navigation

`baseOptions()` in `src/lib/layout.shared.tsx` builds the links:

- **Features** - a `menu` whose one item is a `custom` `MenuPanel`.
- **Docs** - a `menu` with `url: cmsDocsRoute`, whose one item is a `custom` `MenuPanel`.
- **Roadmap** - `roadmapLink`, a link to `roadmapRoute`, defined once in the same file.

`src/components/docs.tsx` passes `links={[roadmapLink]}` in place of the empty list.

### Alternatives Considered

- **The roadmap as a GitHub Discussions category or a GitHub Project**, as Payload links one - lost. The
  user wants a page on the site that lists only the coming work, and the repository has no issues yet.
- **The roadmap read from ClickUp at build** - lost. The workspace is private and in Polish, the build
  would need a token, and ClickUp's statuses lag behind the specs.
- **The cards as an Astro content collection** - lost. Eight one-sentence entries need no Markdown body.
  A typed table is checked by `yarn typecheck`, with no loader or schema.
- **A page per feature**, as Payload has - lost for now. Five area pages match the roadmap's areas, and a
  page per feature would mostly restate the docs.
- **A `/features` overview page** - lost. The home page's area cards are that overview.
- **A changelog page** - lost. GitHub Releases holds the same text, and Dependabot and Renovate link it.
- **Pages like Mercur's**, such as editions, comparisons, and an academy - out of scope by the user's
  choice.

## Data Model and Persistence

None. The site is static, and the tables are TypeScript that the build reads.

## Contracts

- The home page keeps its address, its title, its description, and its share image.
- The new addresses are `/roadmap`, `/features/editing`, `/features/fields`, `/features/admin`,
  `/features/storefront`, and `/developers`. Each has a share image under `/og/`, and the
  sitemap lists it.
- A roadmap card's anchor is its slug. A "Coming next" link points at `/roadmap#<slug>`.
- Every docs link on the new pages points at a page that `scripts/sync-docs.ts` builds, so `yarn build`
  checks it.

## UI/UX

- **Themes** - the pages use Fumadocs' color tokens (`fd-*`), as the home page does, and work in light
  and dark.
- **Headings** - an area page goes from its `h1` to an `h2` for each row and each section, and an `h3`
  for each card.
- **Phone width** - rows stack with the screenshot under the text, and grids drop to one column.
- **Copy** - every new text follows [BRAND.md](../../../../BRAND.md) and `codee-ui-copy`. The user reviews
  the cards at the end of Phase 1, and every text in P3.3.
- **JavaScript** - the pages add no island. The menus open through the existing `Home` island.

## Edge Cases and Failure Scenarios

| Scenario | Expected behavior | Verification |
|---|---|---|
| An area has no roadmap card | Its page shows no "Coming next" line. `/developers` never shows one. | `yarn preview`, `/developers` |
| A release ships a card's work | The card stays until someone removes it. SDLC.md says to remove it with the release. | The user's check at each release |
| Two cards share a slug | Both get the same anchor, and a link opens the first. | Review of `roadmap-items.ts` |
| `getFeatureArea` gets an unknown slug | It throws, and the build fails with the slug in the message. | `yarn build` |
| JavaScript is off | The menus do not open. The footer lists the same pages, and every page shows its content. | `yarn preview` with JavaScript off |
| A visitor opens `/features` | It answers 404, as any unknown path does. | `yarn preview` |
| A docs page is renamed in mostrajs/cms | `yarn build` fails on the broken link. | `yarn build` |

## Risks, Rollout, and Rollback

| Risk / failure scenario | Severity | Affected area | Mitigation | Residual risk |
|---|---|---|---|---|
| A card stays on the roadmap after its work ships | medium | `/roadmap` | A line in SDLC.md, and the user's check at each release | Stale until the next site change |
| A card's work slips, and the page promises it | medium | `/roadmap` | Only work under way or with a written spec gets a card, and no card has a date | A card may stay for months |
| An area page restates the docs and drifts from them | medium | the area pages | Each claim links to its docs page, as on the home page | Checked by eye at each update |
| A visitor who knew the long home page misses a section | low | the home page | Each moved section sits on an area page that the home page links | None |
| A future Fumadocs drops `url` on a `menu` | low | the Docs menu | `yarn typecheck` fails at the upgrade | A small fix at the upgrade |

**Rollout:** the work goes on `feat/site-structure`. Each phase can land in `develop` on its own, when the
user asks, and the merge deploys it. Phases 2 and 3 can also land together.

**Rollback:** revert the phase's merge commit on `develop`. The next deploy brings back the previous
pages.

## Dependencies

- [BRAND.md](../../../../BRAND.md), and `codee-ui-copy` for the new texts.
- The screenshots in `src/assets/home/`. The area pages need no new screenshot.
- The roadmap's statuses in the specs of mostrajs/cms, read again before Phase 1 lands.

## Acceptance Criteria

- [ ] `/roadmap` shows the eight cards, the "In progress" card first, each with its anchor, area,
      and package.
- [ ] The four area pages show their sections as Target Behavior lists them, each with its "Coming next"
      line or none.
- [ ] The home page shows its sections in the new order, with the four area cards.
- [ ] The Features and Docs menus open on a desktop and show as groups on a phone.
- [ ] The docs' sidebar shows the Roadmap link.
- [ ] The footer shows its three columns, with Releases linked to GitHub Releases.
- [ ] Each new page has a title, a description, and a share image, and the sitemap lists it.
- [ ] The pages work in light and dark themes, and with JavaScript off.
- [ ] The user has reviewed every new text against BRAND.md.
- [ ] `yarn lint`, `yarn typecheck`, and `yarn format:check` pass, and `yarn build` passes when the user
      runs it.

## Phasing

### Phase 1 - The roadmap

**Goal:** `/roadmap` shows the first cards, and the navigation and the docs link to it.

**Prerequisites:** the spec is approved, and `feat/site-structure` is branched from `develop`.

**Exit gate:** the user walks through `/roadmap` and the Roadmap links in `yarn preview`, and reviews the
cards' copy. Lint, typecheck, and format pass.

### Phase 2 - The feature pages and the new home page

**Goal:** the four area pages show the sections that leave the home page, and the home page leads to
them.

**Prerequisites:** Phase 1, as the "Coming next" lines read its cards.

**Exit gate:** the gate of Phase 1, for the area pages and the home page.

### Phase 3 - The menus and the footer

**Goal:** the Features and Docs menus, and the footer in columns.

**Prerequisites:** Phase 2, as the Features menu opens its pages.

**Exit gate:** every acceptance criterion is met, and `yarn build` passes when the user runs it.

## Implementation Plan

### Phase 1

1. **P1.1 - The areas and the cards as data**
   - **Outcome:** the tables of "Data" for the areas and the roadmap, and the routes.
   - **Areas:** `src/lib/features/`, `src/lib/roadmap/`, `src/lib/shared.ts`
   - **Changes:** add `FeatureArea`, `featureAreas`, and `getFeatureArea`, with the four areas' titles,
     summaries, and routes. Add `RoadmapItem` and `roadmapItems` with the cards of Target Behavior, after
     checking each status against the specs of mostrajs/cms. Add `featuresRoute`, `roadmapRoute`, and
     `cmsReleasesUrl` to `shared.ts`.
   - **Verification:** `yarn typecheck` passes, and fails when a card names an area that does not exist.

2. **P1.2 - The roadmap page**
   - **Outcome:** `/roadmap` shows the cards, the "In progress" card first, and the ideas line.
   - **Areas:** `src/components/roadmap/roadmap-card.astro`, `src/pages/roadmap.astro`
   - **Changes:** the card draws its anchor, the "In progress" label, its title as an `h2`, its sentence,
     its area's title as plain text, and `@mostrajs/<package>` in a code span. The page renders inside
     `Layout` and the `Home` island, as `index.astro` does, with the title and texts of Target Behavior
     and `/og/roadmap.webp`. It sorts the "In progress" cards first and keeps the data's order within
     each group. The ideas line links `cmsDiscussions.ideasUrl`. The page imports the footer from
     `components/home/` until P2.1 moves it.
   - **Verification:** the user opens `/roadmap` in `yarn preview`, in both themes and at phone width.

3. **P1.3 - The share image, the sitemap, and the release rule**
   - **Outcome:** `/og/roadmap.webp` exists, the sitemap lists `/roadmap`, and SDLC.md says when a card
     leaves.
   - **Areas:** `src/pages/og/roadmap.webp.ts`, `src/pages/sitemap.xml.ts`, `SDLC.md`
   - **Changes:** build the image with `buildOgImageResponse` and `src/assets/og/home-admin.png`. Add
     `roadmapRoute` to the sitemap's routes. Add one sentence to SDLC.md, "Deploy": when a release of a
     Mostra package ships a card's work, the next change of the site removes the card.
   - **Verification:** `/og/roadmap.webp` and `/sitemap.xml` answer in `yarn preview`.

4. **P1.4 - The Roadmap links**
   - **Outcome:** the navigation shows "Roadmap" after "Docs", and the docs' sidebar shows it above the
     page tree.
   - **Areas:** `src/lib/layout.shared.tsx`, `src/components/docs.tsx`
   - **Changes:** define `roadmapLink` in `layout.shared.tsx` and add it to `baseOptions()`'s links.
     Pass `links={[roadmapLink]}` in `docs.tsx`, and update the comment there.
   - **Verification:** the exit gate of Phase 1.

### Phase 2

1. **P2.1 - The moves, in a commit of their own**
   - **Outcome:** the components that leave `home/` sit in their new folders, with only their import
     paths changed.
   - **Areas:** `code-panel.astro` and `home-footer.astro` to `src/components/`. `feature-row.astro`,
     `field-types.astro`, and `admin-to-storefront.astro` to `src/components/features/`.
     `more-features.astro` to `src/components/features/own-models.astro`.
   - **Changes:** `git mv` each file, and fix the imports that point at the old paths. The home page
     still shows every section. The commit holds the moves alone, per AGENTS.md, and is made when the
     user asks.
   - **Verification:** `git status --short` shows `R`, not `RM`, for each file. Typecheck and lint pass.

2. **P2.2 - The card grids**
   - **Outcome:** `LinkCardGrid` and `ScreenshotCardGrid` draw a section with an `h2` and its cards.
   - **Areas:** `src/components/link-card-grid.astro`, `src/components/features/screenshot-card-grid.astro`
   - **Changes:** take the card markup of `capabilities.astro` and of `more-features.astro`. Each grid
     takes a heading, an optional sentence, and its cards as props.
   - **Verification:** the pages of P2.4 show both grids.

3. **P2.3 - The frame of an area page**
   - **Outcome:** `FeatureAreaPage` draws an area's page around its sections, and `NextOnRoadmap` its
     "Coming next" line.
   - **Areas:** `src/components/features/feature-area-page.astro`,
     `src/components/features/next-on-roadmap.astro`
   - **Changes:** the frame takes the area's slug, reads it with `getFeatureArea`, and sets the title
     `<area title> | Mostra`, the summary as the description, and `/og/features/<slug>.webp`. The line
     reads the area's cards from `roadmapItems` and draws nothing when there are none.
   - **Verification:** the pages of P2.4.

4. **P2.4 - The four area pages**
   - **Outcome:** each page shows the sections of its row in Target Behavior.
   - **Areas:** `src/pages/features/`, `src/components/features/feature-row.astro`,
     `src/components/features/own-models.astro`
   - **Changes:** write each page with the rows and cards that `features.astro`, `more-features.astro`,
     and `capabilities.astro` hold, the validation row, and the two new cards, as Target Behavior lists
     them. `FeatureRow`'s title becomes an `h2`. `own-models.astro` keeps its paragraph and drops its
     cards.
   - **Verification:** the user walks through the five pages, the four areas and `/developers`, in `yarn preview`. Every docs link opens
     its page.

5. **P2.5 - The new home page**
   - **Outcome:** the home page shows its new order, with the four area cards.
   - **Areas:** `src/pages/index.astro`, `src/components/home/feature-areas.astro`,
     `src/components/home/features.astro`, `src/components/home/capabilities.astro`
   - **Changes:** add `feature-areas.astro`, which maps `featureAreas` to `LinkCardGrid`. Take the moved
     sections out of `index.astro`. Delete `features.astro` and `capabilities.astro`.
   - **Verification:** `/` shows the order of Target Behavior, and each area card opens its page.

6. **P2.6 - Links between the roadmap and the areas, share images, and the sitemap**
   - **Outcome:** a card's area opens its page, each area has its share image, and the sitemap lists
     the five pages.
   - **Areas:** `src/components/roadmap/roadmap-card.astro`, `src/pages/og/features/[area].webp.ts`,
     `src/pages/sitemap.xml.ts`
   - **Changes:** turn the card's area into a link to its route. Build each area's image from its title,
     its summary, and its `shareScreenshot`. Add the five routes to the sitemap.
   - **Verification:** the exit gate of Phase 2.

### Phase 3

1. **P3.1 - The Features and Docs menus**
   - **Outcome:** the navigation of Target Behavior.
   - **Areas:** `src/lib/navigation/constants/docs-links.ts`, `src/lib/layout.shared.tsx`
   - **Changes:** add `docsLinks`. Replace the "Docs" link of `baseOptions()` with the two menus, before
     `roadmapLink`.
   - **Verification:** the menus open on a desktop and show as groups on a phone, in `yarn preview`.

2. **P3.2 - The footer in columns**
   - **Outcome:** the footer of Target Behavior.
   - **Areas:** `src/components/home-footer.astro`
   - **Changes:** draw the three columns from `featureAreas`, `docsLinks`, and the community links, and the
     bottom row. A link to another site opens in a new tab, as today.
   - **Verification:** every link of the footer opens its page in `yarn preview`.

3. **P3.3 - The copy review**
   - **Outcome:** every new text follows BRAND.md and `codee-ui-copy`.
   - **Areas:** the texts of Phases 1 to 3
   - **Changes:** review the areas' titles and summaries, the cards, the menus, the footer, and the
     pages' headings, then apply the user's changes.
   - **Verification:** the exit gate of Phase 3.

## Short Tracker

- `done` - Phases 1 to 3, built on `feat/site-structure`. Lint, typecheck, and format pass.
- `done` - closed by the user on 2026-12-05. The user's walk through `yarn build` and `yarn preview`, the
  review of the copy, and the commits move to [sub-site-content](../2026-12-05-sub-site-content.md),
  which builds on the same branch. The moves of P2.1 stay staged with their import fixes alone, for a
  commit of their own.

## Short Changelog

- 2026-12-05 - The skeleton, the user's answers, and the full spec. Payload's and Mercur's sites read as
  references. The spec is approved, and Phases 1 to 3 are built.
- 2026-12-05 - Developers leaves the feature areas for its own page, `/developers`, which the Developers
  menu's trigger opens (user).
- 2026-12-05 - The menus open a panel of plain links in columns, as Payload's do, in place of Fumadocs'
  cards (user). The Docs menu is named Developers, and the Features menu and the footer's Features column are named
  Product (user).
- 2026-12-05 - Closed by the user and moved to `.ai/specs/site/ended/` as a sub-spec of the site module.
