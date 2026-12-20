import type { ReactNode } from "react"
import { splitPropertyChildren } from "./utils/split-property-children"

export type PropertyProps = {
  /** The names in code, such as `limit`. */
  names?: string[]
  /** A name in words, such as "a filterable field". */
  label?: string
  type?: string
  optional?: boolean
  required?: boolean
  children?: ReactNode
}

/**
 * One row of a list of properties: the name, the type and whether it is optional, with the
 * description below. A property with properties nested under it opens to show them.
 *
 * @param props - The property and its children.
 * @returns The row.
 */
export function Property({
  names = [],
  label,
  type,
  optional,
  required,
  children,
}: PropertyProps) {
  const { description, nested } = splitPropertyChildren(children)
  const header = (
    <span className="not-prose flex flex-wrap items-baseline gap-x-2">
      {names.length > 0 && (
        <span className="font-mono text-[0.875rem] font-medium text-fd-foreground">
          {names.join(", ")}
        </span>
      )}
      {label && (
        <span className="text-[0.875rem] font-medium italic text-fd-foreground">
          {label}
        </span>
      )}
      {type && <span className="text-xs text-fd-muted-foreground">{type}</span>}
      {optional && <span className="text-xs text-fd-primary">optional</span>}
      {required && <span className="text-xs text-red-600">required</span>}
    </span>
  )
  const text = description.length > 0 && (
    <div className="text-[0.875rem] [&_p]:my-1">{description}</div>
  )

  if (nested.length === 0) {
    return (
      <div className="border-b py-2 ps-5">
        {header}
        {text}
      </div>
    )
  }

  return (
    <details className="group border-b py-2">
      <summary className="flex cursor-pointer list-none gap-2 [&::-webkit-details-marker]:hidden">
        <svg
          aria-hidden="true"
          viewBox="0 0 12 12"
          className="mt-1.5 size-3 shrink-0 fill-current text-fd-muted-foreground transition-transform group-open:rotate-90"
        >
          <path d="M3 1.5v9L9.5 6z" />
        </svg>
        <span className="min-w-0">
          {header}
          {text}
        </span>
      </summary>
      <div className="ps-5">{nested}</div>
    </details>
  )
}
