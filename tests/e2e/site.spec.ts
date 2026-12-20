import { test, expect } from "@playwright/test";
import AxeBuilder from "@axe-core/playwright";

const ALL_ROUTES = [
  "/",
  "/about",
  "/gallery",
  "/experiences",
  "/contact",
  "/privacy-policy",
  "/terms-and-conditions",
];

const VIEWPORTS = [
  { width: 375, height: 812 },
  { width: 390, height: 844 },
  { width: 430, height: 932 },
  { width: 768, height: 1024 },
  { width: 1024, height: 768 },
  { width: 1440, height: 900 },
];

test.describe("Immanuel Holidays Stay E2E & QA", () => {
  test("all pages render cleanly with no console errors, broken images, or missing H1", async ({
    page,
  }) => {
    test.setTimeout(90_000);
    const consoleErrors: string[] = [];
    page.on("console", (msg) => {
      if (msg.type() === "error") consoleErrors.push(msg.text());
    });

    for (const route of ALL_ROUTES) {
      const response = await page.goto(route, { waitUntil: "networkidle" });
      expect(response?.status(), `HTTP status for ${route}`).toBe(200);

      const h1Count = await page.locator("h1").count();
      expect(h1Count, `Exactly one H1 on ${route}`).toBe(1);

      const title = await page.title();
      expect(title.length, `Page title on ${route}`).toBeGreaterThan(5);

      const brokenImages = await page.evaluate(async () => {
        const imgs = Array.from(document.querySelectorAll("img"));
        for (const img of imgs) {
          if (img.getBoundingClientRect().width === 0) continue;
          img.scrollIntoView({ behavior: "instant", block: "center", inline: "center" });
          if (!img.complete) {
            await new Promise((resolve) => {
              img.addEventListener("load", resolve, { once: true });
              img.addEventListener("error", resolve, { once: true });
              setTimeout(resolve, 4000);
            });
          }
        }
        window.scrollTo({ top: 0, behavior: "instant" });
        return imgs
          .filter((img) => img.getBoundingClientRect().width > 0)
          .filter((img) => !img.complete || img.naturalWidth === 0)
          .map((img) => img.getAttribute("src") ?? img.alt);
      });
      expect(brokenImages, `Broken images on ${route}: ${brokenImages.join(", ")}`).toEqual([]);
    }

    expect(consoleErrors, `Console errors: ${consoleErrors.join(" | ")}`).toEqual([]);
  });

  test("homepage displays the uploaded resort photo and all 6 requested amenities", async ({
    page,
  }) => {
    await page.goto("/", { waitUntil: "networkidle" });
    const heroImg = page.locator("section").first().locator("img").first();
    await expect(heroImg).toBeVisible();
    const src = await heroImg.getAttribute("src");
    expect(src).toContain("exterior-evening");

    for (const amenity of [
      "Parking",
      "Hot water",
      "Wi-Fi",
      "TV",
      "Drinking water",
      "Towels",
    ]) {
      await expect(page.getByText(amenity, { exact: true })).toBeVisible();
    }
  });

  test("removed rooms and booking routes return HTTP 404", async ({ page }) => {
    const res1 = await page.goto("/rooms");
    expect(res1?.status()).toBe(404);
    const res2 = await page.goto("/booking-enquiry");
    expect(res2?.status()).toBe(404);
    await expect(page.getByRole("heading", { level: 1 })).toBeVisible();
  });

  test("gallery category filter and accessible lightbox keyboard flow", async ({
    page,
  }) => {
    await page.goto("/gallery", { waitUntil: "networkidle" });
    await page.getByRole("tab", { name: "Property" }).click();
    await expect(page.getByRole("tab", { name: "Property" })).toHaveAttribute(
      "aria-selected",
      "true"
    );

    const firstTile = page.locator("figure button").first();
    await firstTile.click();

    const dialog = page.getByRole("dialog");
    await expect(dialog).toBeVisible();

    await page.keyboard.press("ArrowRight");
    await expect(dialog.getByText(/2 \/ /)).toBeVisible();

    await page.keyboard.press("Escape");
    await expect(dialog).toBeHidden();
  });

  test("no horizontal overflow across all required responsive viewports", async ({
    page,
  }) => {
    test.setTimeout(90_000);
    for (const vp of VIEWPORTS) {
      await page.setViewportSize(vp);
      for (const route of ["/", "/gallery", "/about", "/contact"]) {
        await page.goto(route, { waitUntil: "networkidle" });
        const overflow = await page.evaluate(
          () => document.documentElement.scrollWidth > window.innerWidth + 1
        );
        expect(overflow, `Horizontal overflow on ${route} at ${vp.width}px`).toBe(false);
      }
    }
  });

  test("sitemap.xml and robots.txt are served cleanly without removed routes", async ({
    request,
  }) => {
    const sitemapRes = await request.get("/sitemap.xml");
    expect(sitemapRes.status()).toBe(200);
    const sitemapText = await sitemapRes.text();
    expect(sitemapText).toContain("/gallery");
    expect(sitemapText).not.toContain("/booking-enquiry");
    expect(sitemapText).not.toContain("/rooms");

    const robotsRes = await request.get("/robots.txt");
    expect(robotsRes.status()).toBe(200);
    const robotsText = await robotsRes.text();
    expect(robotsText).toContain("sitemap.xml");
  });

  test("passes axe-core WCAG 2.2 AA scan on primary routes", async ({ page }) => {
    for (const route of ["/", "/gallery", "/about", "/contact"]) {
      await page.goto(route, { waitUntil: "networkidle" });
      const results = await new AxeBuilder({ page })
        .withTags(["wcag2a", "wcag2aa", "wcag21aa"])
        .analyze();

      const seriousOrCritical = results.violations.filter(
        (v) => v.impact === "serious" || v.impact === "critical"
      );
      expect(
        seriousOrCritical,
        `Axe violations on ${route}: ${JSON.stringify(
          seriousOrCritical.map((v) => ({ id: v.id, nodes: v.nodes.length })),
          null,
          2
        )}`
      ).toEqual([]);
    }
  });
});
