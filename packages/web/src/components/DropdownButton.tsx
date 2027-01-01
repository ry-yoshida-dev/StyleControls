import type { ReactElement, ReactNode } from "react";

import { COMMON_ICONS } from "@/domain/commonIcons.js";

import { Icon } from "./Icon.js";

export interface DropdownButtonProps {
  readonly label: string;
  /** In pixels, whatever the button shows. */
  readonly width: number;
  readonly isOpen: boolean;
  /** Called with the button, to place the popup at. */
  readonly onToggle: (button: HTMLButtonElement) => void;
  /** What is chosen now. */
  readonly children: ReactNode;
}

/** Button showing the current choice and opening the others. */
export function DropdownButton({ label, width, isOpen, onToggle, children }: DropdownButtonProps): ReactElement {
  return (
    <button
      type="button"
      className="sc-dropdown"
      style={{ width }}
      aria-label={label}
      title={label}
      aria-haspopup="dialog"
      aria-expanded={isOpen}
      onClick={({ currentTarget }) => onToggle(currentTarget)}
    >
      <span>{children}</span>
      <Icon shapes={COMMON_ICONS.chevronDown} />
    </button>
  );
}
