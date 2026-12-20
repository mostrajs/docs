import type { ReactNode } from "react"

export type ApiSectionProps = {
  children?: ReactNode
}

/**
 * A section of a page of routes, its examples under its text, or beside it once the column of text
 * is 68rem wide. The width of the column decides, not the window's, as the sidebar and the table of
 * contents take a share of the window.
 *
 * @param props - The section's text and examples.
 * @returns The section.
 */
export function ApiSection({ children }: ApiSectionProps) {
  return (
    <div className="@container">
      <div className="grid items-start gap-x-6 @min-[68rem]:grid-cols-[minmax(0,1fr)_minmax(0,1fr)]">
        {children}
      </div>
    </div>
  )
}
