# mostrajs.com

The website of Mostra: the landing page and the documentation of the Mostra packages, built with
[Astro](https://astro.build) and [Fumadocs](https://fumadocs.dev), and deployed on Cloudflare Workers.

## Where the docs come from

The text of the CMS docs is written in `packages/cms/docs/` of
[mostrajs/mostra](https://github.com/mostrajs/mostra), the Mostra monorepo. `scripts/sync-docs.ts` copies it into
`content/docs/cms/` as MDX pages before every `yarn dev` and `yarn build`:

- by default from `develop`, where the docs of a feature are merged once its release is out;
- from a branch or tag with `CMS_DOCS_REF=<ref>`, or `v<version>` for a release from before the
  monorepo, whose `docs/` sat at the root;
- from a local checkout with `CMS_DOCS_DIR=<path to its root>`, to preview docs not merged yet.

The sidebar's order and groups are the `meta.json` files under `content/docs/cms/`, which belong to this
repository; the pages next to them are generated and not committed.

### What the sync reads

The docs are GitHub Markdown, so they read the same on GitHub and on the site. The sync turns:

| In `packages/cms/` of mostrajs/mostra                                                                                                     | On the site                                                                                                                       |
| ----------------------------------------------------------------------------------------------------------------------------------------- | --------------------------------------------------------------------------------------------------------------------------------- |
| `docs/index.md`                                                                                                                           | The Overview page, `/docs/cms`                                                                                                    |
| `docs/<page>.md`                                                                                                                          | `/docs/cms/<page>`                                                                                                                |
| `docs/<folder>/<page>.md`                                                                                                                 | `/docs/cms/<folder>/<page>`, in a sidebar folder; `docs/<folder>/index.md` is the folder's own page                               |
| The H1                                                                                                                                    | The page's title                                                                                                                  |
| The first sentence of the first paragraph                                                                                                 | The page's description, in its meta tags                                                                                          |
| A relative link to a docs page, with its anchor                                                                                           | The page's route                                                                                                                  |
| A relative link to an image or a video (`.png`, `.jpg`, `.gif`, `.webp`, `.avif`, `.svg`, `.mp4`, `.webm`, `.mov`)                        | A copy of the file under `/docs-assets/cms/`                                                                                      |
| A relative link to any other file of the repository                                                                                       | The file on GitHub, at the synced branch or tag                                                                                   |
| A GitHub alert, `> [!NOTE]`, `[!TIP]`, `[!IMPORTANT]`, `[!WARNING]` or `[!CAUTION]`                                                       | A callout                                                                                                                         |
| Code blocks in a row with `tab="<label>"` in their info string, such as ` ```ts tab="JS SDK" `                                            | One block with a tab per label                                                                                                    |
| A list whose items of the first level each read ``- **`<name>`** (<type>, optional) - <description>``, with items nested by two spaces    | Rows of properties: the name, the type, `optional` or `required`, and the description, with a nested list behind a row that opens |
| After `**Responses**`, a line `` `<status>` `` alone and what follows it, up to the next status, bold label or heading                    | A row per status that opens, open for a success and closed with an **Error** badge for an error                                   |
| A page with a line of a method and a path alone, such as `` `GET /store/cms/:collection` ``                                               | A page of routes: each section puts its code tabs beside its text, and drops its `**Example**` label                              |
| An HTML comment                                                                                                                           | Nothing, as on GitHub                                                                                                             |
| HTML: `a`, `br`, `details`, `div`, `img`, `kbd`, `p`, `picture`, `source`, `sub`, `summary`, `sup`, `video`, with quoted attribute values | The same HTML                                                                                                                     |

A video goes in with `<video src="./media/demo.mp4" controls></video>`; Markdown has no syntax for one.

The sync fails, and writes nothing, on a link to a file or a heading that does not exist, on HTML
outside the list above (a component name in prose belongs in a code span), on an attribute such as
`class` or `style` that GitHub strips, and on two files that would become one route, such as
`docs/guides.md` and `docs/guides/index.md`. It warns about a page that no `meta.json` names, which is
built but left out of the sidebar.

## Development

```bash
corepack enable
yarn install
yarn dev
```

To preview the docs of a local checkout of mostrajs/mostra next to this one:

```bash
CMS_DOCS_DIR=../medusa-plugin-cms yarn dev
```

## Contributing

- [SDLC.md](SDLC.md) - how a change lands and is deployed, and the validation gate.
- [CODE_REVIEW.md](CODE_REVIEW.md) - what a review checks and how severe a finding is.
- [AGENTS.md](AGENTS.md) - the rules AI agents follow here.
