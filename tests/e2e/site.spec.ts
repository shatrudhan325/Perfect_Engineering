import AxeBuilder from "@axe-core/playwright";
import { expect, test } from "@playwright/test";
import { projects } from "../../src/data/projects";
import { services } from "../../src/data/services";
import { industries } from "../../src/data/industries";

test("homepage links work and the hero image loads", async ({ page }) => {
  await page.goto("/");
  await expect(page.getByRole("heading", { level: 1 })).toContainText("Engineering");
  const hero = page.locator(".hero-image img");
  await expect.poll(() => hero.evaluate((img: HTMLImageElement) => img.naturalWidth)).toBeGreaterThan(0);
  await page.getByRole("link", { name: "Explore Our Projects" }).click();
  await expect(page).toHaveURL(/\/projects$/);
  await expect(page.getByRole("heading", { level: 1 })).toHaveText("Industrial project portfolio.");
});

test("the proposed execution workflow changes stages with the keyboard", async ({ page, browserName, isMobile }) => {
  test.skip(browserName !== "chromium" || isMobile, "Run workflow navigation once.");
  await page.goto("/");
  const initial = page.getByRole("tab", { name: /Requirement discussion/ });
  await initial.focus();
  await page.keyboard.press("ArrowRight");
  const selected = page.getByRole("tab", { name: /Scope review/ });
  await expect(selected).toHaveAttribute("aria-selected", "true");
  await expect(selected).toBeFocused();
  await expect(page.getByRole("tabpanel")).toContainText("Review drawings");
  await page.keyboard.press("End");
  await expect(page.getByRole("tabpanel")).toContainText("outstanding items");
});

test("responsive navigation opens, supports Escape and follows links", async ({ page, isMobile }) => {
  await page.goto("/");
  if (isMobile) {
    const open = page.getByRole("button", { name: "Open menu" });
    await open.click();
    const menu = page.getByRole("dialog", { name: "Menu" });
    await expect(menu).toBeVisible();
    await page.keyboard.press("Escape");
    await expect(menu).not.toBeVisible();
    await expect(open).toBeFocused();
    await open.click();
    await menu.getByText("Browse services").click();
    await menu.getByRole("link", { name: "Steel Structure Fabrication" }).click();
  } else {
    const open = page.getByRole("button", { name: "Browse services" });
    await open.click();
    await expect(open).toHaveAttribute("aria-expanded", "true");
    await page.keyboard.press("Escape");
    await expect(open).toBeFocused();
    await expect(open).toHaveAttribute("aria-expanded", "false");
    await open.click();
    await page.getByRole("navigation", { name: "Main navigation" }).getByRole("link", { name: "Steel Structure Fabrication" }).click();
  }
  await expect(page.getByRole("heading", { level: 1 })).toHaveText("Steel Structure Fabrication");
  await expect(page.getByRole("navigation", { name: "Breadcrumb" })).toBeVisible();
});

test("portfolio filters, restores URL state, switches view and resets", async ({ page }) => {
  await page.goto("/projects?location=Nepal&view=list");
  const filters = page.locator("#project-directory");
  await expect(filters.getByRole("status")).toHaveText("1 project");
  await expect(filters.getByRole("heading", { name: "Himalayan Distillery Limited" })).toBeVisible();
  await expect(filters.getByRole("button", { name: "List view" })).toHaveAttribute("aria-pressed", "true");
  await filters.getByRole("button", { name: "Reset filters" }).click();
  await expect(filters.getByRole("status")).toHaveText("14 projects");
  await filters.getByRole("combobox", { name: "Industry" }).selectOption("boilers");
  await expect(filters.getByRole("status")).toHaveText("3 projects");
  await filters.getByRole("searchbox").fill("not a facility");
  await expect(filters.getByRole("heading", { name: "No projects match these filters" })).toBeVisible();
  await filters.getByRole("button", { name: "Clear filters" }).click();
  await filters.getByRole("combobox", { name: "Sort by" }).selectOption("az");
  await expect(filters.getByRole("heading", { level: 3 }).first()).toHaveText("Dalmia Bharat Sugar");
  await expect(page).toHaveURL(/sort=az/);
});

