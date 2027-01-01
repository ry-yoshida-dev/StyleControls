import { useCallback, useState } from "react";

import { anchorTo, type PopupAnchor } from "@/domain/PopupAnchor.js";

/** Popup that a control opens and closes. */
export interface PopupHandle {
  /** Place of the popup, or null while it is closed. */
  readonly anchor: PopupAnchor | null;
  /** Opens the popup at a control, or closes it. */
  readonly toggle: (control: Element) => void;
  readonly close: () => void;
}

/** Keeps whether a popup is open. `onClose` is called when it is left, such as to give the keyboard back. */
export function usePopup(onClose?: () => void): PopupHandle {
  const [anchor, setAnchor] = useState<PopupAnchor | null>(null);
  const close = useCallback(() => {
    setAnchor(null);
    onClose?.();
  }, [onClose]);
  const toggle = useCallback((control: Element) => setAnchor((current) => (current === null ? anchorTo(control) : null)), []);
  return { anchor, toggle, close };
}
