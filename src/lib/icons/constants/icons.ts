import type { IconShape } from "@/lib/icons/types/icon-shape"

/**
 * The site's icons, drawn on a grid of 40 by 40 in the style of its illustrations: boxes with square
 * corners and a hard side, and one blue part, which says what the icon is about.
 */
export const icons = {
  /** A block goes first on a page, over another. */
  editing: [
    { x: 3, y: 3, width: 30, height: 30, depth: 4 },
    { x: 8, y: 8, width: 20, height: 8, fill: "blue" },
    { x: 8, y: 20, width: 20, height: 8 },
  ],
  /** The published version is in front of an older one. */
  publishing: [
    { x: 3, y: 3, width: 22, height: 24 },
    { x: 11, y: 9, width: 22, height: 24, fill: "blue", depth: 4 },
    { path: "M16.5 21l4 4 7.5-8", style: "white-line" },
  ],
  /** A store's page, with a banner under the bar of its window. */
  storefront: [
    { x: 3, y: 4, width: 30, height: 29, depth: 4 },
    { x: 3, y: 4, width: 30, height: 7, fill: "tint" },
    { x: 3, y: 11, width: 30, height: 11, fill: "blue" },
    { path: "M8 27.5h12", style: "ink-line" },
  ],

  /** A formatted text: a bold letter over a line. */
  richtext: [
    { x: 3, y: 3, width: 30, height: 30, depth: 4 },
    { path: "M9 8h18v5h-6.5v10h-5v-10h-6.5z", style: "blue-fill" },
    { path: "M9 28h18", style: "ink-line" },
  ],
  /** An image. */
  media: [
    { x: 3, y: 5, width: 30, height: 26, depth: 4 },
    { path: "M4 30v-3l9-11 8 9 4-4 7 7v2z", style: "blue-fill" },
    { x: 23, y: 10, width: 5, height: 5 },
  ],
  /** One document leads to another. */
  relationship: [
    { x: 3, y: 4, width: 15, height: 11 },
    { path: "M10.5 16v12.5h7", style: "ink-line" },
    { x: 19, y: 22, width: 15, height: 12, fill: "blue", depth: 4 },
  ],
  /** An input with a word and the text cursor. */
  text: [
    { x: 3, y: 10, width: 30, height: 17, depth: 4 },
    { path: "M8 18.5h9", style: "ink-line" },
    { path: "M22 14v9", style: "blue-line" },
  ],
  /** An input with several lines, the last one being written. */
  textarea: [
    { x: 3, y: 4, width: 30, height: 28, depth: 4 },
    { path: "M8 11.5h20M8 18h20", style: "ink-line" },
    { path: "M8 24.5h10", style: "blue-line" },
  ],
  /** An input with the number sign. */
  number: [
    { x: 3, y: 3, width: 30, height: 30, depth: 4 },
    {
      path: "M15.5 9l-2 18M22.5 9l-2 18M9.5 14.5h18M8.5 21.5h18",
      style: "blue-line",
    },
  ],
  /** A switch that is on. */
  boolean: [
    { x: 3, y: 10, width: 30, height: 17, fill: "blue", depth: 4 },
    { x: 18, y: 10, width: 15, height: 17 },
  ],
  /** A calendar with one day chosen. */
  date: [
    { x: 3, y: 6, width: 30, height: 27, depth: 4 },
    { x: 3, y: 6, width: 30, height: 8, fill: "tint" },
    { path: "M11 2.5v6M25 2.5v6", style: "ink-line" },
    { x: 18, y: 19, width: 9, height: 9, fill: "blue" },
  ],
  /** A closed dropdown. */
  select: [
    { x: 3, y: 10, width: 30, height: 17, depth: 4 },
    { path: "M8 18.5h8", style: "ink-line" },
    { x: 21, y: 10, width: 12, height: 17, fill: "blue" },
    { path: "M24 17l3 3.5 3-3.5", style: "white-line" },
  ],
  /** An input with its list of options open, and one of them chosen. */
  combobox: [
    { x: 3, y: 3, width: 30, height: 30, depth: 4 },
    { path: "M8 8h8", style: "ink-line" },
    { x: 3, y: 13, width: 30, height: 10, fill: "blue" },
    { path: "M8 28h14", style: "ink-line" },
  ],
  /** Three chips. */
  text_list: [
    { x: 3, y: 6, width: 15, height: 10, fill: "blue", depth: 2 },
    { x: 25, y: 6, width: 10, height: 10, depth: 2 },
    { x: 3, y: 23, width: 22, height: 10, depth: 2 },
  ],
  /** The last part of an address, after its slash. */
  slug: [
    { x: 3, y: 10, width: 30, height: 17, depth: 4 },
    { path: "M9.5 23l4.5-9", style: "blue-line" },
    { path: "M18 18.5h10", style: "ink-line" },
  ],
  /** An arrow that leaves a page. */
  url: [
    { x: 3, y: 11, width: 22, height: 22, depth: 4 },
    { path: "M14 22l18-18M21 4.5h11.5v11.5", style: "blue-line" },
  ],

  /** A mark that something needs a correction. */
  error: [
    { x: 3, y: 3, width: 30, height: 30, depth: 4 },
    { path: "M15.5 8h5v12h-5zM15.5 23h5v5h-5z", style: "blue-fill" },
  ],
  /** A form with fields of different sizes. */
  form: [
    { x: 3, y: 3, width: 30, height: 30, depth: 4 },
    { x: 8, y: 8, width: 8, height: 8, fill: "blue" },
    { x: 20, y: 8, width: 8, height: 8 },
    { x: 8, y: 21, width: 20, height: 7 },
  ],
  /** A list with one row found. */
  table: [
    { x: 3, y: 4, width: 30, height: 29, depth: 4 },
    { x: 3, y: 4, width: 30, height: 7, fill: "tint" },
    { x: 3, y: 18, width: 30, height: 8, fill: "blue" },
    { path: "M14 4v29", style: "ink-line" },
  ],
  /** A component of your own, as the brackets of its tag. */
  component: [
    { x: 3, y: 3, width: 30, height: 30, depth: 4 },
    { path: "M14.5 11l-7 7 7 7M21.5 11l7 7-7 7", style: "blue-line" },
  ],
  /** The Admin's menu, with one item open beside it. */
  menu: [
    { x: 3, y: 4, width: 30, height: 29, depth: 4 },
    { x: 3, y: 4, width: 12, height: 29, fill: "tint" },
    { x: 3, y: 13, width: 12, height: 8, fill: "blue" },
    { path: "M20 12h8M20 18.5h8M20 25h8", style: "ink-line" },
  ],
  /** An answer of an API, as the braces of its JSON. */
  json: [
    { x: 3, y: 3, width: 30, height: 30, depth: 4 },
    {
      path: "M15.5 9.5h-4v6l-3 2.5 3 2.5v6h4M20.5 9.5h4v6l3 2.5-3 2.5v6h-4",
      style: "blue-line",
    },
  ],
  /** A formatted text on a store's page. */
  rendered_text: [
    { x: 3, y: 4, width: 30, height: 29, depth: 4 },
    { x: 3, y: 4, width: 30, height: 7, fill: "tint" },
    { path: "M8 15h11v4h-3.5v9h-4v-9h-3.5z", style: "blue-fill" },
    { path: "M22 21h6M22 27h6", style: "ink-line" },
  ],
  /** The menu over a store's page. */
  navigation: [
    { x: 3, y: 4, width: 30, height: 29, depth: 4 },
    { x: 3, y: 4, width: 30, height: 11, fill: "blue" },
    { path: "M7 9.5h5M15.5 9.5h5M24 9.5h5", style: "white-line" },
  ],
  /** Two sources that go through one workflow. */
  workflow: [
    { path: "M9 13v5.5h19v-5.5M18.5 18.5v5", style: "ink-line" },
    { x: 3, y: 4, width: 12, height: 9 },
    { x: 22, y: 4, width: 12, height: 9 },
    { x: 9, y: 24, width: 19, height: 9, fill: "blue", depth: 4 },
  ],
  /** A text and its version in another language. */
  translation: [
    { x: 3, y: 3, width: 20, height: 17 },
    { path: "M8 9h10", style: "ink-line" },
    { x: 13, y: 13, width: 20, height: 20, fill: "blue", depth: 4 },
    { path: "M18 29l5-12 5 12M19.5 25.5h7", style: "white-line" },
  ],
  /** Two shelves where files are kept. */
  storage: [
    { x: 3, y: 5, width: 30, height: 14, depth: 4 },
    { x: 3, y: 19, width: 30, height: 14, depth: 4 },
    { path: "M8 9h6v6h-6zM8 23h6v6h-6z", style: "blue-fill" },
    { path: "M19 12h9M19 26h9", style: "ink-line" },
  ],
  /** Settings, as sliders. */
  settings: [
    { x: 3, y: 3, width: 30, height: 30, depth: 4 },
    { path: "M8 12.5h20M8 23.5h20", style: "ink-line" },
    { x: 19, y: 8, width: 5, height: 9, fill: "blue" },
    { x: 11, y: 19, width: 5, height: 9, fill: "blue" },
  ],
  /** A product, as a parcel with its tape. */
  product: [
    { x: 3, y: 3, width: 30, height: 30, depth: 4 },
    { x: 13, y: 3, width: 10, height: 13, fill: "blue" },
    { path: "M8 27.5h9", style: "ink-line" },
  ],
  /** A terminal where a coding agent works: a prompt and its cursor. */
  agent: [
    { x: 3, y: 3, width: 30, height: 30, depth: 4 },
    { x: 3, y: 3, width: 30, height: 7, fill: "tint" },
    { path: "M9 16l5 4.5-5 4.5", style: "ink-line" },
    { path: "M17 25.5h10", style: "blue-line" },
  ],
} satisfies Record<string, IconShape[]>

/** The name of an icon. */
export type IconName = keyof typeof icons