test("gallery filtering, preview controls, keyboard navigation and focus restoration", async ({ page }) => {
  await page.goto("/gallery");
  await page.getByRole("button", { name: "Industrial Piping", exact: true }).click();
  const photos = page.getByRole("button", { name: /^Open image/ });
  await expect(photos).toHaveCount(4);
  await photos.first().click();
  const dialog = page.getByRole("dialog");
  await expect(dialog.getByRole("heading")).toHaveText("Process piping assembly");
  await page.keyboard.press("ArrowRight");
  await expect(dialog.getByRole("heading")).toHaveText("Process pipework and access framing");
  await dialog.getByRole("button", { name: "Zoom in" }).click();
  await expect(dialog.getByRole("region", { name: "Zoomed photograph" })).toBeVisible();
  await dialog.getByRole("button", { name: "Previous image" }).click();
  await expect(dialog.getByRole("heading")).toHaveText("Process piping assembly");
  await page.keyboard.press("Escape");
  await expect(dialog).not.toBeVisible();
  await expect(photos.first()).toBeFocused();
});

test("equipment catalog filters and opens the brochure photograph", async ({ page }) => {
  await page.goto("/equipment");
  await page.getByRole("button", { name: "Plate forming", exact: true }).click();
  const photos = page.getByRole("button", { name: /^Open image/ });
  await expect(photos).toHaveCount(1);
  await photos.first().click();
  await expect(page.getByRole("dialog").getByRole("heading")).toHaveText("20 mm plate rolling machine");
});

test("the gallery supports touch swipes on mobile", async ({ page, isMobile }) => {
  test.skip(!isMobile, "Run on mobile browsers.");
  await page.goto("/gallery");
  await page.getByRole("button", { name: "Industrial Piping", exact: true }).click();
  await page.getByRole("button", { name: /^Open image/ }).first().click();
  const dialog = page.getByRole("dialog");
  const photo = dialog.locator(".lightbox-viewport");
  await photo.dispatchEvent("touchstart", { touches: [{ identifier: 1, clientX: 240, clientY: 100 }] });
  await photo.dispatchEvent("touchend", { changedTouches: [{ identifier: 1, clientX: 90, clientY: 105 }] });
  await expect(dialog.getByRole("heading")).toHaveText("Process pipework and access framing");
});

test("quotation validates fields, handles delivery failure and confirms accepted enquiries", async ({ page }) => {
  let calls = 0;
  await page.route("**/api/enquiry", async (route) => {
    calls += 1;
    expect(route.request().postDataJSON()).toMatchObject({ service: "tank-fabrication", consent: true });
    await route.fulfill({
      status: calls === 1 ? 503 : 200,
      json: calls === 1 ? { message: "Delivery unavailable." } : { success: true },
    });
  });
  await page.goto("/request-quote?service=tank-fabrication");
  await page.getByRole("button", { name: "Send Quote Request" }).click();
  await expect(page.getByText("Enter your full name.")).toBeVisible();
  await expect(page.getByLabel("Required service")).toHaveValue("tank-fabrication");
  expect(calls).toBe(0);
  await page.getByLabel("Full name").fill("Priya Sharma");
  await page.getByLabel("Company name").fill("Example Industries");
  await page.getByLabel("Designation").fill("Project manager");
  await page.getByLabel("Business email").fill("test@example.com");
  await page.getByLabel("Phone number").fill("+91 90000 01111");
  await page.getByLabel("Industry", { exact: true }).selectOption("distillery-ethanol");
  await page.getByLabel("Project location").fill("Pune, India");
  await page.getByLabel("Estimated project timeline").selectOption("Still planning");
  await page.getByLabel("Project requirements").fill("Fabricate two storage tanks to the supplied drawings.");
  await page.getByRole("checkbox").check();
  await page.getByRole("button", { name: "Send Quote Request" }).click();
  await expect(page.locator(".enquiry-form").getByRole("alert")).toContainText("Delivery unavailable");
  await expect(page.getByRole("heading", { name: "Enquiry sent." })).not.toBeVisible();
  await page.getByRole("button", { name: "Send Quote Request" }).click();
  await expect(page.getByRole("heading", { name: "Enquiry sent." })).toBeVisible();
  expect(calls).toBe(2);
});

