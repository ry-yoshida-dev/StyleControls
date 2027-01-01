import type { PopupAnchor } from "./PopupAnchor.js";

interface Size {
  readonly width: number;
  readonly height: number;
}

const WINDOW_MARGIN = 6;
const ANCHOR_GAP = 3;

/** Corner of a popup: below its anchor, or above when there is no room, and inside the window. */
export function placePopup(anchor: PopupAnchor, popup: Size, window: Size): { readonly left: number; readonly top: number } {
  const below = anchor.bottom + ANCHOR_GAP;
  const top = below + popup.height + WINDOW_MARGIN > window.height ? anchor.top - popup.height - ANCHOR_GAP : below;
  return {
    left: Math.max(WINDOW_MARGIN, Math.min(anchor.left, window.width - popup.width - WINDOW_MARGIN)),
    top: Math.max(WINDOW_MARGIN, top),
  };
}
