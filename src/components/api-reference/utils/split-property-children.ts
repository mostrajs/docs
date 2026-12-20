import { Children, isValidElement, type ReactNode } from "react"
import { PropertyList } from "../property-list"

/**
 * Splits the children of a property into its description and the lists of properties nested under it.
 *
 * @param children - The property's children.
 * @returns The description's nodes, and the nested lists.
 */
export function splitPropertyChildren(children: ReactNode): {
  description: ReactNode[]
  nested: ReactNode[]
} {
  const description: ReactNode[] = []
  const nested: ReactNode[] = []

  for (const child of Children.toArray(children)) {
    if (isValidElement(child) && child.type === PropertyList) nested.push(child)
    else description.push(child)
  }

  return { description, nested }
}
