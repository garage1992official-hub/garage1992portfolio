import { test, expect } from "@playwright/test";
import { routes, viewports } from "./routes";

const overflowPages = ["/", "/builds/", "/contact/", "/builds/fa001/", "/builds/fa006/"];

/** Navigates and waits until React handlers are attached. */
async function open(page: import("@playwright/test").Page, route: string) {
  await page.goto(route, { waitUntil: "domcontentloaded" });
  await page.waitForFunction(() => document.documentElement.dataset.hydrated === "true");
}

test.describe("routes", () => {
  for (const route of routes) {
    test(`loads ${route}`, async ({ page }) => {
      const errors: string[] = [];
      page.on("console", (message) => {
        // The dev server's hot-reload socket is not part of the app.
        if (message.type() !== "error") return;
        if (message.text().includes("_next/hmr")) return;
        errors.push(message.text());
      });
      page.on("pageerror", (error) => errors.push(error.message));

      const response = await page.goto(route, { waitUntil: "networkidle" });
      expect(response?.status(), `status for ${route}`).toBeLessThan(400);
      await expect(page.locator("h1").first()).toBeVisible();
      expect(await page.title()).not.toBe("");
      expect(errors, `console errors on ${route}`).toEqual([]);
    });
  }
});

test.describe("navigation", () => {
  test("menu opens, closes with Escape and marks the current page", async ({ page }) => {
    await open(page, "/builds/");
    const toggle = page.getByRole("button", { name: "Navigate" });
    await expect(toggle).toBeVisible();
    await toggle.click();
    await expect(page.getByRole("button", { name: "Close navigation" })).toBeVisible();
    const overlay = page.locator("#site-menu");
    await expect(overlay).toHaveAttribute("data-open", "true");
    await expect(overlay.getByRole("link", { name: /Builds/ })).toHaveAttribute(
      "aria-current",
      "page",
    );
    await page.keyboard.press("Escape");
    await expect(overlay).toHaveAttribute("data-open", "false");
  });

  test("menu link navigates and closes the menu", async ({ page }) => {
    await open(page, "/");
    await page.getByRole("button", { name: "Navigate" }).click();
    await page.locator("#site-menu").getByRole("link", { name: "Builds" }).click();
    await page.waitForURL("**/builds/");
    await expect(page.locator("#site-menu")).toHaveAttribute("data-open", "false");
  });

  test("every internal link resolves", async ({ page, request }) => {
    const seen = new Set<string>();
    for (const route of routes) {
      await page.goto(route, { waitUntil: "domcontentloaded" });
      const hrefs = await page.$$eval("a[href]", (nodes) =>
        nodes.map((node) => (node as HTMLAnchorElement).getAttribute("href") ?? ""),
      );
      for (const href of hrefs) {
        if (!href.startsWith("/") || href.startsWith("//")) continue;
        seen.add(href.split("#")[0]);
      }
    }
    for (const href of seen) {
      const res = await request.get(href);
      expect(res.status(), `link ${href}`).toBeLessThan(400);
    }
  });
});

test.describe("responsive", () => {
  for (const viewport of viewports) {
    test(`no horizontal overflow at ${viewport.name}`, async ({ page }) => {
      for (const route of overflowPages) {
        await page.setViewportSize({ width: viewport.width, height: viewport.height });
        await page.goto(route, { waitUntil: "networkidle" });
        const overflow = await page.evaluate(() => {
          const doc = document.documentElement;
          return {
            scroll: doc.scrollWidth,
            client: doc.clientWidth,
          };
        });
        expect(
          overflow.scroll - overflow.client,
          `overflow on ${route} at ${viewport.name}`,
        ).toBeLessThanOrEqual(1);
      }
    });
  }
});

test.describe("forms", () => {
  test("contact form blocks an empty submit and shows field errors", async ({ page }) => {
    await open(page, "/contact/");
    const form = page.locator("#enquiry form");
    await form.getByRole("button", { name: "Submit Enquiry" }).click();
    await expect(form.getByText("Enter your full name.")).toBeVisible();
    await expect(form.getByText("Enter your email address.")).toBeVisible();
    await expect(form.getByText("Tell us the make and model.")).toBeVisible();
  });

  test("contact form rejects a bad email", async ({ page }) => {
    await open(page, "/contact/");
    const form = page.locator("#enquiry form");
    await form.locator("#fullName").fill("Alex Morgan");
    await form.locator("#carMakeModel").fill("Defender 110");
    await form.locator("#email").fill("not-an-email");
    await form.getByRole("radio", { name: "Email" }).check();
    await form.getByRole("button", { name: "Submit Enquiry" }).click();
    await expect(form.getByText("Enter a valid email address.")).toBeVisible();
  });

  test("contact form accepts valid input and confirms locally", async ({ page }) => {
    await open(page, "/contact/");
    const form = page.locator("#enquiry form");
    await form.locator("#fullName").fill("Alex Morgan");
    await form.locator("#carMakeModel").fill("Defender 110");
    await form.locator("#email").fill("alex@example.com");
    await form.getByRole("radio", { name: "Email" }).check();
    await form.getByRole("button", { name: "Submit Enquiry" }).click();
    await expect(page.getByText("Enquiry received")).toBeVisible();
    await expect(page.getByText("this is a demo form")).toBeVisible();
  });
});

test.describe("interactions", () => {
  test("hero call to action opens contact", async ({ page }) => {
    await open(page, "/");
    await page.getByRole("link", { name: "Start Your Project" }).first().click();
    await page.waitForURL("**/contact/");
  });

  test("build card opens the matching build", async ({ page }) => {
    await open(page, "/builds/");
    await page.getByRole("link", { name: "View Build" }).first().click();
    await page.waitForURL("**/builds/fa001/");
    await expect(page.locator("h1")).toHaveText("Defender 110");
  });

  test("next build link moves through the archive", async ({ page }) => {
    await open(page, "/builds/fa001/");
    await page.getByRole("link", { name: /Next Build/ }).click();
    await page.waitForURL("**/builds/fa002/");
  });
});
