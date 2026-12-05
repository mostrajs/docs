import type { NavLink } from "@/lib/navigation/types/nav-link"
import { cmsDiscussions, cmsReleasesUrl } from "@/lib/shared"

/** The places to follow and join the work, in the Docs menu and the footer's Community column. */
export const communityLinks: NavLink[] = [
  { text: "Releases", url: cmsReleasesUrl },
  { text: "Share an idea", url: cmsDiscussions.ideasUrl },
  { text: "Ask a question", url: cmsDiscussions.questionsUrl },
]
