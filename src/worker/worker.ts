/** The bindings wrangler.jsonc gives the Worker. */
type Env = {
  /** The built site, `dist/`. */
  ASSETS: { fetch: (request: Request) => Promise<Response> }
}

/** The first and the last byte of a range, both included. */
type ByteRange = { start: number; end: number }

/**
 * Reads a `Range` header that asks for one range of bytes.
 *
 * @param header - The header's value, such as `bytes=0-99`, `bytes=100-` or `bytes=-100`.
 * @param size - The size of the file in bytes.
 * @returns The range within the file, `"unsatisfiable"` when the file has none of its bytes, or
 *   `undefined` for several ranges or a malformed one, which a server answers with the whole file.
 */
const parseByteRange = (
  header: string,
  size: number
): ByteRange | "unsatisfiable" | undefined => {
  const match = /^bytes=(\d*)-(\d*)$/.exec(header.trim())
  if (!match || (!match[1] && !match[2])) {
    return undefined
  }

  const [, first, last] = match
  if (!first) {
    const length = Math.min(Number(last), size)
    return length > 0
      ? { start: size - length, end: size - 1 }
      : "unsatisfiable"
  }

  const start = Number(first)
  const end = last ? Math.min(Number(last), size - 1) : size - 1
  if (last && Number(last) < start) {
    return undefined
  }
  return start < size ? { start, end } : "unsatisfiable"
}

/**
 * Serves the videos with support for byte ranges, which Safari needs to play them. Cloudflare answers a
 * range request for a static file with the whole file.
 *
 * wrangler.jsonc runs the Worker first for `/videos/*` only. It also runs for some addresses that match
 * no file, so every other request goes to the static files as it came.
 */
export default {
  /**
   * Answers one request.
   *
   * @param request - The visitor's request.
   * @param env - The Worker's bindings.
   * @returns The requested part of a video, or the answer of the static files.
   */
  async fetch(request: Request, env: Env): Promise<Response> {
    const rangeHeader = request.headers.get("Range")
    const { pathname } = new URL(request.url)
    if (
      request.method !== "GET" ||
      !rangeHeader ||
      !pathname.startsWith("/videos/")
    ) {
      return env.ASSETS.fetch(request)
    }

    const response = await env.ASSETS.fetch(request)
    const ifRange = request.headers.get("If-Range")
    if (
      response.status !== 200 ||
      (ifRange && ifRange !== response.headers.get("ETag"))
    ) {
      return response
    }

    const file = await response.arrayBuffer()
    const range = parseByteRange(rangeHeader, file.byteLength)
    const headers = new Headers(response.headers)
    headers.set("Accept-Ranges", "bytes")
    headers.delete("Content-Length")

    if (!range) {
      return new Response(file, { headers })
    }
    if (range === "unsatisfiable") {
      headers.set("Content-Range", `bytes */${file.byteLength}`)
      return new Response(null, { status: 416, headers })
    }

    headers.set(
      "Content-Range",
      `bytes ${range.start}-${range.end}/${file.byteLength}`
    )
    return new Response(file.slice(range.start, range.end + 1), {
      status: 206,
      headers,
    })
  },
}
