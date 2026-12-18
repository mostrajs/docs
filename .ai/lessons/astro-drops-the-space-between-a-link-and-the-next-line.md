---
{"title": "Astro drops the space between a link and the next line", "modules": [], "areas": ["site"], "topics": ["astro", "ui"]}
---

# Astro drops the space between a link and the next line

In an `.astro` file, Prettier puts a long `<a>` on lines of its own, so the text after it starts on the next
line:

```astro
<p>
  <a href={demoStoreUrl}>The demo store</a>
  shows what you publish.
</p>
```

Astro compresses the HTML it renders and removes the whitespace between `</a>` and the text on the next
line. The page then shows "The demo storeshows what you publish." Lint, typecheck and the format check all
pass, so only the page in a browser shows it. Text before a link that ends on its own line loses its space
the same way, as "Built by" in `site-footer.astro` would.

Rule: where text continues after an element on the next line, or ends on the line before one, write the
space as `{" "}` beside the tag, as in `</a>{" "}`. Look at a sentence with a link in a browser before the
change is reported.
