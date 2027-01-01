/** Popups, menus, the palette and the lines. */
export const popupStyles = `
.sc-popup {
  box-sizing: border-box;
  position: fixed;
  inset: auto;
  max-width: calc(100vw - 12px);
  max-height: calc(100vh - 12px);
  margin: 0;
  padding: 5px;
  overflow: auto;
  border: 1px solid var(--sc-control-line);
  border-radius: 7px;
  background: var(--sc-surface);
  box-shadow: 0 5px 20px #0003;
  color: var(--sc-text);
  font: 13px/1.5 var(--sc-font);
}
.sc-popup[popover]:focus-visible { outline: 0; }
:is(.sc-popup, .sc-colors, .sc-lines) button {
  box-sizing: border-box;
  display: flex;
  align-items: center;
  gap: 9px;
  width: 100%;
  min-width: 0;
  padding: 5px 10px;
  border: 0;
  border-radius: 4px;
  background: none;
  color: inherit;
  font: inherit;
  text-align: left;
  cursor: pointer;
}
:is(.sc-popup, .sc-colors, .sc-lines) button:hover:not(:disabled) { background: var(--sc-accent-faint); }
:is(.sc-popup, .sc-colors, .sc-lines) button[aria-pressed="true"] { background: var(--sc-accent-soft); }
:is(.sc-popup, .sc-colors, .sc-lines) button:disabled { opacity: 0.35; cursor: default; }
:is(.sc-popup, .sc-colors, .sc-lines) button:focus-visible { outline: 2px solid var(--sc-accent); outline-offset: -2px; }
.sc-menu { min-width: 220px; }
.sc-menu kbd { margin-left: auto; padding-left: 16px; color: var(--sc-text-muted); font: inherit; font-size: 12px; }
.sc-menu hr { margin: 4px 0; border: 0; border-top: 1px solid var(--sc-line); }
.sc-palette { display: grid; grid-template-columns: repeat(10, 22px); gap: 3px; padding: 6px; }
.sc-colors .sc-palette button { width: 22px; height: 22px; padding: 0; border: 1px solid #0002; border-radius: 3px; }
.sc-colors .sc-palette button:hover { outline: 2px solid var(--sc-accent); }
.sc-colors .sc-palette button[aria-pressed="true"] { outline: 2px solid var(--sc-text); outline-offset: 1px; }
.sc-other-color { display: flex; align-items: center; justify-content: space-between; padding: 4px 10px; }
.sc-other-color input {
  box-sizing: border-box;
  width: 44px;
  height: 26px;
  padding: 0;
  border: 1px solid var(--sc-line);
  background: none;
}
.sc-other-color input:focus-visible { outline: 2px solid var(--sc-accent); outline-offset: 1px; }
.sc-lines { display: grid; grid-template-columns: repeat(3, 1fr); gap: 3px; padding: 0 4px; }
.sc-lines button { height: 26px; border: 1px solid var(--sc-line); }
.sc-line { display: block; box-sizing: border-box; width: 100%; }
`;
