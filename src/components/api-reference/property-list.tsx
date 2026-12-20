import type { ReactNode } from "react"

export type PropertyListProps = {
  children?: ReactNode
}

/**
 * The rows of a list of properties, such as a route's query parameters, each row parted from the next
 * by a line, as an API reference shows them.
 *
 * @param props - The rows.
 * @returns The list.
 */
export function PropertyList({ children }: PropertyListProps) {
  return <div className="my-3 border-t">{children}</div>
}
