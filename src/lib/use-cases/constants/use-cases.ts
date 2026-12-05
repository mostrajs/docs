import { useCasesRoute } from "@/lib/shared"
import type { UseCase } from "@/lib/use-cases/types/use-case"

/** The use cases, in the order the Product menu, the home page, and the footer show them. */
export const useCases: UseCase[] = [
  {
    slug: "pages",
    title: "Pages",
    summary:
      "A homepage, landing pages, and guides, made of blocks your editors arrange",
    route: `${useCasesRoute}/pages`,
    shareScreenshot: "src/assets/use-cases/pages-header.png",
  },
  {
    slug: "product-pages",
    title: "Product pages",
    summary:
      "A page for each Medusa product, with its specification, notes, and SEO",
    route: `${useCasesRoute}/product-pages`,
    shareScreenshot: "src/assets/use-cases/product-pages-header.png",
  },
  {
    slug: "settings",
    title: "Settings",
    summary:
      "One place for what every page shares: the homepage and the default SEO",
    route: `${useCasesRoute}/settings`,
    shareScreenshot: "src/assets/use-cases/settings-header.png",
  },
]
