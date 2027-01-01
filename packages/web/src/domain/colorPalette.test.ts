import assert from "node:assert/strict";
import { describe, it } from "node:test";

import { COLOR_PALETTE } from "./colorPalette.js";

describe("COLOR_PALETTE", () => {
  it("has five rows of ten different colors", () => {
    assert.equal(new Set(COLOR_PALETTE).size, 50);
    assert.ok(COLOR_PALETTE.every((color) => /^#[0-9a-f]{6}$/.test(color)));
  });
  it("has the default colors of Matplotlib between their lighter and darker shades", () => {
    assert.deepEqual(
      [10, 20, 30, 40].map((row) => COLOR_PALETTE[row]),
      ["#d2e4f0", "#84b4d6", "#1f77b4", "#13476c"],
    );
  });
});
