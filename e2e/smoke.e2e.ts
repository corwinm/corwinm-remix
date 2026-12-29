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

test("alternate-host requests publish production metadata and discovery URLs", async ({
  page,
  request,
}) => {
  const origin = "https://www.corwinmarsh.com";
  for (const path of [
    "/",
    "/blog",
    "/blog/introduction",
    "/wishlist",
    "/resume",
  ]) {
    await page.goto(path);
    expect(new URL(page.url()).origin).not.toBe(origin);
    await expect(page.locator('link[rel="canonical"]')).toHaveAttribute(
      "href",
      origin + path,
    );
    await expect(page.locator('meta[property="og:url"]')).toHaveAttribute(
      "content",
      origin + path,
    );
    if (path === "/") {
      await expect(page.locator('meta[property="og:image"]')).toHaveAttribute(
        "content",
        origin + "/corwin-marsh-social.jpg",
      );
      const profile = JSON.parse(
        await page.locator('script[type="application/ld+json"]').innerText(),
      );
      expect(profile.mainEntity.image).toBe(origin + "/profile-2025.jpg");
      expect(profile.url).toBe(origin + "/");
    }
  }
  const rss = await (await request.get("/rss.xml")).text();
  expect(rss).toContain(`<link>${origin}/blog</link>`);
  expect(rss).toContain(`href="${origin}/rss.xml" rel="self"`);
  expect(rss).toContain(`<link>${origin}/blog/introduction</link>`);
  expect(rss).toContain(`<guid>${origin}/blog/introduction</guid>`);
  expect(await (await request.get("/sitemap.xml")).text()).toContain(
    `<loc>${origin}/blog/introduction</loc>`,
  );
  expect(await (await request.get("/robots.txt")).text()).toContain(
    `Sitemap: ${origin}/sitemap.xml`,
  );
});

test("the document head advertises the blog feed", async ({ page }) => {
  await page.goto("/blog/introduction");
  const feed = page.locator(
    'head link[rel="alternate"][type="application/rss+xml"]',
  );
  await expect(feed).toHaveAttribute("href", "/rss.xml");
  await expect(feed).toHaveAttribute("title", "Corwin W. Marsh - Blog");
});

test("blog links keep their titles and describe only informative images", async ({
  page,
}) => {
  await page.goto("/blog");
  const card = page.locator('a[href="/blog/arashi"]');
  await expect(card.locator("img")).toHaveAttribute("alt", "");
  await expect(card).toHaveAccessibleName(
    /^Chasing the Storm\. The Arashi CLI/,
  );
  const article = page.locator('a[href="/blog/oil-code"]');
  await expect(article.locator("img")).toHaveAttribute("alt", /^Thanos Meme:/);
  await expect(article).toHaveAccessibleName(
    /^The what, why, and how of Oil\.code Thanos Meme:/,
  );
});

test("interactive developer workbench and command palette work on the homepage", async ({
  page,
}) => {
  await page.goto("/");
  await expect(page.locator("body")).toHaveAttribute("data-hydrated", "");

  const workbench = page.locator("#workbench");
  await workbench.scrollIntoViewIfNeeded();

  // oil.code simulator: rename a buffer line and apply via :w
  await workbench.getByRole("button", { name: "Rename draft" }).click();
  await expect(workbench).toContainText(
    "content/draft-notes.md → content/architecture-spec.md",
  );
  await workbench.getByRole("button", { name: /:w — Apply 1 change/ }).click();
  await expect(workbench).toContainText(
    ":w applied 1 filesystem operation cleanly.",
  );

  // Arashi simulator: add a synchronized multi-repo worktree
  await workbench.getByRole("tab", { name: "Arashi" }).click();
  await workbench
    .getByRole("button", { name: "arashi add feat/observatory" })
    .click();
  await expect(workbench).toContainText(
    ".worktrees/feat-observatory/web-frontend",
  );

  // coding-agents-tmux simulator: approve human-in-the-loop diff and verify cross-tool sync into oil.code
  await workbench.getByRole("tab", { name: "coding-agents-tmux" }).click();
  await workbench.getByRole("button", { name: "Approve diff [y]" }).click();
  await expect(workbench).toContainText("applied changes & verified 14/14");
  await workbench.getByRole("tab", { name: "oil.code" }).click();
  await expect(workbench).toContainText("via codex");

  // Pacific Northwest Sky Dial: switch atmosphere to Night
  const nightSkyButton = page.getByRole("button", { name: "Night" });
  await nightSkyButton.click();
  await expect(nightSkyButton).toHaveAttribute("aria-pressed", "true");

  // Vim statusline command bar: open, filter, and close via Escape
  await page.getByRole("button", { name: "Open command bar" }).click();
  const commandBar = page.getByRole("region", { name: "Command bar" });
  await expect(commandBar).toBeVisible();
  await commandBar
    .getByRole("textbox", { name: "Command input" })
    .fill("arashi");
  await expect(commandBar).toContainText(":arashi");
  await page.keyboard.press("Escape");
  await expect(commandBar).toBeHidden();
});
