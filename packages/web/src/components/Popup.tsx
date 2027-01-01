import { type KeyboardEvent, type ReactElement, type ReactNode, useEffect, useLayoutEffect, useRef } from "react";

import { placePopup } from "@/domain/placePopup.js";
import type { PopupAnchor } from "@/domain/PopupAnchor.js";

export interface PopupProps {
  readonly anchor: PopupAnchor;
  readonly label: string;
  readonly role: "dialog" | "menu";
  /** Called when Escape or a place outside is pressed. */
  readonly onClose: () => void;
  readonly children: ReactNode;
}

/** Floating panel above the whole page, closed by pressing Escape or outside it. The arrow keys move between its controls. */
export function Popup({ anchor, label, role, onClose, children }: PopupProps): ReactElement {
  const panelRef = useRef<HTMLDivElement>(null);

  useLayoutEffect(() => {
    const panel = panelRef.current;
    if (panel === null) {
      return undefined;
    }
    panel.showPopover();
    // Keys reach the popup from the start; its content may move the focus on.
    panel.focus();
    const place = (): void => {
      const { left, top } = placePopup(anchor, panel.getBoundingClientRect(), { width: window.innerWidth, height: window.innerHeight });
      panel.style.left = `${left}px`;
      panel.style.top = `${top}px`;
    };
    place();
    // Content that grows, such as on another tab, stays inside the window.
    const observer = new ResizeObserver(place);
    observer.observe(panel);
    return () => {
      observer.disconnect();
      panel.hidePopover();
    };
  }, [anchor]);

  useEffect(() => {
    const closeOutside = ({ target }: PointerEvent): void => {
      if (target instanceof Node && panelRef.current?.contains(target) !== true && anchor.control?.contains(target) !== true) {
        onClose();
      }
    };
    document.addEventListener("pointerdown", closeOutside, true);
    return () => document.removeEventListener("pointerdown", closeOutside, true);
  }, [anchor, onClose]);

  const handleKey = (event: KeyboardEvent<HTMLDivElement>): void => {
    if (event.nativeEvent.isComposing) {
      return;
    }
    if (event.key === "Escape") {
      event.stopPropagation();
      onClose();
    } else if (event.key === "ArrowDown" || event.key === "ArrowUp") {
      event.preventDefault();
      moveFocus(event.currentTarget, event.key === "ArrowDown" ? 1 : -1);
    }
  };

  return (
    <div ref={panelRef} popover="manual" tabIndex={-1} className="sc-popup" role={role} aria-label={label} onKeyDown={handleKey}>
      {children}
    </div>
  );
}

function moveFocus(panel: HTMLElement, step: 1 | -1): void {
  const controls = [...panel.querySelectorAll<HTMLElement>("input, button:not(:disabled)")];
  const current = controls.findIndex((control) => control === document.activeElement);
  const next = current < 0 ? (step > 0 ? 0 : controls.length - 1) : current + step;
  controls[next]?.focus();
}
