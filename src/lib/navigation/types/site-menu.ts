import type { ComingSoonItem } from "@/lib/navigation/types/coming-soon-item"
import type { NavLink } from "@/lib/navigation/types/nav-link"

/** One column of a dropdown: a small heading, its links, and the pages that come soon. */
export type SiteMenuColumn = {
  heading: string
  links: (NavLink | ComingSoonItem)[]
}

/**
 * One item of the product pages' navigation: a menu whose dropdown has columns of links. Its label opens
 * the dropdown, never a page, so every item works the same way.
 */
export type SiteMenu = {
  label: string
  columns: SiteMenuColumn[]
}
