import { cmsDocsRoute, tutorialsRoute, useCasesRoute } from "@/lib/shared"
import type { UseCase } from "@/lib/use-cases/types/use-case"

/** The use cases, in the order the Product menu, the home page, and the footer show them. */
export const useCases: UseCase[] = [
  {
    slug: "pages",
    title: "Pages",
    summary:
      "A homepage, guides, and other pages, made of blocks your editors arrange",
    heading: "Editors build pages from your own blocks",
    lead: "You define the blocks once, in code. Editors use them to build the homepage, guides, and other pages in the Medusa Admin, and publish without a deploy.",
    route: `${useCasesRoute}/pages`,
    docsUrl: `${cmsDocsRoute}/blocks`,
    tutorialUrl: `${tutorialsRoute}/pages`,
    shareScreenshot: "src/assets/use-cases/pages-header.png",
  },
  {
    slug: "product-pages",
    title: "Product pages",
    summary:
      "A page for each Medusa product, with its specification, notes, and SEO",
    heading: "A content page for every Medusa product",
    lead: "Give a product its specification, notes, and SEO in a page of its own. Editors pick the product from the store's list, and your storefront shows the page with the product.",
    route: `${useCasesRoute}/product-pages`,
    docsUrl: `${cmsDocsRoute}/models`,
    tutorialUrl: `${tutorialsRoute}/product-pages`,
    shareScreenshot: "src/assets/use-cases/product-pages-header.png",
  },
  {
    slug: "settings",
    title: "Settings",
    summary:
      "One place for what every page shares: the homepage and the default SEO",
    heading: "Change the homepage without a deploy",
    lead: "Site settings name the homepage and hold the SEO every page falls back to. Editors change them in the Medusa Admin, and your storefront reads them from the Store API.",
    route: `${useCasesRoute}/settings`,
    docsUrl: `${cmsDocsRoute}/collections#singletons`,
    tutorialUrl: `${tutorialsRoute}/settings`,
    shareScreenshot: "src/assets/use-cases/settings-header.png",
  },
]
