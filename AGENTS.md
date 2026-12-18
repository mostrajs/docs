# AGENTS.md

Operational guide for AI agents working in this repository.

This is the website of Mostra, `mostrajs.com`: the landing page and the documentation of the Mostra
packages, built with [Astro](https://astro.build) and [Fumadocs](https://fumadocs.dev). The text of the
CMS documentation is not written here: it lives in the README and `docs/` of `packages/cms/` in
[mostrajs/mostra](https://github.com/mostrajs/mostra), and `scripts/sync-docs.ts` turns it into pages at every
build.

Rules are grouped by the authority they carry: `Always` is the default, `Ask First` needs the user's
explicit approval, `Never` has no exception. How a change lands and is deployed is in [SDLC.md](SDLC.md).

---

## Always

- **MUST check `git status`** before editing, and preserve existing user changes.
- **MUST match the task against every applicable row in the Skill Router,** by the task and by every file
  it changes or reviews, through the router's `Files` column. A single task often maps to multiple rows;
  load them all, and report any unavailable skill and any file no row matches.
- **MUST report a proposed skill change** at the end of the task whenever a skill stood in the way of the
  work: the user overrode one of its rules, the work filled a gap it leaves, or the code or an installed
  package proved one of its statements wrong. Name the skill, the file, the change and why. A change that
  holds for every project goes to the skill, in codee-skills. A change for this repository only goes to
  this file or a lesson. Never edit an installed skill under `.agents/skills/`.
- **MUST write everything in English**: code, comments, variable names, documentation and the site's text.
- **MUST fix the text of a CMS docs page in mostrajs/mostra**, in `packages/cms/docs/`, following
  `codee-medusa-plugin-docs`. The pages under `content/docs/cms/` and the media under
  `public/docs-assets/` are generated; only the `meta.json` files, the sidebar's order and groups, belong
  to this repository. What the sync reads is [README.md](README.md), "What the sync reads".
- **MUST add a new page of `docs/` to the `meta.json` of its folder**, and a new folder of `docs/` to its
  parent's, with a `meta.json` of its own for its title. A page no `meta.json` names is built but left
  out of the sidebar; `yarn sync:docs` warns about it. A `meta.json` with `"root": true` lists `"index"`
  in its `pages` too: [a-fumadocs-root-folder-takes-no-index-page-by-itself](.ai/lessons/a-fumadocs-root-folder-takes-no-index-page-by-itself.md).
- **MUST merge a change that follows a new CMS docs map after that map reaches `develop` of
  mostrajs/mostra**, as the site syncs that branch:
  [a-change-to-the-cms-docs-map-lands-after-the-docs](.ai/lessons/a-change-to-the-cms-docs-map-lands-after-the-docs.md).
- **MUST check the Fumadocs docs before using its APIs.** They may differ from what you remember:
  - Writing pages: https://fumadocs.dev/docs/astro/markdown.md
  - Organizing pages and folders: https://fumadocs.dev/docs/astro/page-conventions.md
  - Customizing the UI: https://fumadocs.dev/docs/astro/guides/customize-ui.md
  - Theme and colors: https://fumadocs.dev/docs/ui/theme.md
  - Upgrading Fumadocs: https://fumadocs.dev/docs/astro/upgrade.md
  - Every other page: https://fumadocs.dev/llms.txt
- **MUST keep the landing page Astro.** A section is an `.astro` component that ships no JavaScript; a
  React island (`client:*`) is added only for what needs interaction in the browser.
- **MUST write a comment in an `.astro` template as `{/* */}`, never `<!-- -->`.** Astro keeps an HTML
  comment in the built page, where every visitor can read it, and drops an expression comment.
- **Every spec has a `**Task:**` line.** The agent keeps the task in step with taskforce.
- **MUST record non-obvious findings** as one kebab-case record in `.ai/lessons/` plus one row in the
  [.ai/lessons.md](.ai/lessons.md) catalog, per `codee-lessons`.
- **MUST commit a rename before the content change**, so git records it as `R` and not `RM`.
- **MUST keep one authoritative source per topic.** A rule is explained in full in one file; every other
  file carries the trigger and a link to it.

---

## Copy

The voice, the words, the names and the calls to action are in the brand's pages:
`taskforce docs show wiki/brand --space mostra`. This section holds only the rules of the site.

The rules for the site's marketing text: the landing page and the site's other pages. The docs' prose
follows `codee-technical-writing`, and the text the Admin shows follows `codee-ui-copy`.

- **A screen of the demo store proves a claim**, never a mock-up.
- **An illustration proves nothing**, so it never replaces a screen. It explains how things relate, such
  as fields that make a block. It uses the real names from the code and the Admin, and it is drawn as a
  scheme that nobody takes for a screen of the Admin.
- **The trust strip gives the lowest Medusa version**, "For Medusa from 2.22.7", with Medusa's wordmark.
- **Headings are in sentence case.**
- **Paragraphs are short.** Prose argues better than a bullet list.
- **No emoji, no decorative arrows, and no bold for emphasis** in running text.
- **The site and the packages' descriptions are in English only.**

---

## Ask First

- **Before implementing anything.** Describing, analyzing, reviewing, and planning are the default. Create
  or edit files only after an explicit instruction to implement.
- **Before committing, pushing, or opening a PR.** Commit only when the user explicitly asks for it; one
  approved commit does not license the next. A merge into `develop` deploys to production (SDLC.md,
  "Deploy").
- **Before adding a dependency** of any kind.
- **Before changing mostrajs/mostra**, such as its docs or its release workflow. It is another repository,
  with its own rules.

---

## Never

- **Never run `yarn install`, `yarn dev`, or another long-running or dependency-install command.** The user
  runs them; tell them what to run and what to check.
- **Never edit `content/docs/cms/**/*.mdx` or `public/docs-assets/`.** The next sync overwrites them.
- **Never put a secret in the repository**: a Cloudflare deploy hook URL, a token or an `.env` value.

---

## Validation Commands

| Check | Command |
|------|---------|
| Lint | `yarn lint` |
| Typecheck | `yarn typecheck` |
| Format | `yarn format:check` |
| Build, with the docs sync and its link check | `yarn build` |

`yarn sync:docs` alone syncs the docs from `develop` of mostrajs/mostra. `CMS_DOCS_DIR=<path to a
checkout> yarn sync:docs` syncs them from a local checkout instead, to preview docs not merged yet.

---

## Skill Router

Match every applicable row before acting, by the task and by every file you change or review. Use all
listed skills. Report any unavailable skill, and any file no row matches.

| Task | Files | Skills |
|------|-------|--------|
| Bug report, before proposing or writing a fix | | `codee-root-cause` |
| TypeScript implementation or review, naming a function or a file, placing a helper | `**/*.ts`, `**/*.tsx`, `**/*.astro` | `codee-ts-code-conventions` |
| User-facing text on the site | `src/pages/**`, `src/components/**`, `src/layouts/**` | `codee-ui-copy`, and [Copy](#copy) for marketing text |
| The text of a CMS docs page, in mostrajs/mostra | `content/docs/cms/**` | `codee-medusa-plugin-docs`, `codee-technical-writing`, `codee-writing-style` |
| Any other English prose: a spec, a note, a lesson, a PR description, the site's marketing text | `.ai/**/*.md`, `AGENTS.md`, `CODE_REVIEW.md`, `SDLC.md`, `README.md` | `codee-writing-style` |
| Write or restructure specifications | `.ai/specs/**` | `codee-spec-writing` |
| Working notes | `.ai/notes/**` | `codee-spec-notes` |
| Non-obvious finding worth recording, or looking one up | `.ai/lessons/**`, `.ai/lessons.md` | `codee-lessons` |
| Code review of any scope: a change, the code a spec built, a domain, files, or a folder | the scope the user names | `codee-code-review` |
| Pull request description | `.ai/pr-description.md` | `codee-generate-pr-description` |
| The process: branches, the PR script, CI, the deploy | `SDLC.md`, `.github/**`, `scripts/create-pr.sh`, `package.json`, `wrangler.jsonc` | `codee-site-delivery` |
| New agent skill | | `codee-skill-creator` |
