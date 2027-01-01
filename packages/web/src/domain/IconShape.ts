/** One line of an icon, on a canvas of 20 by 20. */
export interface IconShape {
  /** Path in the notation of the `d` attribute of SVG. */
  readonly path: string;
  /** How it differs from a plain line. */
  readonly tone?: "filled" | "tint" | "faint" | "accent" | "danger";
}
