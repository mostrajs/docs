import type { FeatureAreaSlug } from "@/lib/features/types/feature-area"
import type { IconName } from "@/lib/icons/constants/icons"

/** One thing a feature lets you do, which works today or comes soon. */
export type FeatureCapability = {
  /** The capability's anchor on `/features`, unique among every feature and capability. */
  slug: string
  title: string
  status: "available" | "coming-soon"
  /** The Mostra package it ships in, when that is not `@mostrajs/cms`, without the `@mostrajs/` scope. */
  package?: "media"
}

/** What every feature has, whether it works today or comes soon. */
type FeatureBase = {
  /** The feature's anchor on `/features`, unique among every feature and capability. */
  slug: string
  /** The icon over the feature's title on its card. */
  icon: IconName
  title: string
  /** One line that says what the feature gives a developer or an editor. */
  summary: string
  area: FeatureAreaSlug
  /** What the feature lets you do, today's first. */
  capabilities: FeatureCapability[]
}

/**
 * One feature of Mostra, a card on `/features`: one that works today, with the docs page that explains
 * it, or one that comes soon as a whole, which has no docs page yet.
 */
export type Feature = FeatureBase &
  ({ status: "available"; docsUrl: string } | { status: "coming-soon" })
