import { featureAreas } from "@/lib/features/constants/feature-areas"
import type {
  FeatureArea,
  FeatureAreaSlug,
} from "@/lib/features/types/feature-area"

/**
 * Takes the feature area a slug names.
 *
 * @param slug - The area's slug.
 * @returns The area.
 * @throws When no area has the slug, which fails the build.
 */
export function getFeatureArea(slug: FeatureAreaSlug): FeatureArea {
  const area = featureAreas.find((featureArea) => featureArea.slug === slug)
  if (!area) {
    throw new Error(`No feature area has the slug "${slug}"`)
  }
  return area
}
