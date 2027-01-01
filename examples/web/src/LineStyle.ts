import type { LineChoice } from "@style-controls/web";

/** How the line of the page is drawn. */
export interface LineStyle {
  readonly kind: LineKind;
  readonly width: number;
  /** As `#rrggbb`, or null for the default color. */
  readonly color: string | null;
}

export type LineKind = "solid" | "dashed" | "dashDot" | "dotted" | "longDash";

/** The line styles of Matplotlib, and one with dashes of its own. */
export const LINE_KINDS: readonly LineChoice<LineKind>[] = [
  { value: "solid", label: "Solid", width: 2, pattern: "solid" },
  { value: "dashed", label: "Dashed", width: 2, pattern: [7.4, 3.2] },
  { value: "dashDot", label: "Dash-dot", width: 2, pattern: [12.8, 3.2, 2, 3.2] },
  { value: "dotted", label: "Dotted", width: 2, pattern: [2, 3.3] },
  { value: "longDash", label: "Long dash", width: 2, pattern: [20, 5] },
];

export const LINE_WIDTHS: readonly LineChoice<number>[] = [1, 2, 3, 4, 6, 8].map((width) => ({
  value: width,
  label: `${width} px`,
  width,
  pattern: "solid",
}));

export const DEFAULT_STYLE: LineStyle = { kind: "dashDot", width: 3, color: null };
export const DEFAULT_COLOR = "#191919";
