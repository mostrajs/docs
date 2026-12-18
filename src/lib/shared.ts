import { createGetUrl } from "fumadocs-core/source"

export const appName = "Mostra"
/** Mostra's blue, the background of the logo and of the share images. */
export const brandBlue = "#1D4ED8"
/** The dark of the illustrations and of the docs' share images, `--color-brand-ink` in the styles. */
export const brandInk = "#000319"
/**
 * The size of every share image, in pixels, which the pages' tags name too. It is twice the 1200 by 630 that the
 * networks ask for, so the image stays sharp on a screen with a pixel ratio of 2.
 */
export const shareImageSize = { width: 2400, height: 1260 }
/**
 * The home page's description, the opening sentence of the plugin's README without the Medusa version,
 * which the brand keeps to the texts that state compatibility.
 */
export const homeDescription =
  "Mostra is a CMS for Medusa that keeps your content in your store's own project."
/**
 * The line of the share images of the home page and the docs' overview. It does not say "CMS", as the
 * title over it on the home page's image does. The overview's own description, the README's opening
 * sentence, names the Medusa version.
 */
export const shareImageTagline =
  "Content for your Medusa store, kept in your Medusa project."
export const docsRoute = "/docs"
/** The CMS docs, which every link to the docs opens: `/docs` itself only redirects here. */
export const cmsDocsRoute = `${docsRoute}/cms`
/** The CMS docs' Getting started page, which the home page's "Get started" opens. */
export const cmsSetupRoute = `${cmsDocsRoute}/getting-started`
export const docsImageRoute = "/og/docs"
/** The pages of the feature areas, one under this route for each area. */
export const featuresRoute = "/features"
/** The use cases' pages, one under this route for each thing you build with Mostra. */
export const useCasesRoute = "/use-cases"
/** The page for developers: what their own code can do with the CMS. */
export const developersRoute = "/developers"
/** The tutorials, one under this route for each thing you build step by step. */
export const tutorialsRoute = "/tutorials"

/** The CMS's package on npm. */
export const cmsPackage = {
  name: "@mostrajs/cms",
}

/** The repository the CMS docs are written in, the Mostra monorepo, and the branch their edits go to. */
export const cmsRepository = {
  url: "https://github.com/mostrajs/mostra",
  editBranch: "develop",
}

/** The repository of this site, where the tutorials are written, and the branch their edits go to. */
export const siteRepository = {
  url: "https://github.com/mostrajs/docs",
  editBranch: "develop",
}

/** The CMS's releases on GitHub, with the notes of each version. */
export const cmsReleasesUrl = `${cmsRepository.url}/releases`

/** The repository's GitHub Discussions, where people propose a feature or ask about the CMS. */
export const cmsDiscussions = {
  ideasUrl: `${cmsRepository.url}/discussions/categories/ideas`,
  questionsUrl: `${cmsRepository.url}/discussions/categories/q-a`,
}

/**
 * The token of mostrajs.com in Cloudflare Web Analytics, which counts visits without cookies, so the
 * site needs no consent banner. The token is public, as every visitor's browser reads it.
 */
export const cloudflareAnalyticsToken = "1f83c950a9b3472ba55b0afb24c75ce6"

/** Medusa's site, which the wordmark in the trust strip opens. */
export const medusaUrl = "https://medusajs.com"

/** Codee's site in English, which "Built by Codee" in the footer opens. */
export const codeeUrl = "https://codee.dev/en/"

/**
 * The demo store's Admin. The query shows a button that signs the visitor in with the demo's account, which
 * may edit only content and products and is reset every day.
 */
export const demoAdminUrl =
  "https://demo-api.mostrajs.com/app/login?demo-user=true"

/** The demo store's storefront, which shows what a visitor publishes in the demo's Admin. */
export const demoStoreUrl = "https://demo.mostrajs.com"

/** The CMS's license file, on the branch the docs are edited on. */
export const cmsLicenseUrl = `${cmsRepository.url}/blob/${cmsRepository.editBranch}/LICENSE`

const getImageUrl = createGetUrl(docsImageRoute)

/**
 * Builds the route of a docs page's Open Graph image.
 *
 * @param page - The page's slugs and locale.
 * @returns The route's segments and its URL.
 */
export function buildPageImageUrl(page: { slugs: string[]; locale?: string }) {
  const segments = [...page.slugs, "image.png"]

  return { segments, url: getImageUrl(segments, page.locale) }
}
