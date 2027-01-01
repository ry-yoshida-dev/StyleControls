import { Fragment, type ReactElement, type ReactNode, useEffect, useRef } from "react";

import type { PopupAnchor } from "@/domain/PopupAnchor.js";

import { Popup } from "./Popup.js";

/** Entry of a menu. */
export interface MenuItem {
  readonly label: string;
  readonly icon?: ReactNode;
  /** Keys that do the same, or another remark. */
  readonly hint?: string;
  readonly isDisabled?: boolean;
  readonly onSelect: () => void;
}

export interface PopupMenuProps {
  readonly anchor: PopupAnchor;
  readonly label: string;
  /** Entries in groups, which a line separates. */
  readonly groups: readonly (readonly MenuItem[])[];
  /** Called when the menu is left, also after an entry was chosen and before it is carried out. */
  readonly onClose: () => void;
}

/** Menu of commands. */
export function PopupMenu({ anchor, label, groups, onClose }: PopupMenuProps): ReactElement {
  const listRef = useRef<HTMLDivElement>(null);
  useEffect(() => {
    listRef.current?.querySelector("button")?.focus();
  }, [anchor]);
  return (
    <Popup anchor={anchor} label={label} role="menu" onClose={onClose}>
      <div ref={listRef} className="sc-menu">
        {groups.map((items, index) => (
          <Fragment key={items[0]?.label ?? index}>
            {index > 0 && <hr />}
            {items.map(({ label: text, icon, hint, isDisabled = false, onSelect }) => (
              <button
                key={text}
                type="button"
                role="menuitem"
                disabled={isDisabled}
                onClick={() => {
                  onClose();
                  onSelect();
                }}
              >
                {icon}
                {text}
                {hint !== undefined && <kbd>{hint}</kbd>}
              </button>
            ))}
          </Fragment>
        ))}
      </div>
    </Popup>
  );
}
