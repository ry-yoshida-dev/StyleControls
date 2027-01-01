import { type ReactElement, useEffect, useRef } from "react";

import { COLOR_PALETTE } from "@/domain/colorPalette.js";

export interface ColorPaletteProps {
  /** Color chosen now as `#rrggbb`, or null for no color. */
  readonly color: string | null;
  /** Name of having no color. */
  readonly defaultLabel: string;
  /** Name of choosing a color the palette does not have. */
  readonly otherLabel: string;
  /** Colors as `#rrggbb`, shown in rows of ten. */
  readonly colors?: readonly string[];
  /** Called with `#rrggbb`, or null for no color. */
  readonly onSelect: (color: string | null) => void;
}

/** Color the color picker of the browser starts from when none is chosen. */
const FIRST_COLOR = "#1f77b4";

/** Colors to choose from, and the color picker of the browser. */
export function ColorPalette({ color, defaultLabel, otherLabel, colors = COLOR_PALETTE, onSelect }: ColorPaletteProps): ReactElement {
  const pickerRef = useRef<HTMLInputElement>(null);

  // React's onChange also reports every color passed while the picker is open.
  useEffect(() => {
    const picker = pickerRef.current;
    const pick = (): void => {
      if (picker !== null) {
        onSelect(picker.value);
      }
    };
    picker?.addEventListener("change", pick);
    return () => picker?.removeEventListener("change", pick);
  }, [onSelect]);

  return (
    <div className="sc-colors">
      <button type="button" aria-pressed={color === null} onClick={() => onSelect(null)}>
        {defaultLabel}
      </button>
      <div className="sc-palette">
        {colors.map((choice) => (
          <button
            key={choice}
            type="button"
            aria-label={choice}
            title={choice}
            aria-pressed={choice === color}
            style={{ background: choice }}
            onClick={() => onSelect(choice)}
          />
        ))}
      </div>
      <label className="sc-other-color">
        {otherLabel}
        <input ref={pickerRef} type="color" defaultValue={color ?? FIRST_COLOR} />
      </label>
    </div>
  );
}
