---
{"title": "yarn typecheck skips .astro files", "modules": [], "areas": ["tooling"], "topics": ["astro", "tooling"]}
---

# yarn typecheck skips .astro files

`yarn typecheck` runs `astro sync && tsc --noEmit`. `tsc` reads `.ts` and `.tsx` files only, so the
frontmatter and the expressions of every `.astro` file go unchecked: a prop of the wrong type, a prop
a component does not declare, or a slug that matches no table passes the check. Only `astro check`
type-checks `.astro` files, and it needs `@astrojs/check`, which the repository does not install.
`yarn build` renders the pages and fails on errors that throw while rendering, but it does not run a
type check either.

The gate therefore misses a class of mistakes in components and pages. In the site's pages, a
`BuiltFrom` slug that names no feature, or a `FeatureRow` given an image and code at once, would pass
lint, typecheck, and format.

Rule: after changing `.astro` files, check what the type checker cannot, such as the slugs and keys
a page passes to a table, and say in the report that `.astro` files were not type-checked. Adding
`@astrojs/check` to the gate is a dependency decision for the user.
