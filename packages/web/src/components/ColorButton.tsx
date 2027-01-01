import { type ReactElement, type ReactNode, useCallback } from "react";

import { usePopup } from "@/behaviors/usePopup.js";

import { ColorPalette, type ColorPaletteProps } from "./ColorPalette.js";
import { Popup } from "./Popup.js";
import { ToolButton } from "./ToolButton.js";

export interface ColorButtonProps extends ColorPaletteProps {
  readonly label: string;
  readonly icon: ReactNode;
  /** Any color of style sheets to show under the icon for no color. */
  readonly defaultColor: string;
  /** Called when the palette is left, also after a color was chosen. */
  readonly onClose?: () => void;
}

/** Tool showing the current color under its icon and opening the palette. */
export function ColorButton({ label, icon, defaultColor, onSelect, onClose, ...palette }: ColorButtonProps): ReactElement {
  const { anchor, toggle, close } = usePopup(onClose);
  const select = useCallback(
    (color: string | null) => {
      onSelect(color);
      close();
    },
    [onSelect, close],
  );
  return (
    <>
      <ToolButton label={label} isOpen={anchor !== null} onClick={({ currentTarget }) => toggle(currentTarget)}>
        {icon}
        <span className="sc-color-mark" style={{ background: palette.color ?? defaultColor }} />
      </ToolButton>
      {anchor !== null && (
        <Popup anchor={anchor} label={label} role="dialog" onClose={close}>
          <ColorPalette {...palette} onSelect={select} />
        </Popup>
      )}
    </>
  );
}
