import type { ReactNode } from "react"
import { formatStatusTitle } from "./utils/format-status-title"

export type ApiResponseProps = {
  /** The HTTP status, such as `200`. */
  status: string
  children?: ReactNode
}

/**
 * One response of a route, as a row that opens on what the route answers with the status. A success
 * starts open, and an error starts closed, with a badge.
 *
 * @param props - The status and what the route answers with it.
 * @returns The row.
 */
export function ApiResponse({ status, children }: ApiResponseProps) {
  const isError = Number(status) >= 400

  return (
    <details className="group border-b py-2" open={!isError}>
      <summary className="not-prose flex cursor-pointer list-none items-center justify-between gap-4 [&::-webkit-details-marker]:hidden">
        <span className="text-[0.875rem] font-medium text-fd-foreground">
          {formatStatusTitle(status)}
        </span>
        <span className="flex items-center gap-3">
          {isError && (
            <span className="rounded-md border border-red-200 bg-red-50 px-1.5 text-xs text-red-700 dark:border-red-900 dark:bg-red-950 dark:text-red-300">
              Error
            </span>
          )}
          <svg
            aria-hidden="true"
            viewBox="0 0 12 12"
            className="size-3 stroke-current text-fd-muted-foreground transition-transform group-open:rotate-45"
          >
            <path d="M6 1.5v9M1.5 6h9" strokeWidth="1.5" />
          </svg>
        </span>
      </summary>
      <div className="text-[0.875rem] [&>:first-child]:mt-2">{children}</div>
    </details>
  )
}
