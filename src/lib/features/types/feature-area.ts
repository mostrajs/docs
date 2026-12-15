/** The slug of a feature area, the last segment of its page's route. */
export type FeatureAreaSlug = "editing" | "publishing" | "storefront"

/** One feature area: a page of the site, and a group of features on `/features`. */
export type FeatureArea = {
  slug: FeatureAreaSlug
  title: string
  /** One sentence: the area's description on its card, on `/features`, and under its page's heading. */
  summary: string
  route: string
}
