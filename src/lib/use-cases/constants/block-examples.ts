import type { CodeExample } from "@/lib/use-cases/types/code-example"

/**
 * The demo store's blocks, the simplest first: the file of each one's model, then the file of its config. Featured products leaves
 * out the demo's third source, the related products, which only a product's page has.
 */
export const BLOCK_EXAMPLES: CodeExample[] = [
  {
    label: "Text",
    code: `// src/modules/content/models/content-block-text.ts
import { model } from "@medusajs/framework/utils"
import { blockColumns } from "@mostrajs/cms"
import { ContentArea } from "./content-area"

export const ContentBlockText = model.define("content_block_text", {
  id: model.id({ prefix: "cnttext" }).primaryKey(),
  title: model.text().nullable(),
  body: model.text().nullable(),
  mostra_area: model.belongsTo(() => ContentArea, {
    mappedBy: "texts",
  }),
  ...blockColumns(),
})

// src/cms/blocks/text.ts
import type { BlockConfig } from "@mostrajs/cms"
import { ContentBlockText } from "../../modules/content/models/content-block-text"

export const textBlock: BlockConfig = {
  slug: "text",
  model: ContentBlockText,
  labels: { singular: "Text", plural: "Texts" },
  fields: {
    title: { type: "text", label: "Title" },
    body: { type: "richtext", label: "Text" },
  },
}`,
  },
  {
    label: "Image with text",
    code: `// src/modules/content/models/content-block-image-text.ts
import { model } from "@medusajs/framework/utils"
import { blockColumns } from "@mostrajs/cms"
import { ContentArea } from "./content-area"

export const ContentBlockImageText = model.define(
  "content_block_image_text",
  {
    id: model.id({ prefix: "cntimgtx" }).primaryKey(),
    title: model.text().nullable(),
    body: model.text().nullable(),
    image: model.text().nullable(),
    image_alt: model.text().nullable(),
    image_position: model.text().nullable(),
    mostra_area: model.belongsTo(() => ContentArea, {
      mappedBy: "image_texts",
    }),
    ...blockColumns(),
  }
)

// src/cms/blocks/image-text.ts
import type { BlockConfig } from "@mostrajs/cms"
import { ContentBlockImageText } from "../../modules/content/models/content-block-image-text"

export const imageTextBlock: BlockConfig = {
  slug: "image_text",
  model: ContentBlockImageText,
  labels: { singular: "Image with text", plural: "Images with text" },
  fields: {
    title: { type: "text", label: "Title" },
    body: { type: "richtext", label: "Text" },
    image: { type: "media", label: "Image", stores: "id" },
    image_alt: { type: "text", label: "Image description" },
    image_position: {
      type: "select",
      label: "Image position",
      options: [
        { value: "left", label: "Left" },
        { value: "right", label: "Right" },
      ],
    },
  },
}`,
  },
  {
    label: "Hero",
    code: `// src/modules/content/models/content-block-hero.ts
import { model } from "@medusajs/framework/utils"
import { blockColumns } from "@mostrajs/cms"
import { ContentArea } from "./content-area"

export const ContentBlockHero = model.define("content_block_hero", {
  id: model.id({ prefix: "cnthero" }).primaryKey(),
  title: model.text().nullable(),
  subtitle: model.text().nullable(),
  image: model.text().nullable(),
  image_alt: model.text().nullable(),
  cta_label: model.text().nullable(),
  cta_href: model.text().nullable(),
  mostra_area: model.belongsTo(() => ContentArea, {
    mappedBy: "heroes",
  }),
  ...blockColumns(),
})

// src/cms/blocks/hero.ts
import type { BlockConfig } from "@mostrajs/cms"
import { ContentBlockHero } from "../../modules/content/models/content-block-hero"

export const heroBlock: BlockConfig = {
  slug: "hero",
  model: ContentBlockHero,
  labels: { singular: "Hero", plural: "Heroes" },
  fields: {
    title: { type: "text", label: "Title" },
    subtitle: { type: "textarea", label: "Subtitle" },
    image: { type: "media", label: "Image", stores: "id" },
    image_alt: { type: "text", label: "Image description" },
    cta_label: { type: "text", label: "Button label" },
    cta_href: { type: "url", label: "Button link" },
  },
}`,
  },
  {
    label: "Category tiles",
    code: `// src/modules/content/models/content-block-category-tiles.ts
import { model } from "@medusajs/framework/utils"
import { blockColumns } from "@mostrajs/cms"
import { ContentArea } from "./content-area"

export const ContentBlockCategoryTiles = model.define(
  "content_block_category_tiles",
  {
    id: model.id({ prefix: "cntctile" }).primaryKey(),
    title: model.text().nullable(),
    category_ids: model.array().nullable(),
    mostra_area: model.belongsTo(() => ContentArea, {
      mappedBy: "category_tiles",
    }),
    ...blockColumns(),
  }
)

// src/cms/blocks/category-tiles.ts
import type { BlockConfig } from "@mostrajs/cms"
import { ContentBlockCategoryTiles } from "../../modules/content/models/content-block-category-tiles"

export const categoryTilesBlock: BlockConfig = {
  slug: "category_tiles",
  model: ContentBlockCategoryTiles,
  labels: { singular: "Category tiles", plural: "Category tiles" },
  fields: {
    title: { type: "text", label: "Title" },
    category_ids: {
      type: "combobox",
      label: "Categories",
      multiple: true,
      max: 6,
      options: { hook: "mostra:product-categories" },
    },
  },
}`,
  },
  {
    label: "Featured products",
    code: `// src/modules/content/models/content-block-featured-products.ts
import { model } from "@medusajs/framework/utils"
import { blockColumns } from "@mostrajs/cms"
import { ContentArea } from "./content-area"

export const ContentBlockFeaturedProducts = model.define(
  "content_block_featured_products",
  {
    id: model.id({ prefix: "cntfprod" }).primaryKey(),
    title: model.text().nullable(),
    source: model.enum(["picked", "category"]).nullable(),
    product_ids: model.array().nullable(),
    category_id: model.text().nullable(),
    mostra_area: model.belongsTo(() => ContentArea, {
      mappedBy: "featured_products",
    }),
    ...blockColumns(),
  }
)

// src/cms/blocks/featured-products.ts
import type { BlockConfig } from "@mostrajs/cms"
import { ContentBlockFeaturedProducts } from "../../modules/content/models/content-block-featured-products"

export const featuredProductsBlock: BlockConfig = {
  slug: "featured_products",
  model: ContentBlockFeaturedProducts,
  labels: {
    singular: "Featured products",
    plural: "Featured products",
  },
  fields: {
    title: { type: "text", label: "Title" },
    source: {
      type: "select",
      label: "Products to show",
      options: [
        { value: "picked", label: "Picked products" },
        { value: "category", label: "Products from a category" },
      ],
    },
    product_ids: {
      type: "combobox",
      label: "Products",
      multiple: true,
      max: 8,
      options: { hook: "mostra:products" },
    },
    category_id: {
      type: "combobox",
      label: "Category",
      options: { hook: "mostra:product-categories" },
    },
  },
}`,
  },
  {
    label: "Cards",
    code: `// src/modules/content/models/content-block-card-grid.ts
import { model } from "@medusajs/framework/utils"
import { blockColumns } from "@mostrajs/cms"
import { ContentArea } from "./content-area"

export const ContentBlockCardGrid = model.define(
  "content_block_card_grid",
  {
    id: model.id({ prefix: "cntcgrid" }).primaryKey(),
    title: model.text().nullable(),
    mostra_area: model.belongsTo(() => ContentArea, {
      mappedBy: "card_grids",
    }),
    ...blockColumns(),
  }
)

// src/modules/content/models/content-block-card.ts
import { model } from "@medusajs/framework/utils"
import { blockColumns } from "@mostrajs/cms"
import { ContentArea } from "./content-area"

export const ContentBlockCard = model.define("content_block_card", {
  id: model.id({ prefix: "cntcard" }).primaryKey(),
  title: model.text().nullable(),
  text: model.text().nullable(),
  image: model.text().nullable(),
  image_alt: model.text().nullable(),
  link: model.text().nullable(),
  mostra_area: model.belongsTo(() => ContentArea, {
    mappedBy: "cards",
  }),
  ...blockColumns(),
})

// src/cms/blocks/cards.ts
import type { BlockConfig } from "@mostrajs/cms"
import { ContentBlockCard } from "../../modules/content/models/content-block-card"
import { ContentBlockCardGrid } from "../../modules/content/models/content-block-card-grid"

export const cardGridBlock: BlockConfig = {
  slug: "card_grid",
  model: ContentBlockCardGrid,
  labels: { singular: "Cards", plural: "Cards" },
  fields: {
    title: { type: "text", label: "Title" },
  },
  // A block can hold blocks of its own
  areas: {
    items: {
      label: "Cards",
      blocks: ["card"],
      minRows: 1,
      maxRows: 6,
    },
  },
}

export const cardBlock: BlockConfig = {
  slug: "card",
  model: ContentBlockCard,
  labels: { singular: "Card", plural: "Cards" },
  fields: {
    title: { type: "text", label: "Title" },
    text: { type: "textarea", label: "Text" },
    image: { type: "media", label: "Image", stores: "id" },
    image_alt: { type: "text", label: "Image description" },
    link: { type: "url", label: "Link" },
  },
}`,
  },
]
