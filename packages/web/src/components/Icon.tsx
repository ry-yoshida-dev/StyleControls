import type { ReactElement } from "react";

import type { IconShape } from "@/domain/IconShape.js";

export interface IconProps {
  readonly shapes: readonly IconShape[];
}

/** Line icon, hidden from screen readers; the control it is in carries the label. */
export function Icon({ shapes }: IconProps): ReactElement {
  return (
    <svg className="sc-icon" viewBox="0 0 20 20" aria-hidden="true">
      {shapes.map(({ path, tone }) => (
        <path key={path} d={path} className={tone === undefined ? undefined : `sc-icon-${tone}`} />
      ))}
    </svg>
  );
}
