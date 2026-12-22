import type { NavLink } from "@/lib/navigation/types/nav-link"
import { cmsDocsRoute, cmsSetupRoute } from "@/lib/shared"

/** The docs' links in the Developers menu and in the footer's Developers column, in that order. */
export const docsLinks: NavLink[] = [
  { text: "Getting started", url: cmsSetupRoute },
  { text: "AI agents", url: `${cmsDocsRoute}/ai-agents` },
  { text: "Developer docs", url: cmsDocsRoute },
  { text: "User guide", url: `${cmsDocsRoute}/user-guide` },
  { text: "Store API reference", url: `${cmsDocsRoute}/store-api` },
]
