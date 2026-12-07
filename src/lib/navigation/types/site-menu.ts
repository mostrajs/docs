import type { ComingSoonItem } from "@/lib/navigation/types/coming-soon-item"
import type { NavLink } from "@/lib/navigation/types/nav-link"

/** One column of a dropdown: a small heading, its links, and the pages that come soon. */
export type SiteMenuColumn = {
  heading: string
  links: (NavLink | ComingSoonItem)[]
}

/**
 * One item of the product pages' navigation: a plain link, or a menu whose dropdown holds columns of
 * links. A menu with a `url` opens that page too.
 */
export type SiteMenu = {
  label: string
  url?: string
  columns?: SiteMenuColumn[]
}
