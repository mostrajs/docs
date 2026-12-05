import type { NavLink } from "@/lib/navigation/types/nav-link"

/** One column of a dropdown: a small heading and its links. */
export type SiteMenuColumn = {
  heading: string
  links: NavLink[]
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
