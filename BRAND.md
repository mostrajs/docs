# Mostra's voice

This file sets how Mostra talks about itself. It covers the landing page, the site's other marketing
text, the npm and GitHub descriptions, and posts that announce a release.

Two other texts have their own rules. The docs' prose follows `codee-technical-writing`, and the text the
Admin shows follows `codee-ui-copy`. This file is for the text that tells someone why to use Mostra.

## Who reads it

- **A developer** - builds a store on Medusa v2 and chooses where the store's content should live.
- **An agency or a technical lead** - decides the stack for a client's store.

Both know Medusa, so the text never explains Medusa. Both want to see what Mostra does inside it.

## How it sounds

- **Expert, and easy to follow** - say what Mostra does in the words of the code and the Admin. Explain
  a concept once, in plain words, and move on.
- **Concrete** - name the thing. Write "drafts and versions", "a typed config", and "blocks in areas",
  not "powerful content management".
- **A peer, not a mentor** - write as a developer who built Mostra for the same problem. Never teach the
  reader their job.
- **Modern, without slang.**
- **Honest about the edges** - say what Mostra does not do yet, such as "the Admin offers upload only,
  with no library". A developer finds the gap anyway, and then trusts the rest of the text less.

## How it proves a claim

- With code, such as the config next to the Admin screen it produces.
- With screens of the demo store, never with mock-ups.
- With a link to the docs page that says the same in full.
- With a number only when the number is true and checkable, such as the Medusa versions Mostra supports.

An illustration proves nothing, so it never replaces a screen. It explains how things relate, such as
fields that make a block. It uses the real names from the code and the Admin, and it is drawn as a scheme
that nobody takes for a screen of the Admin.

## Words

Use these:

- your Medusa project, your store's own project
- data models, a typed config, collections, singletons
- a drawer, the panel the Admin opens over a page, as Medusa UI and the docs name it
- the Admin, **Content** (the Admin's section). On the site it is Content, capitalized and not bold,
  as running text takes no bold
- drafts and versions, publish
- blocks, areas, a page builder
- fields, rich text, media, relationships
- the Store API, workflows
- open source, MIT

Use these only next to the fact that earns them:

- flexible, simple, fast, powerful, complete

Never use these:

- revolutionary, game changer, next-gen, cutting-edge
- best, world-class, unmatched, industry-leading
- seamless, effortless, unleash, supercharge, blazing fast
- no-code, as Mostra is configured in code
- "the only CMS for Medusa", or any claim about another tool that we have not checked

Swaps:

| Not | But |
|---|---|
| A revolutionary CMS for Medusa | A CMS that keeps your content in your Medusa project |
| Powerful content editing | Forms in sections and tabs, with drafts and a version history |
| Seamless integration | A product page that is linked to the product it describes |

## Names

- **Mostra** is the product. Its descriptor is "CMS for Medusa.js" in titles and "a CMS for Medusa" in
  prose, with no version. The Medusa version appears only where the text states compatibility: the
  trust strip gives the lowest version, "For Medusa from 2.22.7", with Medusa's wordmark, and the
  package's README and npm description say "Medusa v2", which `codee-medusa-plugin-docs` requires for
  Medusa's listing.
- **A product, never a plugin** - Mostra is a product that completes Medusa.js. The site never calls it
  a plugin: write "Mostra" where a sentence would say "the plugin", and "Mostra runs inside Medusa"
  where it would say "Mostra is a Medusa plugin". The docs keep the word only where the setup names it,
  such as `plugins` in `medusa-config.ts`.
- **Medusa** is the name in prose. "Medusa.js" appears in the descriptor, and in titles where people
  search for it.
- **`@mostrajs/cms`** is the package, always in a code span.
- **Amazing Coffee** is the demo store. Its name never includes "Mostra", as Mostra Coffee is a real
  roaster.

## Calls to action

- **Main** - "Get started" and "Read the docs".
- **Supporting** - "View on GitHub", "Install from npm", and links to a docs page, such as "See how blocks
  work".

A call to action is calm and specific. It never adds urgency, never says "now", and never ends with an
exclamation mark.

## Style

- Headings are in sentence case.
- Paragraphs are short. Prose argues better than a bullet list.
- No emoji, no decorative arrows, and no bold for emphasis in running text.
- The site and the packages' descriptions are in English only.
