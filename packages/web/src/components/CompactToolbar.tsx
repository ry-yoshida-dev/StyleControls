import { type ReactElement, useCallback, useEffect, useRef, useState } from "react";

import { keepFocus } from "@/behaviors/keepFocus.js";
import { useWrapping } from "@/behaviors/useWrapping.js";
import { COMMON_ICONS } from "@/domain/commonIcons.js";

import { Icon } from "./Icon.js";
import type { ToolbarProps } from "./Toolbar.js";
import { ToolButton } from "./ToolButton.js";

export interface CompactToolbarProps extends ToolbarProps {
  /** Name of the button showing the tools there is no room for. */
  readonly moreLabel: string;
}

/** One row of tools. Those there is no room for are shown over the page below by a button at its end. */
export function CompactToolbar({ label, moreLabel, children }: CompactToolbarProps): ReactElement {
  const toolbarRef = useRef<HTMLDivElement>(null);
  const toolsRef = useRef<HTMLDivElement>(null);
  const isWrapping = useWrapping(toolsRef, children);
  const [isOpen, setIsOpen] = useState(false);
  const isShowingAll = isOpen && isWrapping;
  const close = useCallback(() => setIsOpen(false), []);

  useEffect(() => {
    if (!isShowingAll) {
      return undefined;
    }
    const closeOutside = ({ target }: PointerEvent): void => {
      if (target instanceof Node && toolbarRef.current?.contains(target) !== true) {
        close();
      }
    };
    // Popups keep the Escape that closes them to themselves.
    const closeOnEscape = ({ key }: KeyboardEvent): void => {
      if (key === "Escape") {
        close();
      }
    };
    document.addEventListener("pointerdown", closeOutside, true);
    document.addEventListener("keydown", closeOnEscape);
    return () => {
      document.removeEventListener("pointerdown", closeOutside, true);
      document.removeEventListener("keydown", closeOnEscape);
    };
  }, [isShowingAll, close]);

  return (
    <div
      ref={toolbarRef}
      className="sc-toolbar sc-compact"
      role="toolbar"
      aria-label={label}
      data-open={isShowingAll}
      onPointerDown={keepFocus}
    >
      <div
        ref={toolsRef}
        className="sc-compact-tools"
        onFocus={({ target, currentTarget }) => {
          // The keyboard also reaches the tools that are out of sight.
          if (target.getBoundingClientRect().top > currentTarget.getBoundingClientRect().bottom) {
            setIsOpen(true);
          }
        }}
      >
        {children}
      </div>
      {isWrapping && (
        <ToolButton label={moreLabel} isOpen={isShowingAll} onClick={() => setIsOpen(!isShowingAll)}>
          <Icon shapes={COMMON_ICONS.more} />
        </ToolButton>
      )}
    </div>
  );
}
