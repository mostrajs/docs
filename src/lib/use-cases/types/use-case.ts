/** One thing you build with Mostra, with a page of its own. */
export type UseCase = {
  slug: string
  title: string
  /** One sentence: what you build, on the use case's card and under its page's heading. */
  summary: string
  route: string
  /** A PNG's path from the project's root, shown in the use case's share image. */
  shareScreenshot: string
}
