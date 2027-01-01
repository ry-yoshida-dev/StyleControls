import assert from "node:assert/strict";
import { describe, it } from "node:test";

import { placePopup } from "./placePopup.js";

const WINDOW = { width: 800, height: 600 };
const POPUP = { width: 200, height: 300 };

describe("placePopup", () => {
  it("opens below the anchor", () => {
    assert.deepEqual(placePopup({ left: 50, top: 10, bottom: 40 }, POPUP, WINDOW), { left: 50, top: 43 });
  });
  it("opens above the anchor when there is no room below", () => {
    assert.deepEqual(placePopup({ left: 50, top: 500, bottom: 530 }, POPUP, WINDOW), { left: 50, top: 197 });
  });
  it("stays inside the window", () => {
    assert.deepEqual(placePopup({ left: 790, top: 200, bottom: 400 }, POPUP, WINDOW), { left: 594, top: 6 });
    assert.deepEqual(placePopup({ left: -20, top: 0, bottom: 0 }, POPUP, WINDOW), { left: 6, top: 6 });
  });
});
