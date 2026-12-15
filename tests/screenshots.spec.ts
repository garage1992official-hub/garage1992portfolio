import { test } from "@playwright/test";
import { routes } from "./routes";

const shotRoutes = ["/", "/builds/", "/contact/", "/builds/fa001/", "/builds/fa006/"];

test.describe("captures", () => {
  for (const route of shotRoutes) {
    test(`desktop capture ${route}`, async ({ page }) => {
      await page.setViewportSize({ width: 1440, height: 900 });
      await page.goto(route, { waitUntil: "networkidle" });
      await page.waitForTimeout(600);
      const name = route === "/" ? "home" : route.replace(/\//g, "-").replace(/^-|-$/g, "");
      await page.screenshot({ path: `test-results/shots/${name}-desktop.png`, fullPage: true });
    });

    test(`mobile capture ${route}`, async ({ page }) => {
      await page.setViewportSize({ width: 375, height: 812 });
      await page.goto(route, { waitUntil: "networkidle" });
      await page.waitForTimeout(600);
      const name = route === "/" ? "home" : route.replace(/\//g, "-").replace(/^-|-$/g, "");
      await page.screenshot({ path: `test-results/shots/${name}-mobile.png`, fullPage: true });
    });
  }

  test("menu open capture", async ({ page }) => {
    await page.setViewportSize({ width: 1440, height: 900 });
    await page.goto("/", { waitUntil: "networkidle" });
    await page.getByRole("button", { name: "Navigate" }).click();
    await page.waitForTimeout(900);
    await page.screenshot({ path: "test-results/shots/menu-open.png" });
  });
});
