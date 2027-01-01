import { ColorPalette, ControlStyles, LinePicker, LineSample } from "@style-controls/web";
import { type ReactElement, useCallback, useState } from "react";

import { DEFAULT_COLOR, DEFAULT_STYLE, LINE_KINDS, type LineStyle } from "./LineStyle.js";
import { LineToolbar } from "./LineToolbar.js";

/** A line, and the controls for it both in a toolbar and in a panel. */
export function App(): ReactElement {
  const [style, setStyle] = useState<LineStyle>(DEFAULT_STYLE);
  const selectColor = useCallback((color: string | null) => setStyle((current) => ({ ...current, color })), []);
  const color = style.color ?? DEFAULT_COLOR;
  const kind = LINE_KINDS.find(({ value }) => value === style.kind);
  return (
    <>
      <ControlStyles />
      <LineToolbar style={style} onChange={setStyle} />
      <main>
        <section aria-label="Preview">
          {kind !== undefined && <LineSample width={style.width} pattern={kind.pattern} color={color} />}
        </section>
        <aside aria-label="Line settings">
          <LinePicker
            label="Kind"
            lines={LINE_KINDS}
            value={style.kind}
            color={color}
            onSelect={(value) => setStyle({ ...style, kind: value })}
          />
          <ColorPalette color={style.color} defaultLabel="Automatic" otherLabel="Other color" onSelect={selectColor} />
        </aside>
      </main>
    </>
  );
}
