import { chromium } from "playwright";
import assert from "node:assert/strict";
import { AxeBuilder } from "@axe-core/playwright";
const origin = process.env.TEST_ORIGIN || "http://localhost:3000";
const browser = await chromium.launch({
  channel: process.env.BROWSER_CHANNEL || "msedge",
});
try {
  for (const options of [
    { javaScriptEnabled: false },
    { viewport: { width: 390, height: 844 } },
    { reducedMotion: "reduce" },
    {},
  ]) {
    const context = await browser.newContext(options);
    const page = await context.newPage();
    page.setDefaultTimeout(10000);
    await page.goto(origin);
    await page.waitForTimeout(650);
    assert.equal(await page.locator("section").count(), 7);
    await page.locator(".actions a").first().click();
    let box;
    for (let i = 0; i < 50; i++) {
      box = await page.locator("#projects").boundingBox();
      if (Math.abs(box.x) < 5 && box.y < 150) break;
      await page.waitForTimeout(160);
    }
    console.log(options, box, page.url());
    assert.ok(Math.abs(box.x) < 5 && box.y < 150);
    assert.equal(
      await page.evaluate(() => document.body.scrollWidth <= innerWidth),
      true,
    );
    if (options.javaScriptEnabled === false) {
      for (const path of ["/blog", "/about", "/projects", "/contact"]) {
        await page.goto(origin + path);
        assert.ok(await page.locator("h1").isVisible(), path);
      }
    } else if (!options.viewport && !options.reducedMotion) {
      await page.keyboard.press("Control+k");
      await page.locator("dialog input").fill("Projects");
      await page.keyboard.press("Escape");
      await page.locator("dialog").waitFor({ state: "hidden" });
      for (const path of ["/", "/blog", "/contact", "/projects", "/about"]) {
        const response = await page.goto(origin + path);
        assert.equal(response.status(), 200);
        const { violations } = await new AxeBuilder({ page })
          .withTags(["wcag2a", "wcag2aa", "wcag21aa"])
          .analyze();
        assert.deepEqual(
          violations.map((v) => v.id),
          [],
          path,
        );
      }
    }
    await context.close();
  }
  console.log("Smoke tests passed");
} finally {
  await browser.close();
}


