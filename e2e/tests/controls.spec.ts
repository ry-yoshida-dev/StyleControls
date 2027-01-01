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

test("moves through a menu with the keyboard and carries out an entry", async ({ page }) => {
  await page.getByRole("button", { name: "Presets" }).click();
  await expect(page.getByRole("menuitem", { name: /Grid line/ })).toBeFocused();
  await page.keyboard.press("ArrowDown");
  await page.keyboard.press("Enter");
  await expect(page.getByRole("menu")).toBeHidden();
  await expect(previewLine(page).locator("line")).toHaveAttribute("stroke", "#d62728");
});

test("closes a popup by pressing its button again or outside", async ({ page }) => {
  const button = page.getByRole("button", { name: "Line", exact: true });
  const popup = page.getByRole("dialog", { name: "Line", exact: true });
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
  await page.getByRole("button", { name: "Line", exact: true }).click();
  const box = await page.getByRole("dialog").boundingBox();
  expect(box?.x ?? -1).toBeGreaterThanOrEqual(0);
  expect((box?.x ?? 0) + (box?.width ?? 999)).toBeLessThanOrEqual(320);
  expect((box?.y ?? 0) + (box?.height ?? 999)).toBeLessThanOrEqual(420);
});

test("keeps a popup inside the window when its content grows", async ({ page }) => {
  await page.setViewportSize({ width: 700, height: 420 });
  await page.getByRole("button", { name: "Line", exact: true }).click();
  const popup = page.getByRole("dialog", { name: "Line" });
  await popup.evaluate((panel) => {
    const content = document.createElement("div");
    content.style.height = "220px";
    panel.append(content);
  });
  await expect
    .poll(async () => ((await popup.boundingBox())?.y ?? 999) + ((await popup.boundingBox())?.height ?? 999))
    .toBeLessThanOrEqual(420);
});

test("keeps a toolbar to one row, and shows the other tools on demand", async ({ page }) => {
  const toolbar = page.getByRole("toolbar");
  const more = page.getByRole("button", { name: "More tools" });
  const presets = page.getByRole("button", { name: "Presets" });
  await expect(more).toBeHidden();
  const height = (await toolbar.boundingBox())?.height;
  await page.setViewportSize({ width: 190, height: 420 });
  await expect(more).toBeVisible();
  expect((await toolbar.boundingBox())?.height).toBe(height);
  await more.click();
  await presets.click();
  await page.getByRole("menuitem", { name: /Threshold/ }).click();
  await expect(previewLine(page).locator("line")).toHaveAttribute("stroke", "#d62728");
  await page.keyboard.press("Escape");
  await expect(more).toHaveAttribute("aria-expanded", "false");
});

test("keeps the styles an application has for its elements out", async ({ page }) => {
  await page.addStyleTag({ content: "button { margin: 9px; border: 5px solid red; background: gold; text-transform: uppercase; }" });
  await page.getByRole("button", { name: "Line", exact: true }).click();
  const button = page.getByRole("dialog").getByRole("button", { name: "Dashed" });
  await expect(button).toHaveCSS("margin", "0px");
  await expect(button).toHaveCSS("text-transform", "none");
  await expect(button).toHaveCSS("background-color", "rgba(0, 0, 0, 0)");
});
