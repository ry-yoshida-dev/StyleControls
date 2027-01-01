import type { PointerEvent, ReactElement, ReactNode } from "react";

export interface ToolbarProps {
  readonly label: string;
  readonly children: ReactNode;
}

/** Row of tools. Pressing one leaves the focus where it is, such as in the text being edited. */
export function Toolbar({ label, children }: ToolbarProps): ReactElement {
  return (
    <div className="sc-toolbar" role="toolbar" aria-label={label} onPointerDown={keepFocus}>
      {children}
    </div>
  );
}

function keepFocus(event: PointerEvent): void {
  if (event.target instanceof Element && event.target.closest("input, [popover]") === null) {
    event.preventDefault();
  }
}
