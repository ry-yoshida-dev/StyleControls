import type { ReactElement } from "react";

import { popupStyles } from "./popupStyles.js";
import { tokens } from "./tokens.js";
import { toolbarStyles } from "./toolbarStyles.js";

const STYLE_SHEET = [tokens, toolbarStyles, popupStyles].join("\n");

/** Style sheet of the controls, put into the page once however often it is rendered. */
export function ControlStyles(): ReactElement {
  return (
    <style href="style-controls" precedence="default">
      {STYLE_SHEET}
    </style>
  );
}
