# Code review

Review rules for this repository. They apply whether the reviewer is a human or a skill.

Review a file as if you were writing it. Every skill the Skill Router in [AGENTS.md](AGENTS.md) routes the
file to is loaded and followed in full, and the skill decides which of its references apply.

The stack under review: an Astro site with Fumadocs, React islands and Tailwind CSS, in TypeScript,
deployed as static files on Cloudflare Workers; its CMS docs synced from mostrajs/mostra at build.

## What a review covers

The user names the scope, and the uncommitted changes are the default:

- **A change**, such as the uncommitted changes, a branch, a commit range or a pull request. The changed
  files get the full review. The code around them is checked only for what the change does to it: every
  file that uses what the change altered, and the tests, docs pages and spec that describe the changed
  behavior.
- **The code a spec built**, for a spec, a sub-spec or one of its phases. It is reviewed as a change,
  made of the code the steps wrote, which the steps and their commits name.
- **A domain**, such as the docs sync. The code that implements it, wherever it lives, gets the full
  review, with its docs, active spec and lessons. Its spec names the code, and a search finds the rest.
  A file that only uses the domain is checked for how it uses it.
- **Files or a folder.** Only those files.

A review of the spec itself follows `codee-spec-writing`, not this file.

## Reviewing against a spec

Specs live under `.ai/specs/`. The spec of the code is the one whose steps name its files, or the one its
commits or branch name. When the code has a spec, the review checks the code twice and reports each
check apart. The user may ask for one of them only.

- **Against the spec.** For each step and acceptance criterion: whether the code does it, deviates from
  it or leaves it out, and what the code does that the spec does not ask for. A deviation the spec
  records as a decision is not a finding. A statement the spec makes about a package or the codebase is
  checked like code: a false one is a finding, and so is the code built on it.
- **Against the skills**, as if there were no spec. When the code follows the spec and a skill says
  otherwise, the finding is against the spec, and the user decides which one changes.

Code without a spec gets the second check only.

## Review priorities

Read the code in this order. A finding high on the list outranks a finding lower down when review time is
short.

1. **The docs source.** The text of the CMS docs belongs to mostrajs/mostra; the site only renders it.
2. **What the visitor gets.** Pages that render, links that resolve, and no JavaScript a page does not need.
3. **Convention compliance.** TypeScript conventions and UI copy.
4. **Clarity.** Naming that states what a value represents; JSDoc where the conventions require it.

## Repo-specific checks

- **A file under `content/docs/cms/` other than a `meta.json`, or under `public/docs-assets/`, in the
  diff - blocker.** It is generated; the text and the media are fixed in mostrajs/mostra.
- **A rule of the docs' Markdown that `scripts/sync-docs.ts` depends on, changed on one side only -
  blocker.** The rules are the table in [README.md](README.md), "What the sync reads"; a change to them
  lands with the matching change in `codee-medusa-plugin-docs`.
- **A React island on the landing page without interaction to justify it - major.** A section that only
  shows content is an `.astro` component.
- **A link to a route the site does not build - major.**
- **A claim about an outside package**, such as Astro or Fumadocs, in a comment, JSDoc, docs page, lesson
  or spec is checked in `node_modules` or the package's docs. A false claim is a finding, and so is the
  code that relies on it.
- **Secrets.** No build hook URL, token, or `.env` content in code, comments, or commit messages.

## The validation gate in review

A review of a change or of the code a spec built is not complete until the gate in [SDLC.md](SDLC.md) has
been run and its result reported. A review of a domain, files or a folder does not run it. Naming a check that was not run, with the reason, is a complete answer. Silence is not.

## Severity

| Severity | Meaning | Effect |
|---|---|---|
| **Blocker** | A broken build or page, a check from the list above, a security defect, or a contradiction of an active spec | Request changes. |
| **Major** | A real defect a visitor meets, or a convention breach that will propagate | Request changes, unless the author states why it is deferred. |
| **Minor** | Naming, comment density, small clarity wins | Note it; does not hold the commit. |

When signals conflict, pick the higher severity and say why. A defect in code the change did not touch
is reported apart, as pre-existing.

## Reporting a review

State what you actually checked and what you ran: the skills and references you loaded, the files no
Skill Router row matches, and each check that did not run, with the reason. A finding without a concrete
failure path is a question, not a finding.
