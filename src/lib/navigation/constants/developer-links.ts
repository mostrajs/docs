import { developersPage } from "@/lib/developers/constants/developers-page"
import type { NavLink } from "@/lib/navigation/types/nav-link"
import { getFeatureArea } from "@/lib/features/get-feature-area"

const storefrontArea = getFeatureArea("storefront")

/**
 * The product pages for developers, which show code more than the Admin: the Build column of the
 * Developers menu, and the first links of the footer's Developers column.
 */
export const developerLinks: NavLink[] = [
  { text: "Overview", url: developersPage.route },
  { text: storefrontArea.title, url: storefrontArea.route },
]
