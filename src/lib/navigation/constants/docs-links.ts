import type { NavLink } from "@/lib/navigation/types/nav-link"
import { cmsDocsRoute, cmsSetupRoute } from "@/lib/shared"

/** The links of the Docs menu and of the footer's Docs column, in that order. */
export const docsLinks: NavLink[] = [
  { text: "Getting started", url: cmsSetupRoute },
  { text: "Developer docs", url: cmsDocsRoute },
  { text: "User guide", url: `${cmsDocsRoute}/user-guide` },
  { text: "Store API", url: `${cmsDocsRoute}/store-api` },
]
