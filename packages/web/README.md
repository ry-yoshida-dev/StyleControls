# @style-controls/web

## Overview

React controls for choosing colors and lines, and the parts they are placed in. They need `ControlStyles` rendered
anywhere in the page. Colors and the font can be changed through the `--sc-*` custom properties of
[the theme](src/theme/tokens.ts), for the page or for the element the controls are in.

## Components

| Component | Responsibility |
|-----------|----------------|
| [src](src/README.md) | Sources; [src/index.ts](src/index.ts) is the public API |
| [package.json](package.json) | Package metadata, dependencies and scripts |
| [tsconfig.json](tsconfig.json) | TypeScript settings for type checking |
| [tsconfig.build.json](tsconfig.build.json) | TypeScript settings for building `dist` |
| [LICENSE](LICENSE) | The repository's license, shipped in the package |

## Examples

Tools for a color and a menu in a toolbar:

```tsx
<Toolbar label="Line tools">
  <ColorButton
    label="Line color"
    icon={<Icon shapes={COMMON_ICONS.rename} />}
    color={color}
    defaultColor="#1f77b4"
    defaultLabel="Automatic"
    otherLabel="Other color"
    onSelect={setColor}
  />
  <MenuButton label="Save" icon={<Icon shapes={COMMON_ICONS.save} />} groups={[[{ label: "As PNG", onSelect: savePng }]]} />
</Toolbar>
```

Any other content in a popup of its own:

```tsx
const { anchor, toggle, close } = usePopup();
return (
  <>
    <DropdownButton label="Line" width={120} isOpen={anchor !== null} onToggle={toggle}>
      Dashed
    </DropdownButton>
    {anchor !== null && (
      <Popup anchor={anchor} label="Line" role="dialog" onClose={close}>
        <LinePicker label="Kind" lines={lines} value={kind} color="#191919" onSelect={setKind} />
      </Popup>
    )}
  </>
);
```
