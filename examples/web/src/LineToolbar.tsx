import {
  ColorButton,
  COMMON_ICONS,
  DropdownButton,
  Icon,
  LinePicker,
  LineSample,
  MenuButton,
  Popup,
  Toolbar,
  ToolbarSeparator,
  ToolButton,
  usePopup,
} from "@style-controls/web";
import type { ReactElement } from "react";

import { DEFAULT_COLOR, DEFAULT_STYLE, LINE_KINDS, LINE_WIDTHS, type LineStyle } from "./LineStyle.js";

export interface LineToolbarProps {
  readonly style: LineStyle;
  readonly onChange: (style: LineStyle) => void;
}

/** The controls in popups of a toolbar. */
export function LineToolbar({ style, onChange }: LineToolbarProps): ReactElement {
  const { anchor, toggle, close } = usePopup();
  const color = style.color ?? DEFAULT_COLOR;
  const kind = LINE_KINDS.find(({ value }) => value === style.kind);
  return (
    <Toolbar label="Line tools">
      <DropdownButton label="Line" width={120} isOpen={anchor !== null} onToggle={toggle}>
        {kind !== undefined && <LineSample width={kind.width} pattern={kind.pattern} color={color} />}
      </DropdownButton>
      {anchor !== null && (
        <Popup anchor={anchor} label="Line" role="dialog" onClose={close}>
          <div className="line-popup">
            <LinePicker
              label="Kind"
              lines={LINE_KINDS}
              value={style.kind}
              color={color}
              onSelect={(value) => onChange({ ...style, kind: value })}
            />
            <LinePicker
              label="Width"
              lines={LINE_WIDTHS}
              value={style.width}
              color={color}
              onSelect={(value) => onChange({ ...style, width: value })}
            />
          </div>
        </Popup>
      )}
      <ColorButton
        label="Line color"
        icon={<Icon shapes={COMMON_ICONS.rename} />}
        color={style.color}
        defaultColor={DEFAULT_COLOR}
        defaultLabel="Automatic"
        otherLabel="Other color"
        onSelect={(chosen) => onChange({ ...style, color: chosen })}
      />
      <ToolbarSeparator />
      <MenuButton
        label="Presets"
        icon={<Icon shapes={COMMON_ICONS.list} />}
        groups={[
          [
            { label: "Grid line", hint: "1 px", onSelect: () => onChange({ kind: "dotted", width: 1, color: "#b5b5b5" }) },
            { label: "Threshold", hint: "2 px", onSelect: () => onChange({ kind: "dashed", width: 2, color: "#d62728" }) },
          ],
        ]}
      />
      <ToolButton label="Reset" isDisabled={style === DEFAULT_STYLE} onClick={() => onChange(DEFAULT_STYLE)}>
        <Icon shapes={COMMON_ICONS.undo} />
      </ToolButton>
    </Toolbar>
  );
}
