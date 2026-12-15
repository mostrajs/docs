import type { FeatureArea } from "@/lib/features/types/feature-area"
import { featuresRoute } from "@/lib/shared"

/** The feature areas, in the order the home page and `/features` show them. */
export const featureAreas: FeatureArea[] = [
  {
    slug: "editing",
    title: "Editing",
    summary:
      "Pages built from blocks, with rich text, media, and links between content",
    route: `${featuresRoute}/editing`,
    shareScreenshot: "src/assets/home/feature-blocks.png",
  },
  {
    slug: "publishing",
    title: "Publishing",
    summary:
      "Drafts, versions you can restore, and errors shown while editors type",
    route: `${featuresRoute}/publishing`,
    shareScreenshot: "src/assets/home/feature-drafts.png",
  },
  {
    slug: "storefront",
    title: "Storefront",
    summary:
      "Published content from the Store API, and rich text rendered as React or HTML",
    route: `${featuresRoute}/storefront`,
  },
]
