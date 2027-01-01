# StyleControls

## Overview

StyleControls has the React controls that editors of tables, graphs and the like share for changing how things look:
choosing a line by its kind or width, and the toolbars, popups and menus around it. The controls know nothing about what
they change; the application passes in the lines it has, and the text in its language. Controls for colors, built on
these, are in [ColorPicker](https://github.com/ry-yoshida-dev/ColorPicker).

| Package | Role |
|---------|------|
| [packages/web](packages/web) | The controls |
| [examples/web](examples/web) | Demo page |
| [e2e](e2e) | Tests driving the demo page in a browser |

## Installation

The npm package is attached to each GitHub release as a tarball and is not on the npm registry:

```bash
npm install https://github.com/ry-yoshida-dev/StyleControls/releases/download/v0.1.0/style-controls-web-0.1.0.tgz
```

A package using the controls depends on a version of `@style-controls/web`, and the application pins the release under
`overrides`:

```json
{
  "overrides": {
    "@style-controls/web": "https://github.com/ry-yoshida-dev/StyleControls/releases/download/v0.1.0/style-controls-web-0.1.0.tgz"
  }
}
```

## Usage

Choose among the lines of Matplotlib. `ControlStyles` puts the style sheet into the page:

```tsx
import { ControlStyles, type LineChoice, LinePicker } from "@style-controls/web";

type LineStyle = "-" | "--" | "-.";

const LINES: readonly LineChoice<LineStyle>[] = [
  { value: "-", label: "Solid", width: 2, pattern: "solid" },
  { value: "--", label: "Dashed", width: 2, pattern: [7.4, 3.2] },
  { value: "-.", label: "Dash-dot", width: 2, pattern: [12.8, 3.2, 2, 3.2] },
];

function LineSettings({ style, onChange }: LineSettingsProps) {
  return (
    <>
      <ControlStyles />
      <LinePicker label="Line style" lines={LINES} value={style} color="#1f77b4" onSelect={onChange} />
    </>
  );
}
```

See [packages/web](packages/web) for the other controls and the theme.

## Development

```bash
npm install
npm run build
npm run dev --workspace examples/web
```

`npm run e2e` runs the browser tests once Chromium is installed with `npx playwright install chromium` from `e2e`, or in
an installed browser with `E2E_BROWSER_CHANNEL=msedge`. Pushing a tag `vX.Y.Z` on a commit of `main` whose version the
package carries publishes the tarball as a release.
