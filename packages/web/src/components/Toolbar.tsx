import type { ReactElement, ReactNode } from "react";

import { keepFocus } from "@/behaviors/keepFocus.js";

export interface ToolbarProps {
  readonly label: string;
  readonly children: ReactNode;
}

/** Row of tools, going on in further rows where there is no room. Pressing one leaves the focus where it is, such as in the text being edited. */
export function Toolbar({ label, children }: ToolbarProps): ReactElement {
  return (
    <div className="sc-toolbar" role="toolbar" aria-label={label} onPointerDown={keepFocus}>
      {children}
    </div>
  );
}
