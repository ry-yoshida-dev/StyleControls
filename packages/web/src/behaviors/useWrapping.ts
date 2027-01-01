import { type ReactNode, type RefObject, useLayoutEffect, useState } from "react";

/** Difference in pixels between tops of elements that are still in the same row, as they may differ in height. */
const ROW_TOLERANCE = 20;

/** Whether the content rendered into an element takes more than one row, now and after either changes. */
export function useWrapping(ref: RefObject<HTMLElement | null>, content: ReactNode): boolean {
  const [isWrapping, setIsWrapping] = useState(false);

  useLayoutEffect(() => setIsWrapping(hasRows(ref.current)), [ref, content]);

  useLayoutEffect(() => {
    const element = ref.current;
    if (element === null) {
      return undefined;
    }
    const observer = new ResizeObserver(() => setIsWrapping(hasRows(element)));
    observer.observe(element);
    return () => observer.disconnect();
  }, [ref]);
  return isWrapping;
}

function hasRows(element: HTMLElement | null): boolean {
  const items = element?.querySelectorAll<HTMLElement>(":scope > :not([popover], [hidden])") ?? [];
  const first = items[0];
  const last = items[items.length - 1];
  return first !== undefined && last !== undefined && last.offsetTop - first.offsetTop > ROW_TOLERANCE;
}
