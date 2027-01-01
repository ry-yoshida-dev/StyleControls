/**
 * Keeps the style sheets an application has for its elements out of the controls, and of everything in an element with the
 * class `sc-scope`. It is as strong as one class, so that it must come before the other style sheets.
 */
export const resetStyles = `
:is(.sc-scope, .sc-popup, .sc-toolbar) {
  letter-spacing: normal;
  word-spacing: normal;
  text-align: start;
  text-indent: 0;
  text-shadow: none;
  text-transform: none;
  white-space: normal;
}
:where(.sc-scope, .sc-popup, .sc-toolbar) :not(svg, svg *, [hidden], .sc-none) { all: revert; box-sizing: border-box; min-width: 0; }
:where(.sc-scope svg, .sc-popup svg, .sc-toolbar svg):not(.sc-none) { max-width: none; max-height: none; margin: 0; }
`;
