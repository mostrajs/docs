import { communityLinks } from "@/lib/navigation/constants/community-links"
import { developerLinks } from "@/lib/navigation/constants/developer-links"
import { docsLinks } from "@/lib/navigation/constants/docs-links"
import { featureLinks } from "@/lib/navigation/constants/feature-links"
import {
  compareLinks,
  learnLinks,
} from "@/lib/navigation/constants/resource-links"
import type { SiteMenu } from "@/lib/navigation/types/site-menu"
import { useCases } from "@/lib/use-cases/constants/use-cases"

/**
 * The items of the product pages' navigation, from left to right, which the header and its mobile panel
 * show. Product is what an editor or a client sees in the Admin, and Developers is what is built in code.
 */
export const siteMenus: SiteMenu[] = [
  {
    label: "Product",
    columns: [
      {
        heading: "Use cases",
        links: useCases.map((useCase) => ({
          text: useCase.title,
          url: useCase.route,
        })),
      },
      {
        heading: "Features",
        links: featureLinks,
      },
    ],
  },
  {
    label: "Developers",
    columns: [
      { heading: "Build", links: developerLinks },
      { heading: "Docs", links: docsLinks },
      { heading: "Community", links: communityLinks },
    ],
  },
  {
    label: "Resources",
    columns: [
      { heading: "Learn", links: learnLinks },
      { heading: "Compare", links: compareLinks },
    ],
  },
]
