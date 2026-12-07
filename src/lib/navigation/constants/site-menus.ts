import { developersPage } from "@/lib/developers/constants/developers-page"
import { communityLinks } from "@/lib/navigation/constants/community-links"
import { docsLinks } from "@/lib/navigation/constants/docs-links"
import {
  compareLinks,
  learnLinks,
} from "@/lib/navigation/constants/resource-links"
import type { SiteMenu } from "@/lib/navigation/types/site-menu"
import { featuresRoute } from "@/lib/shared"
import { useCases } from "@/lib/use-cases/constants/use-cases"

/** The items of the product pages' navigation, from left to right, which the header and its mobile panel show. */
export const siteMenus: SiteMenu[] = [
  {
    label: "Product",
    // The use cases, then the strongest features by name, each opening its section of an area's page,
    // then every feature on `/features`.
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
        links: [
          { text: "Page builder", url: `${featuresRoute}/editing#blocks` },
          {
            text: "Drafts and publishing",
            url: `${featuresRoute}/publishing#drafts`,
          },
          { text: "Rich text editor", url: `${featuresRoute}#rich-text` },
          { text: "Store API", url: `${featuresRoute}/storefront#store-api` },
          { text: "All features", url: featuresRoute },
        ],
      },
    ],
  },
  {
    label: "Developers",
    url: developersPage.route,
    columns: [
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
