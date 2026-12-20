import type { Feature } from "@/lib/features/types/feature"
import { cmsDocsRoute } from "@/lib/shared"

/**
 * Every feature of Mostra, by area, with what each lets you do today and what comes soon. A release that
 * ships a coming capability makes it `available`, as SDLC.md says.
 */
export const features: Feature[] = [
  {
    slug: "page-builder",
    icon: "editing",
    title: "Page builder",
    summary: "Editors build each page from the blocks you define",
    area: "editing",
    status: "available",
    docsUrl: `${cmsDocsRoute}/blocks`,
    capabilities: [
      {
        slug: "block-areas",
        title: "Add, move, and remove blocks on a page",
        status: "available",
      },
      {
        slug: "nested-blocks",
        title: "Nest blocks, such as cards inside a grid",
        status: "available",
      },
      {
        slug: "block-types",
        title: "Define your own block types in code",
        status: "available",
      },
    ],
  },
  {
    slug: "drafts-and-history",
    icon: "publishing",
    title: "Drafts, publishing, and history",
    summary:
      "Work on a draft, publish when it is ready, and go back to any version",
    area: "publishing",
    status: "available",
    docsUrl: `${cmsDocsRoute}/drafts`,
    capabilities: [
      {
        slug: "save-drafts",
        title: "Save without publishing",
        status: "available",
      },
      {
        slug: "publish",
        title: "Publish when ready, and unpublish at any time",
        status: "available",
      },
      {
        slug: "discard-changes",
        title: "Discard a draft and go back to the live page",
        status: "available",
      },
      {
        slug: "version-history",
        title: "See every version, and restore one",
        status: "available",
      },
      {
        slug: "edit-conflicts",
        title: "A warning when two people edit the same page",
        status: "available",
      },
      {
        slug: "draft-preview",
        title: "Preview a draft on your storefront",
        status: "coming-soon",
      },
      {
        slug: "autosave",
        title: "Changes save while you type",
        status: "coming-soon",
      },
    ],
  },
  {
    slug: "validation",
    icon: "error",
    title: "Errors before you save",
    summary:
      "Editors see what is wrong while they type, before anything is saved",
    area: "publishing",
    status: "available",
    docsUrl: `${cmsDocsRoute}/validation`,
    capabilities: [
      {
        slug: "errors-as-you-type",
        title: "Errors show while you type",
        status: "available",
      },
      {
        slug: "error-counts",
        title: "Each tab shows how many errors it has",
        status: "available",
      },
      {
        slug: "server-checks",
        title: "Every save is checked on the server too",
        status: "available",
      },
      {
        slug: "your-own-rules",
        title: "Add your own rules in code",
        status: "available",
      },
    ],
  },
  {
    slug: "rich-text",
    icon: "richtext",
    title: "Rich text editor",
    summary: "Write formatted text, with only the tools each field needs",
    area: "editing",
    status: "available",
    docsUrl: `${cmsDocsRoute}/rich-text`,
    capabilities: [
      {
        slug: "markdown-shortcuts",
        title: "Markdown shortcuts, such as `##` for a heading",
        status: "available",
      },
      {
        slug: "markdown-view",
        title: "Edit the text as Markdown",
        status: "available",
      },
      {
        slug: "full-screen",
        title: "Write in full screen",
        status: "available",
      },
      {
        slug: "drag-handle",
        title: "Drag paragraphs to reorder them",
        status: "available",
      },
      {
        slug: "text-formats",
        title: "Bold, italic, underline, code, and dividers",
        status: "available",
      },
      {
        slug: "rich-text-blocks",
        title: "Insert a block, such as a product card, between paragraphs",
        status: "coming-soon",
      },
    ],
  },
  {
    slug: "field-types",
    icon: "form",
    title: "Fields for any content",
    summary: "Thirteen field types, from plain text to links between documents",
    area: "editing",
    status: "available",
    docsUrl: `${cmsDocsRoute}/fields`,
    capabilities: [
      {
        slug: "basic-fields",
        title: "Text, numbers, dates, and switches",
        status: "available",
      },
      {
        slug: "selects",
        title: "Dropdowns and searchable lists",
        status: "available",
      },
      {
        slug: "relationships",
        title: "Link to another document, such as a post's category",
        status: "available",
      },
      {
        slug: "many-relationships",
        title: "Link to several documents, such as a post's tags",
        status: "available",
      },
      {
        slug: "relationship-titles",
        title: "See linked documents by their title in lists",
        status: "available",
      },
      {
        slug: "slugs",
        title: "URL slugs filled in from the title",
        status: "available",
      },
      {
        slug: "safe-links",
        title: "Links checked before they save",
        status: "available",
      },
      {
        slug: "relationship-picker",
        title: "Pick linked documents with no code of your own",
        status: "coming-soon",
      },
    ],
  },
  {
    slug: "media",
    icon: "media",
    title: "Images and files",
    summary: "Images and files, stored through Medusa's File Module",
    area: "editing",
    status: "available",
    docsUrl: `${cmsDocsRoute}/media`,
    capabilities: [
      {
        slug: "upload",
        title: "Upload images and files in the Admin",
        status: "available",
      },
      {
        slug: "file-types",
        title: "Limit the file types a field accepts",
        status: "available",
      },
      {
        slug: "media-providers",
        title: "Store files with Medusa's File Module or your own provider",
        status: "available",
      },
      {
        slug: "media-library",
        title: "Browse and reuse the files you uploaded",
        status: "coming-soon",
        package: "media",
      },
    ],
  },
  {
    slug: "tables",
    icon: "table",
    title: "Content lists",
    summary: "Find any page or post in a list you can filter, sort, and search",
    area: "editing",
    status: "available",
    docsUrl: `${cmsDocsRoute}/admin#tables`,
    capabilities: [
      {
        slug: "filters-and-sorting",
        title: "Filter and sort",
        status: "available",
      },
      { slug: "search", title: "Search", status: "available" },
      {
        slug: "page-or-drawer",
        title: "Edit on a page or in a drawer",
        status: "available",
      },
      {
        slug: "table-components",
        title: "Your own components in a column",
        status: "coming-soon",
      },
      {
        slug: "table-columns",
        title: "Pick the columns you see",
        status: "coming-soon",
      },
      {
        slug: "table-thumbnails",
        title: "Image thumbnails in lists",
        status: "coming-soon",
      },
      {
        slug: "relationship-filter",
        title: "Filter a list in the Admin by a linked document",
        status: "coming-soon",
      },
    ],
  },
  {
    slug: "own-fields",
    icon: "component",
    title: "Your own fields",
    summary: "Use Mostra's fields, or bring your own components",
    area: "editing",
    status: "available",
    docsUrl: `${cmsDocsRoute}/field-components`,
    capabilities: [
      {
        slug: "field-components",
        title:
          "Your own field components, such as your own relationship picker",
        status: "available",
      },
      {
        slug: "options-from-a-hook",
        title: "Options from your own code, such as your own API route",
        status: "available",
      },
      {
        slug: "medusa-fields",
        title: "Pick Medusa's products and categories with no code of your own",
        status: "available",
      },
    ],
  },
  {
    slug: "routes-and-singletons",
    icon: "menu",
    title: "Your Content section",
    summary:
      "Arrange the Content section and its forms the way your team works",
    area: "editing",
    status: "available",
    docsUrl: `${cmsDocsRoute}/admin#routes`,
    capabilities: [
      {
        slug: "routes",
        title: "Group your content into pages of the Admin",
        status: "available",
      },
      {
        slug: "table-buttons",
        title: "Jump to related content from a list",
        status: "available",
      },
      {
        slug: "singletons",
        title: "Settings that exist once, such as site settings",
        status: "available",
      },
      {
        slug: "sections-and-tabs",
        title: "Group fields into sections and tabs",
        status: "available",
      },
      {
        slug: "field-hints",
        title: "Help text under each field",
        status: "available",
      },
    ],
  },
  {
    slug: "read-content",
    icon: "json",
    title: "Store API",
    summary:
      "Your storefront reads what editors publish through Medusa's Store API",
    area: "storefront",
    status: "available",
    docsUrl: `${cmsDocsRoute}/store-api`,
    capabilities: [
      {
        slug: "select-fields",
        title: "Ask only for the fields you need",
        status: "available",
      },
      {
        slug: "pagination",
        title: "Page through long lists",
        status: "available",
      },
      {
        slug: "lookup-by-slug",
        title: "Find a page by its URL slug",
        status: "available",
      },
      {
        slug: "blocks-in-order",
        title: "Blocks in the order editors set",
        status: "available",
      },
      {
        slug: "filter-by-relation",
        title:
          "Filter a list by a linked document, such as posts with a given tag",
        status: "available",
      },
      {
        slug: "filter-by-date",
        title: "Filter by date, such as posts published this month",
        status: "available",
      },
      {
        slug: "combine-filters",
        title: "Combine filters with `$and` and `$or`",
        status: "available",
      },
      {
        slug: "related-documents",
        title:
          "Get linked documents in the same request, such as a post with its tags",
        status: "available",
      },
      {
        slug: "content-translations",
        title: "Content in your customer's language",
        status: "coming-soon",
      },
    ],
  },
  {
    slug: "rendering",
    icon: "rendered_text",
    title: "Rich text in your storefront",
    summary: "Show what editors write on your storefront, as React or HTML",
    area: "storefront",
    status: "available",
    docsUrl: `${cmsDocsRoute}/rich-text/rendering`,
    capabilities: [
      {
        slug: "react-renderer",
        title: "Render with a React component",
        status: "available",
      },
      { slug: "html-renderer", title: "Render as HTML", status: "available" },
      {
        slug: "without-medusa-backend",
        title: "Works without installing Medusa in your storefront",
        status: "available",
      },
    ],
  },
  {
    slug: "navigation",
    icon: "navigation",
    title: "Storefront menus",
    summary:
      "Editors build the header and footer menus from pages, products, and categories",
    area: "storefront",
    status: "coming-soon",
    capabilities: [],
  },
]
