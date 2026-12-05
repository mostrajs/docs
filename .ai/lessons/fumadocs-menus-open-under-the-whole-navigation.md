---
{"title": "Fumadocs menus open under the whole navigation", "modules": ["site"], "areas": ["site"], "topics": ["fumadocs", "ui"]}
---

# Fumadocs menus open under the whole navigation

A `menu` in Fumadocs' `links` cannot open a dropdown under its own item. In fumadocs-ui 16.19.7,
`layouts/home/slots/header.js` draws every menu's content in one `NavigationMenu.Positioner` anchored
to the whole list of links, `anchor: listRef`, with the class `w-(--anchor-width)`. Each menu's
content is also a grid of cards, one to three columns wide. A menu with five items therefore opened
as a wide panel across the bar, and no option of `links` moves it under its item. The `on` option
and `menu.banner` only change what shows, not where.

The product's pages draw their own header for this reason, `src/components/site-header.astro` in
`MarketingLayout`, where each dropdown is positioned under its item with CSS. The docs keep Fumadocs'
navigation. Fumadocs also exports a `Popover` (`fumadocs-ui/components/ui/popover`) that opens under
its trigger, which is the way to go if a dropdown is ever needed inside Fumadocs' layout.

Rule: do not build a dropdown that must open under its own item from a Fumadocs `menu`. Use the
site's own header, or Fumadocs' `Popover` inside a `custom` link item.
