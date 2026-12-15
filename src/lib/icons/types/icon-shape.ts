/** A box of an icon, with the outline every box has. */
export type IconBox = {
  x: number
  y: number
  width: number
  height: number
  /** What fills the box. Left out, it is white. Blue is for the one part the icon is about. */
  fill?: "blue" | "tint"
  /** How far the box's hard side reaches. Left out, the box is flat. */
  depth?: number
}

/** A line or a filled shape of an icon, as an SVG path. */
export type IconPath = {
  path: string
  style: "ink-line" | "blue-line" | "white-line" | "blue-fill"
}

/** One part of an icon. The parts are drawn in their order, the later over the earlier. */
export type IconShape = IconBox | IconPath
