/** Icons, toolbars and their buttons. */
export const toolbarStyles = `
.sc-icon {
  box-sizing: border-box;
  flex: none;
  width: 19px;
  height: 19px;
  fill: none;
  stroke: currentColor;
  stroke-width: 1.5;
  stroke-linecap: round;
  stroke-linejoin: round;
}
.sc-icon-filled { fill: #cfdcec; }
.sc-icon-tint { fill: #a9c8ee; stroke: none; }
.sc-icon-faint { opacity: 0.35; stroke-dasharray: 1 2.500; }
.sc-icon-accent { stroke: var(--sc-accent); stroke-width: 2; }
.sc-icon-danger { stroke: var(--sc-danger); stroke-width: 2; }
.sc-toolbar {
  box-sizing: border-box;
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 2px;
  padding: 4px 8px;
  border-bottom: 1px solid var(--sc-line);
  background: var(--sc-bar);
  color: var(--sc-text);
  font: 13px/1.5 var(--sc-font);
}
.sc-separator { width: 1px; height: 20px; margin: 0 6px; background: var(--sc-line); }
:is(.sc-tool, .sc-dropdown) { box-sizing: border-box; min-width: 0; color: inherit; font: inherit; cursor: pointer; }
:is(.sc-tool, .sc-dropdown):focus-visible { outline: 2px solid var(--sc-accent); outline-offset: 1px; }
.sc-tool:disabled { opacity: 0.35; cursor: default; }
.sc-tool {
  position: relative;
  display: inline-flex;
  flex: none;
  align-items: center;
  justify-content: center;
  min-width: 34px;
  height: 30px;
  padding: 0 7px;
  border: 0;
  border-radius: 5px;
  background: none;
}
.sc-tool:hover:not(:disabled) { background: var(--sc-hover); }
.sc-tool[aria-pressed="true"] { background: var(--sc-accent-soft); }
.sc-tool:has(.sc-color-mark) .sc-icon { height: 17px; margin-bottom: 6px; }
.sc-color-mark {
  position: absolute;
  right: 8px;
  bottom: 3px;
  left: 8px;
  height: 4px;
  border-radius: 1px;
  box-shadow: 0 0 0 1px #0003;
}
.sc-dropdown {
  display: flex;
  align-items: center;
  justify-content: space-between;
  height: 30px;
  padding: 0 4px 0 9px;
  border: 1px solid var(--sc-control-line);
  border-radius: 5px;
  background: var(--sc-surface);
}
.sc-dropdown > span { min-width: 0; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
`;
