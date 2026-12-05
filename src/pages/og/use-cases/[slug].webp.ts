import type { APIRoute, GetStaticPaths } from "astro"
import { buildOgImageResponse } from "@/components/og-image"
import { useCases } from "@/lib/use-cases/constants/use-cases"
import type { UseCase } from "@/lib/use-cases/types/use-case"

export const prerender = true

export const getStaticPaths = (() =>
  useCases.map((useCase) => ({
    params: { slug: useCase.slug },
    props: { useCase },
  }))) satisfies GetStaticPaths

export const GET: APIRoute<{ useCase: UseCase }> = ({ props }) =>
  buildOgImageResponse({
    eyebrow: "Use cases",
    title: props.useCase.title,
    description: props.useCase.summary,
    screenshot: props.useCase.shareScreenshot,
  })
