import type { ReactElement, ReactNode } from "react";

import { usePopup } from "@/behaviors/usePopup.js";

import { type MenuItem, PopupMenu } from "./PopupMenu.js";
import { ToolButton } from "./ToolButton.js";

export interface MenuButtonProps {
  readonly label: string;
  readonly icon: ReactNode;
  /** Given for a button that also shows whether something is on. */
  readonly isPressed?: boolean;
  /** Entries in groups, which a line separates. */
  readonly groups: readonly (readonly MenuItem[])[];
  /** Called when the menu is left, also after an entry was chosen and before it is carried out. */
  readonly onClose?: () => void;
}

/** Tool opening a menu. */
export function MenuButton({ label, icon, isPressed, groups, onClose }: MenuButtonProps): ReactElement {
  const { anchor, toggle, close } = usePopup(onClose);
  return (
    <>
      <ToolButton
        label={label}
        {...(isPressed !== undefined && { isPressed })}
        isOpen={anchor !== null}
        onClick={({ currentTarget }) => toggle(currentTarget)}
      >
        {icon}
      </ToolButton>
      {anchor !== null && <PopupMenu anchor={anchor} label={label} groups={groups} onClose={close} />}
    </>
  );
}
