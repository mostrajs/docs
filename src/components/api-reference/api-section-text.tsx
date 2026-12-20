import type { ReactNode } from "react"

export type ApiSectionTextProps = {
  children?: ReactNode
}

/**
 * The text column of a section of a page of routes.
 *
 * @param props - The text.
 * @returns The column.
 */
export function ApiSectionText({ children }: ApiSectionTextProps) {
  return <div className="min-w-0">{children}</div>
}
