/** The reason phrase of each HTTP status the routes answer. */
const STATUS_REASONS: Record<string, string> = {
  "200": "OK",
  "400": "Bad Request",
  "401": "Unauthorized",
  "404": "Not Found",
  "409": "Conflict",
  "422": "Unprocessable Entity",
  "500": "Internal Server Error",
}

/**
 * Formats the title of a response, its status with the status's reason phrase, such as `404 Not Found`.
 *
 * @param status - The HTTP status, such as `404`.
 * @returns The title, or the status alone when it has no known reason phrase.
 */
export function formatStatusTitle(status: string): string {
  const reason = STATUS_REASONS[status]

  return reason ? `${status} ${reason}` : status
}
