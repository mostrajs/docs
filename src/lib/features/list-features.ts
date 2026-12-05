import { features } from "@/lib/features/constants/features"
import type { Feature } from "@/lib/features/types/feature"
import type { FeatureAreaSlug } from "@/lib/features/types/feature-area"

/**
 * Lists an area's features in the order the site shows them: those that work today first, then those
 * that come soon, each group in the order of the data.
 *
 * @param area - The feature area.
 * @returns The area's features, empty when it has none.
 */
export function listFeatures(area: FeatureAreaSlug): Feature[] {
  const areaFeatures = features.filter((feature) => feature.area === area)

  return [
    ...areaFeatures.filter((feature) => feature.status === "available"),
    ...areaFeatures.filter((feature) => feature.status !== "available"),
  ]
}
