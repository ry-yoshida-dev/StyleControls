/** A named pattern, drawn as in style sheets, or the lengths of dashes and gaps in pixels, taken in turn. */
export type LinePattern = "solid" | "dashed" | "dotted" | "double" | readonly number[];

/** Line offered to choose: its kind, its width, or both. */
export interface LineChoice<Value extends string | number> {
  readonly value: Value;
  readonly label: string;
  /** In pixels. */
  readonly width: number;
  readonly pattern: LinePattern;
}
