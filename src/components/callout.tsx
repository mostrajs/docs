import { Callout as FumadocsCallout } from "fumadocs-ui/components/callout"
import type { ComponentProps } from "react"

export type CalloutProps = ComponentProps<typeof FumadocsCallout>

/** The classes that hide the bar and give its place to the padding. */
const NO_BAR_CLASSES = "ps-3 [&>[role=none]]:hidden"

/**
 * Fumadocs' callout without the colored bar on its left: the icon already shows the callout's type.
 *
 * The bar is the container's only child with `role="none"`, which Fumadocs gives no prop to leave
 * out, so a class hides it. Fumadocs merges the classes, so `ps-3` replaces its `ps-1`.
 *
 * @param props - The callout's type, title and content.
 * @returns The callout.
 */
export function Callout({ className, ...props }: CalloutProps) {
  const classes = className ? `${NO_BAR_CLASSES} ${className}` : NO_BAR_CLASSES

  return <FumadocsCallout className={classes} {...props} />
}
