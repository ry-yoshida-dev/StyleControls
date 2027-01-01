import type { PointerEvent } from "react";

/** Leave the focus where it is when a tool is pressed, such as in the text being edited. */
export function keepFocus(event: PointerEvent): void {
  if (event.target instanceof Element && event.target.closest("input, [popover]") === null) {
    event.preventDefault();
  }
}
