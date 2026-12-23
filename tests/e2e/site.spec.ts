import { expect, test } from "@playwright/test";

const ROUTES = [
  { path: "/", titlePart: "Ashritha Supermarket" },
  { path: "/departments/", titlePart: "Departments" },
  { path: "/experience/", titlePart: "In-Store Experience" },
  { path: "/stores/", titlePart: "Store Directory" },
  { path: "/about/", titlePart: "About" },
  { path: "/contact/", titlePart: "Contact" },
  { path: "/privacy/", titlePart: "Privacy Notice" },
];

const VIEWPORTS = [
  { name: "mobile-small", width: 360, height: 800 },
  { name: "mobile-standard", width: 390, height: 844 },
  { name: "tablet", width: 768, height: 1024 },
  { name: "desktop", width: 1440, height: 900 },
];

test.describe("Ashritha Supermarket static site acceptance", () => {
  test("all routes load on direct entry, have metadata, and have one h1", async ({
    page,
  }) => {
    for (const route of ROUTES) {
      const response = await page.goto(route.path);
      expect(response?.status()).toBe(200);
      await expect(page).toHaveTitle(new RegExp(route.titlePart, "i"));

      const metaDescription = page.locator('meta[name="description"]');
      await expect(metaDescription).toHaveAttribute("content", /.+/);

      const h1Count = await page.locator("h1").count();
      expect(h1Count).toBe(1);

      await page.reload();
      expect(await page.locator("h1").count()).toBe(1);
    }
  });

  test("primary and footer navigation work across routes", async ({ page }) => {
    await page.setViewportSize({ width: 1440, height: 900 });
    await page.goto("/");

    const primaryNav = page.getByRole("navigation", {
      name: /primary navigation/i,
    });
    await primaryNav.getByRole("link", { name: "Departments" }).click();
    await expect(page).toHaveURL(/\/departments\/$/);

    await primaryNav.getByRole("link", { name: "Experience" }).click();
    await expect(page).toHaveURL(/\/experience\/$/);

    await primaryNav.getByRole("link", { name: "Stores" }).click();
    await expect(page).toHaveURL(/\/stores\/$/);

    const footerNav = page.getByRole("navigation", {
      name: /footer navigation/i,
    });
    await footerNav.getByRole("link", { name: "Privacy" }).click();
    await expect(page).toHaveURL(/\/privacy\/$/);
  });

  test("store directory search, area filtering, and empty state work", async ({
    page,
  }) => {
    await page.goto("/stores/");

    await expect(page.getByText("Demo Market A")).toBeVisible();
    await expect(page.getByText("Demo Market B")).toBeVisible();

    const searchInput = page.getByLabel(/search stores by name or area/i);
    await searchInput.fill("Demo Market A");
    await expect(page.getByText("Demo Market A")).toBeVisible();
    await expect(page.getByText("Demo Market B")).toHaveCount(0);

    await searchInput.fill("No Such Store");
    await expect(
      page.getByText(/no matching sample stores found/i)
    ).toBeVisible();

    await page
      .getByRole("button", { name: /reset search filters/i })
      .click();
    await expect(page.getByText("Demo Market A")).toBeVisible();
    await expect(page.getByText("Demo Market B")).toBeVisible();
  });

  test("accessible mobile menu opens, closes, and supports keyboard", async ({
    page,
  }) => {
    await page.setViewportSize({ width: 390, height: 844 });
    await page.goto("/");

    const toggleButton = page.getByRole("button", {
      name: /navigation menu/i,
    });
    await toggleButton.focus();
    await page.keyboard.press("Enter");

    await expect(toggleButton).toHaveAttribute("aria-expanded", "true");
    await expect(
      page.getByRole("navigation", { name: /mobile navigation/i })
    ).toBeVisible();

    await page.keyboard.press("Escape");
    await expect(toggleButton).toHaveAttribute("aria-expanded", "false");
  });

  test("custom 404 page renders for unknown routes", async ({ page }) => {
    await page.goto("/this-route-does-not-exist/");
    await expect(page.getByText(/page not found/i)).toBeVisible();
    await expect(
      page.getByRole("link", { name: /back to home/i })
    ).toBeVisible();
  });

  test("responsive layouts have no horizontal overflow across required viewports", async ({
    page,
  }) => {
    for (const vp of VIEWPORTS) {
      await page.setViewportSize({ width: vp.width, height: vp.height });
      for (const route of ROUTES) {
        await page.goto(route.path);
        const hasOverflow = await page.evaluate(
          () => document.documentElement.scrollWidth > window.innerWidth
        );
        expect(
          hasOverflow,
          `Horizontal overflow detected on ${route.path} at ${vp.name} (${vp.width}px)`
        ).toBe(false);
      }
    }
  });

  test("capture desktop and mobile screenshots", async ({ page }) => {
    await page.setViewportSize({ width: 1440, height: 900 });
    await page.goto("/");
    await page.screenshot({
      path: "docs/screenshots/desktop-home.png",
      fullPage: false,
    });
    await page.goto("/departments/");
    await page.screenshot({
      path: "docs/screenshots/desktop-departments.png",
      fullPage: false,
    });
    await page.goto("/stores/");
    await page.screenshot({
      path: "docs/screenshots/desktop-stores.png",
      fullPage: false,
    });

    await page.setViewportSize({ width: 390, height: 844 });
    await page.goto("/");
    await page.screenshot({
      path: "docs/screenshots/mobile-home.png",
      fullPage: false,
    });
    await page.goto("/stores/");
    await page.screenshot({
      path: "docs/screenshots/mobile-stores.png",
      fullPage: false,
    });
  });
});
