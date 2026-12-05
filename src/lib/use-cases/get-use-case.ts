import { useCases } from "@/lib/use-cases/constants/use-cases"
import type { UseCase } from "@/lib/use-cases/types/use-case"

/**
 * Takes the use case a slug names.
 *
 * @param slug - The use case's slug.
 * @returns The use case.
 * @throws When no use case has the slug, which fails the build.
 */
export function getUseCase(slug: string): UseCase {
  const useCase = useCases.find((candidate) => candidate.slug === slug)
  if (!useCase) {
    throw new Error(`No use case has the slug "${slug}"`)
  }
  return useCase
}
