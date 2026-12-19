import { chromium } from "playwright";
import assert from "node:assert/strict";
const origin = process.env.TEST_ORIGIN || "http://localhost:3000";
const browser = await chromium.launch({
  channel: process.env.BROWSER_CHANNEL || "msedge",
});
try {
  const page = await browser.newPage({
    viewport: { width: 1366, height: 768 },
  });
  page.setDefaultTimeout(15000);
  const errors = [];
  page.on("pageerror", (e) => errors.push(e.message));
  await page.goto(origin);
  await page.waitForSelector('[data-panel="0"]');
  assert.equal(await page.locator("#home canvas, #home img").count(), 0);
  assert.equal(await page.locator(".skill-set li").count(), 19);
  const colors = await page
    .locator(".skill-set li")
    .evaluateAll((tags) =>
      tags.map((t) => getComputedStyle(t).backgroundColor),
    );
  assert.equal(new Set(colors).size, 19);
  const scenery = () =>
    page
      .locator(".landscape > div")
      .evaluateAll((layers) =>
        layers.map((node) => getComputedStyle(node).transform),
      );
  const before = await scenery();
  await page.mouse.move(430, 430);
  await page.mouse.wheel(0, 400);
  await page.waitForSelector('[data-panel="1"]');
  await page.waitForTimeout(650);
  const after = await scenery();
  assert.ok(after.every((t, i) => t !== before[i]));
  await page.getByLabel("Jump to Contact").click();
  await page.waitForSelector('[data-panel="6"]');
  await page.waitForTimeout(600);
  const input = page.getByLabel("Message", { exact: true });
  await input.fill("Test a keyboard shortcut");
  await input.press("ArrowLeft");
  await page.waitForTimeout(650);
  assert.equal(await page.locator("html").getAttribute("data-panel"), "6");
  assert.equal(await page.locator(".socials a").count(), 4);
  const explore = page.locator('header a[href="/projects/explore"]');
  await explore.click();
  await page.waitForURL("**/projects/explore");
  assert.equal(await explore.getAttribute("aria-current"), "page");
  const canvas = page.locator(".gallery canvas");
  await page.waitForSelector(".gallery-controls");
  await canvas.focus();
  await canvas.press("ArrowRight");
  await page.waitForSelector(
    '.gallery-controls a[href="/projects/google-sheets-mcp"]',
  );
  await page.waitForTimeout(850);
  await canvas.click();
  await page.waitForURL("**/projects/google-sheets-mcp");
  assert.ok(
    await page
      .locator('a[href="https://github.com/BishwasGit/google-sheets-mcp"]')
      .isVisible(),
  );
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.goto(origin);
  const still = await scenery();
  await page.mouse.wheel(0, 800);
  await page.waitForTimeout(750);
  assert.deepEqual(await scenery(), still);
  await page.setViewportSize({ width: 320, height: 720 });
  await page.evaluate(() => window.scrollTo(0, 900));
  assert.ok(await explore.isVisible());
  assert.ok((await explore.boundingBox()).y < 74);
  assert.ok(await page.evaluate(() => document.body.scrollWidth <= innerWidth));
  await explore.click();
  await page.getByText("Start 3D view").waitFor();
  assert.ok((await page.locator(".gallery-fallback a").count()) >= 6);
  assert.deepEqual(errors, []);
  console.log("Portfolio interactions passed");
} finally {
  await browser.close();
}
