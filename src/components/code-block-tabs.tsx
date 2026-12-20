import { CodeBlockTabs as FumadocsCodeBlockTabs } from "fumadocs-ui/components/codeblock"
import type { ComponentProps } from "react"

export type CodeBlockTabsProps = ComponentProps<typeof FumadocsCodeBlockTabs>

/**
 * The classes that make the tabs and their code smaller than Fumadocs': smaller corners and margin,
 * lower tabs, less padding around the code and 12px code. The code's parts are reached from here, as
 * Fumadocs renders them inside the tabs with no prop for their classes.
 */
const COMPACT_CLASSES = [
  "my-3 rounded-lg",
  "[&_[role=tab]]:py-1 [&_[role=tab]]:text-xs",
  "[&_figure]:rounded-b-lg [&_figure]:[--padding-left:--spacing(3)]",
  "[&_figure>div:last-child]:py-2 [&_figure>div:last-child]:text-xs",
].join(" ")

/**
 * Fumadocs' code block tabs, made compact so a column of examples takes less room.
 *
 * @param props - The tabs and their code blocks.
 * @returns The tabs.
 */
export function CodeBlockTabs({ className, ...props }: CodeBlockTabsProps) {
  const classes =
    typeof className === "string"
      ? `${COMPACT_CLASSES} ${className}`
      : COMPACT_CLASSES

  return <FumadocsCodeBlockTabs className={classes} {...props} />
}
