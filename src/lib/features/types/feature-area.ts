/** The slug of a feature area, the last segment of its page's route. */
export type FeatureAreaSlug =
  "editing" | "publishing" | "customization" | "storefront"

/** One feature area: a page of the site, and a group of features on `/features`. */
export type FeatureArea = {
  slug: FeatureAreaSlug
  title: string
  /** One sentence: the area's description in the menu, on its card, and under its page's heading. */
  summary: string
  route: string
  /**
   * A PNG's path from the project's root, shown in the area's share image. Left out, the image holds
   * text only.
   */
  shareScreenshot?: string
}
