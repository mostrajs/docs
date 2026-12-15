/**
 * Formats the path of the hard side to the right of a box and under it, which the illustrations have in
 * place of a shadow. The box starts at 0, 0.
 *
 * @param width - The box's width.
 * @param height - The box's height.
 * @param depth - How far the side reaches.
 * @returns The path's `d` attribute.
 */
export function formatHardSide(
  width: number,
  height: number,
  depth: number
): string {
  return `M${width} 0l${depth} ${depth}v${height}h${-width}l${-depth} ${-depth}h${width}z`
}
