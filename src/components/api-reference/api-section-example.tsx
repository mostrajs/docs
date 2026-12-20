import type { ReactNode } from "react"

export type ApiSectionExampleProps = {
  children?: ReactNode
}

/**
 * The examples column of a section of a page of routes. Beside the text, it stays in view while the
 * text scrolls.
 *
 * @param props - The examples.
 * @returns The column.
 */
export function ApiSectionExample({ children }: ApiSectionExampleProps) {
  return (
    <div className="min-w-0 @min-[68rem]:sticky @min-[68rem]:top-24">
      {children}
    </div>
  )
}