test("contact form validates and shows provider confirmation", async ({ page }) => {
  await page.route("**/api/enquiry", (route) => route.fulfill({ status: 200, json: { success: true } }));
  await page.goto("/contact");
  await page.getByLabel("Full name").fill("Priya Sharma");
  await page.getByLabel("Business email").fill("test@example.com");
  await page.getByLabel("Phone number").fill("+91 90000 01111");
  await page.getByLabel("Message", { exact: true }).fill("Please discuss fabrication work with our engineering team.");
  await page.getByRole("checkbox").check();
  await page.getByRole("button", { name: "Send Enquiry" }).click();
  await expect(page.getByRole("heading", { name: "Enquiry sent." })).toBeVisible();
});

test("no horizontal overflow at requested device widths", async ({ page, browserName, isMobile }) => {
  test.skip(browserName !== "chromium" || isMobile, "Run viewport matrix once.");
  for (const width of [320, 375, 768, 1024, 1440, 1920]) {
    await page.setViewportSize({ width, height: 900 });
    for (const path of ["/", "/projects?view=list", "/gallery", "/request-quote"]) {
      await page.goto(path, { waitUntil: "domcontentloaded" });
      await expect.poll(() => page.evaluate(() => document.documentElement.scrollWidth)).toBeLessThanOrEqual(width);
    }
  }
});

test("all sitemap routes, local links and brochure download resolve", async ({ page, request, browserName, isMobile }) => {
  test.skip(browserName !== "chromium" || isMobile, "Run HTTP crawl once.");
  const expected = [
    "/", "/about", "/services", "/industries", "/projects", "/equipment", "/safety-quality", "/clients", "/gallery",
    "/contact", "/request-quote", "/privacy-policy", "/terms",
    ...projects.map(({ slug }) => `/projects/${slug}`),
    ...services.map(({ slug }) => `/services/${slug}`),
    ...industries.map(({ slug }) => `/industries/${slug}`),
  ];
  const seen = new Set(expected);
  const observed = new Set<string>();
  const localLinks = /href="([^"]+)"/g;
  for (const path of expected) {
    const response = await request.get(path);
    expect(response.status(), path).toBe(200);
    const html = await response.text();
    expect(html, path).toContain("<h1");
    for (const [, href] of html.matchAll(localLinks)) {
      if (href.startsWith("/") && !href.startsWith("/_next")) observed.add(href.split(/[?#]/)[0]);
    }
  }
  for (const path of [...observed].filter((link) => !seen.has(link))) expect((await request.get(path)).ok(), path).toBe(true);
  const profile = await request.get("/documents/perfect-engineering-company-profile.pdf");
  expect(profile.headers()["content-type"]).toContain("application/pdf");
  const robots = await request.get("/robots.txt");
  const sitemap = await request.get("/sitemap.xml");
  expect(robots.ok()).toBe(true);
  expect(sitemap.ok()).toBe(true);
  const sitemapText = await sitemap.text();
  if (sitemapText.includes("<loc>")) {
    expect(sitemapText.match(/<loc>/g)).toHaveLength(expected.length);
    expect(sitemapText).toContain("/projects/himalayan-distillery</loc>");
  }
  const invalidEnquiry = await request.post("/api/enquiry", { data: { kind: "contact" } });
  expect(invalidEnquiry.status()).toBe(400);
  expect(invalidEnquiry.headers()["cache-control"]).toBe("no-store");
  const response = await page.goto("/projects/invalid-project");
  expect(response?.status()).toBe(404);
  await expect(page.getByRole("heading", { name: "Page not found." })).toBeVisible();
});

test("representative routes pass automated accessibility scans", async ({ page, browserName, isMobile }) => {
  test.skip(browserName !== "chromium" || isMobile, "Run automated accessibility scan once.");
  for (const path of ["/", "/projects", "/gallery", "/request-quote", "/safety-quality"]) {
    await page.goto(path);
    const results = await new AxeBuilder({ page }).withTags(["wcag2a", "wcag2aa", "wcag21aa", "wcag22aa"]).analyze();
    expect(results.violations.map(({ id, nodes }) => ({ id, targets: nodes.map(({ target }) => target) })), path).toEqual([]);
  }
});
