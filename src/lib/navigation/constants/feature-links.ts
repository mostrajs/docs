import type { NavLink } from "@/lib/navigation/types/nav-link"
import { featuresRoute } from "@/lib/shared"

/**
 * The strongest features by name, each opening its section of a page, then every feature on `/features`:
 * the Features column of the Product menu and of the footer.
 */
export const featureLinks: NavLink[] = [
  { text: "Page builder", url: `${featuresRoute}/editing#blocks` },
  { text: "Drafts and publishing", url: `${featuresRoute}/publishing#drafts` },
  { text: "Rich text editor", url: `${featuresRoute}#rich-text` },
  { text: "Store API", url: `${featuresRoute}/storefront#store-api` },
  { text: "All features", url: featuresRoute },
]
