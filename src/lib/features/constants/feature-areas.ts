import type { FeatureArea } from "@/lib/features/types/feature-area"
import { featuresRoute } from "@/lib/shared"

/** The feature areas, in the order the Product menu, the home page, and the footer show them. */
export const featureAreas: FeatureArea[] = [
  {
    slug: "editing",
    title: "Editing",
    summary: "What editors use to write and arrange your content",
    route: `${featuresRoute}/editing`,
    shareScreenshot: "src/assets/home/feature-blocks.png",
  },
  {
    slug: "publishing",
    title: "Publishing",
    summary: "From a first draft to a page on your storefront",
    route: `${featuresRoute}/publishing`,
    shareScreenshot: "src/assets/home/feature-drafts.png",
  },
  {
    slug: "customization",
    title: "Customization",
    summary: "Shape your content and the Admin around your store",
    route: `${featuresRoute}/customization`,
    shareScreenshot: "src/assets/home/code-to-admin-specification.png",
  },
  {
    slug: "storefront",
    title: "Storefront",
    summary: "How your storefront reads and shows what editors publish",
    route: `${featuresRoute}/storefront`,
  },
]
