import type { ReactElement } from "react";

import type { LineChoice } from "@/domain/LineChoice.js";

import { LineSample } from "./LineSample.js";

export interface LinePickerProps<Value extends string | number> {
  /** Name of what is chosen. */
  readonly label: string;
  readonly lines: readonly LineChoice<Value>[];
  /** Line chosen now, or null for none of them. */
  readonly value: Value | null;
  /** Color the lines are shown in. */
  readonly color: string;
  readonly onSelect: (value: Value) => void;
}

/** Lines to choose from, each shown as it is drawn. */
export function LinePicker<Value extends string | number>({
  label,
  lines,
  value: chosen,
  color,
  onSelect,
}: LinePickerProps<Value>): ReactElement {
  return (
    <div className="sc-lines" role="group" aria-label={label}>
      {lines.map(({ value, label: name, width, pattern }) => (
        <button key={value} type="button" aria-label={name} title={name} aria-pressed={value === chosen} onClick={() => onSelect(value)}>
          <LineSample width={width} pattern={pattern} color={color} />
        </button>
      ))}
    </div>
  );
}
