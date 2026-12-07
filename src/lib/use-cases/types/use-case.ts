/** One thing you build with Mostra, with a page of its own. */
export type UseCase = {
  slug: string
  /** The short name the menus, the cards, and the line above the page's heading show. */
  title: string
  /** One sentence: what you build, on the use case's card and in its page's description. */
  summary: string
  /** The page's heading: what the use case gives the store. */
  heading: string
  /** The text under the page's heading: who does what, and where it shows. */
  lead: string
  route: string
  /** The docs page the use case starts from. */
  docsUrl: string
  /** The tutorial that builds the use case, with all of its code. */
  tutorialUrl: string
  /** A PNG's path from the project's root, shown in the use case's share image. */
  shareScreenshot: string
}
