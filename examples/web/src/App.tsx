import { ControlStyles, LinePicker, LineSample } from "@style-controls/web";
import { type ReactElement, useState } from "react";

import { DEFAULT_STYLE, LINE_KINDS, type LineStyle } from "./LineStyle.js";
import { LineToolbar } from "./LineToolbar.js";

/** A line, and the controls for it both in a toolbar and in a panel. */
export function App(): ReactElement {
  const [style, setStyle] = useState<LineStyle>(DEFAULT_STYLE);
  const kind = LINE_KINDS.find(({ value }) => value === style.kind);
  return (
    <>
      <ControlStyles />
      <LineToolbar style={style} onChange={setStyle} />
      <main>
        <section aria-label="Preview">
          {kind !== undefined && <LineSample width={style.width} pattern={kind.pattern} color={style.color} />}
        </section>
        <aside aria-label="Line settings">
          <LinePicker
            label="Kind"
            lines={LINE_KINDS}
            value={style.kind}
            color={style.color}
            onSelect={(value) => setStyle({ ...style, kind: value })}
          />
        </aside>
      </main>
    </>
  );
}
