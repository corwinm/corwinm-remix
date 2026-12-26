import { expect, test } from "@playwright/test";

test.beforeEach(async ({ page }) => {
  // Analytics endpoints are provided by Vercel only in hosted deployments.
  await page.route("**/_vercel/**/script.js", (route) =>
    route.fulfill({ contentType: "application/javascript", body: "" }),
  );
});

test("server content recovers when the client bundle fails", async ({
  page,
}) => {
  await page.route("**/assets/*.js", (route) => route.abort());
  await page.goto("/");
  await expect(page.locator("h1 [data-motion-entrance]").first()).toHaveCSS(
    "opacity",
    "1",
    { timeout: 7000 },
  );
  await expect(page.locator("body")).not.toHaveAttribute("data-hydrated", "");
});

test("keyboard users can skip the header and navigate to an MDX article", async ({
  page,
}) => {
  const errors: string[] = [];
  page.on("pageerror", (error) => errors.push(error.message));
  await page.goto("/");
  await expect(page.locator("body")).toHaveAttribute("data-hydrated", "");
  await page.keyboard.press("Tab");
  await expect(
    page.getByRole("link", { name: "Skip to main content" }),
  ).toBeFocused();
  await page.keyboard.press("Enter");
  await expect(page.getByRole("main")).toBeFocused();
  await page.getByRole("link", { name: "Blog", exact: true }).click();
  await page.locator('a[href="/blog/introduction"]').click();
  await expect(page.getByRole("heading", { level: 1 })).toContainText(
    "blog introduction",
  );
  await page.getByRole("link", { name: "Back to Blog" }).click();
  await expect(page).toHaveURL("/blog");
  expect(errors).toEqual([]);
});

test("mobile navigation and resume PDF download", async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto("/");
  await page.getByRole("link", { name: "Projects", exact: true }).click();
  await expect(page).toHaveURL("/#projects");
  await expect(page.locator("#projects")).toBeInViewport();
  await page.goto("/resume");
  const download = page.waitForEvent("download");
  await page.getByRole("link", { name: "Download resume PDF" }).click();
  const file = await download;
  expect(file.suggestedFilename()).toBe("resume.pdf");
  expect(await file.failure()).toBeNull();
  const response = await page.request.get("/resume.pdf");
  expect((await response.body()).subarray(0, 5).toString()).toBe("%PDF-");
});

for (const mode of ["reduced motion", "no JavaScript"] as const) {
  test.describe(mode, () => {
    test.use({
      javaScriptEnabled: mode !== "no JavaScript",
      reducedMotion: mode === "reduced motion" ? "reduce" : "no-preference",
    });
    test("homepage and wishlist content is visible", async ({ page }) => {
      for (const path of ["/", "/wishlist"]) {
        await page.goto(path);
        const entrances = page.locator("[data-motion-entrance]");
        await expect(entrances.first()).toBeAttached();
        for (const element of await entrances.all()) {
          await expect(element).toHaveCSS("opacity", "1", { timeout: 1500 });
          await expect(element).toHaveCSS("transform", "none", {
            timeout: 1500,
          });
        }
      }
    });
  });
}

test("unknown URLs return a navigable 404", async ({ page }) => {
  expect((await page.goto("/missing-smoke-test"))?.status()).toBe(404);
  await expect(
    page.getByRole("heading", { name: "Page not found" }),
  ).toBeVisible();
  await page.getByRole("link", { name: "Back to home" }).click();
  await expect(page).toHaveURL("/");
});
