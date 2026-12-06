import type { ImageMetadata } from "astro"
import pagesHeader from "@/assets/use-cases/pages-header.png"
import productPagesHeader from "@/assets/use-cases/product-pages-header.png"
import settingsHeader from "@/assets/use-cases/settings-header.png"
import { useCases } from "@/lib/use-cases/constants/use-cases"

/** Each use case's screenshot and what it shows, by the use case's slug. */
const SCREENSHOTS: Record<string, { image: ImageMetadata; imageAlt: string }> =
  {
    pages: {
      image: pagesHeader,
      imageAlt:
        "The Home page's blocks in the Medusa Admin, with its Hero block open to its title, subtitle, image, and button",
    },
    "product-pages": {
      image: productPagesHeader,
      imageAlt:
        "A coffee's product page in the Medusa Admin, with the list of the store's products open in its Product field",
    },
    settings: {
      image: settingsHeader,
      imageAlt:
        "The site settings in the Medusa Admin: the homepage, the default SEO, and the store's name",
    },
  }

/**
 * Lists the use cases as cards with a screenshot, each opening its page.
 *
 * @param exceptSlug - The use case to leave out, as on its own page.
 * @returns The cards, in the use cases' order.
 */
export const listUseCaseCards = (exceptSlug?: string) =>
  useCases
    .filter((useCase) => useCase.slug !== exceptSlug)
    .map((useCase) => ({
      title: useCase.title,
      text: useCase.summary,
      url: useCase.route,
      ...SCREENSHOTS[useCase.slug],
    }))
