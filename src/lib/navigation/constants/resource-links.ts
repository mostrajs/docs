import type { ComingSoonItem } from "@/lib/navigation/types/coming-soon-item"
import type { NavLink } from "@/lib/navigation/types/nav-link"
import { tutorialsPage } from "@/lib/tutorials/constants/tutorials-page"

/** The Learn column of the Resources menu. The footer's Resources column takes the pages that exist. */
export const learnLinks: (NavLink | ComingSoonItem)[] = [
  { text: tutorialsPage.title, url: tutorialsPage.route },
  { text: "Blog", status: "coming-soon" },
]

/** The Compare column of the Resources menu, a page for each tool. The footer takes those that exist. */
export const compareLinks: (NavLink | ComingSoonItem)[] = [
  { text: "Mostra vs Payload", status: "coming-soon" },
  { text: "Mostra vs Sanity", status: "coming-soon" },
]
