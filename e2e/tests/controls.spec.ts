import { expect, type Locator, type Page, test } from "@playwright/test";

test.beforeEach(async ({ page }) => {
  await page.goto("/");
});

function previewLine(page: Page): Locator {
  return page.getByRole("region", { name: "Preview" }).locator(".sc-line");
}

test("chooses the kind and width of a line, leaving the popup open", async ({ page }) => {
  await page.getByRole("button", { name: "Line", exact: true }).click();
  const popup = page.getByRole("dialog", { name: "Line" });
  await popup.getByRole("button", { name: "Dashed" }).click();
  await popup.getByRole("button", { name: "4 px" }).click();
  await expect(popup.getByRole("button", { name: "Dashed" })).toHaveAttribute("aria-pressed", "true");
  const line = previewLine(page).locator("line");
  await expect(line).toHaveAttribute("stroke-dasharray", "7.4 3.2");
  await expect(line).toHaveAttribute("stroke-width", "4");
  await page.keyboard.press("Escape");
  await expect(popup).toBeHidden();
});

test("draws lines named in style sheets as borders", async ({ page }) => {
  await page.getByRole("complementary").getByRole("button", { name: "Solid" }).click();
  await expect(previewLine(page)).toHaveCSS("border-top", "3px solid rgb(25, 25, 25)");
});

test("chooses a color from the palette and with the picker of the browser", async ({ page }) => {
  const line = previewLine(page).locator("line");
  await page.getByRole("button", { name: "Line color" }).click();
  const popup = page.getByRole("dialog", { name: "Line color" });
  await popup.getByRole("button", { name: "#2ca02c" }).click();
  await expect(popup).toBeHidden();
  await expect(line).toHaveAttribute("stroke", "#2ca02c");
  await page.getByRole("complementary").getByLabel("Other color").fill("#123456");
  await expect(line).toHaveAttribute("stroke", "#123456");
  await page.getByRole("complementary").getByRole("button", { name: "Automatic" }).click();
  await expect(line).toHaveAttribute("stroke", "#191919");
});

test("moves through a menu with the keyboard and carries out an entry", async ({ page }) => {
  await page.getByRole("button", { name: "Presets" }).click();
  await expect(page.getByRole("menuitem", { name: /Grid line/ })).toBeFocused();
  await page.keyboard.press("ArrowDown");
  await page.keyboard.press("Enter");
  await expect(page.getByRole("menu")).toBeHidden();
  await expect(previewLine(page).locator("line")).toHaveAttribute("stroke", "#d62728");
});

test("closes a popup by pressing its button again or outside", async ({ page }) => {
  const button = page.getByRole("button", { name: "Line color" });
  const popup = page.getByRole("dialog", { name: "Line color" });
  await button.click();
  await expect(popup).toBeVisible();
  await button.click();
  await expect(popup).toBeHidden();
  await button.click();
  await page.mouse.click(600, 500);
  await expect(popup).toBeHidden();
});

test("keeps popups inside a narrow window", async ({ page }) => {
  await page.setViewportSize({ width: 320, height: 420 });
  await page.getByRole("button", { name: "Line color" }).click();
  const box = await page.getByRole("dialog").boundingBox();
  expect(box?.x ?? -1).toBeGreaterThanOrEqual(0);
  expect((box?.x ?? 0) + (box?.width ?? 999)).toBeLessThanOrEqual(320);
  expect((box?.y ?? 0) + (box?.height ?? 999)).toBeLessThanOrEqual(420);
});
