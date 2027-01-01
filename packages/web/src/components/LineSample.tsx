import type { ReactElement } from "react";

import type { LinePattern } from "@/domain/LineChoice.js";

export interface LineSampleProps {
  /** In pixels. */
  readonly width: number;
  readonly pattern: LinePattern;
  /** Any color of style sheets. */
  readonly color: string;
}

/** Line going across the place it is in. */
export function LineSample({ width, pattern, color }: LineSampleProps): ReactElement {
  if (typeof pattern === "string") {
    return <span className="sc-line" style={{ borderTop: `${width}px ${pattern} ${color}` }} />;
  }
  return (
    <svg className="sc-line" height={width} aria-hidden="true">
      <line x2="100%" y1={width / 2} y2={width / 2} stroke={color} strokeWidth={width} strokeDasharray={pattern.join(" ")} />
    </svg>
  );
}
