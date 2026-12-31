import { expect, test, type Locator } from "@playwright/test";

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

test("blog cards leave image descriptions to the article content", async ({
  page,
}) => {
  await page.goto("/blog");
  const cards = page.locator(".post-card");
  for (const card of await cards.all()) {
    await expect(card.locator("img")).toHaveAttribute("alt", "");
    const title = await card.getByRole("heading").innerText();
    await expect(page.getByRole("link", { name: title })).toHaveCount(1);
  }
  await page.locator('a[href="/blog/oil-code"]').click();
  await expect(page.locator(".prose > img").first()).toHaveAttribute(
    "alt",
    /^Thanos Meme:/,
  );
});

test("page artwork loads and stays unique across the site", async ({
  page,
}) => {
  const artwork = new Set<string>();
  async function record(image: Locator, path: string) {
    await image.scrollIntoViewIfNeeded();
    const src = await image.evaluate(async (img: HTMLImageElement) => {
      await img.decode();
      return img.currentSrc;
    });
    expect(
      artwork.has(src),
      `${src} on ${path} already belongs to another page`,
    ).toBe(false);
    artwork.add(src);
  }

  await page.goto("/");
  await expect(page.locator("body")).toHaveAttribute("data-hydrated", "");
  const sceneCount = await page
    .getByRole("button", { name: /^Scene \d+ of \d+$/ })
    .count();
  expect(sceneCount).toBe(4);
  for (let i = 0; i < sceneCount; i++) {
    if (i > 0) await page.getByRole("button", { name: "Next scene" }).click();
    await record(page.locator(".landscape img"), "/");
  }

  await page.goto("/blog");
  const articles = await page
    .locator(".post-card")
    .evaluateAll((links) =>
      links.map((link) => new URL((link as HTMLAnchorElement).href).pathname),
    );
  expect(articles.length).toBeGreaterThan(0);
  for (const path of [
    "/blog",
    ...articles,
    "/resume",
    "/wishlist",
    "/missing-artwork-test",
  ]) {
    if (path !== "/blog") await page.goto(path);
    await expect(page.locator(".banner-art")).toHaveCount(1);
    for (const image of await page.locator("main img").all()) {
      await record(image, path);
    }
  }
});

test("scenes cycle on request and music starts only after activation", async ({
  page,
}) => {
  const requests: string[] = [];
  page.on("request", (request) => {
    if (request.url().includes("/scenes/"))
      requests.push(new URL(request.url()).pathname);
  });
  await page.goto("/");
  await expect(page.locator("body")).toHaveAttribute("data-hydrated", "");
  expect(requests).toEqual(["/scenes/office.webp"]);

  const next = page.getByRole("button", { name: "Next scene" });
  const previous = page.getByRole("button", { name: "Previous scene" });
  const shore = page.getByRole("button", { name: "Scene 3 of 4" });
  for (const [control, position, description] of [
    [previous, 4, /campfire/],
    [next, 1, /laptop.*red coffee mug/],
    [next, 2, /train/],
    [shore, 3, /driftwood/],
  ] as const) {
    await control.press("Enter");
    await expect(
      page.getByRole("button", { name: `Scene ${position} of 4` }),
    ).toHaveAttribute("aria-pressed", "true");
    await expect
      .poll(() =>
        page
          .getByRole("img", { name: description })
          .evaluate((img: HTMLImageElement) => img.naturalWidth),
      )
      .toBeGreaterThan(0);
  }
  const music = page.getByRole("button", { name: "Background music" });
  await expect(music).toHaveAttribute("aria-pressed", "false");
  await music.click();
  await expect(music).toHaveAttribute("aria-pressed", "true");
  await expect
    .poll(() =>
      page
        .locator("audio")
        .evaluate((audio: HTMLAudioElement) => audio.currentTime),
    )
    .toBeGreaterThan(0);
  await music.click();
  await expect(music).toHaveAttribute("aria-pressed", "false");
  await expect(page.locator("audio")).toHaveJSProperty("paused", true);
});

function runningEffects(artwork: Locator) {
  return artwork.evaluate((scene) => {
    const animations = scene.getAnimations({ subtree: true });
    return [
      ...new Set(
        animations
          .filter(
            (a): a is CSSAnimation =>
              a instanceof CSSAnimation && a.playState === "running",
          )
          .map((a) => a.animationName),
      ),
    ].sort();
  });
}

test("bookshop motion follows the banner crop and stops with reduced motion", async ({
  page,
}) => {
  await page.emulateMedia({ reducedMotion: "no-preference" });
  await page.goto("/blog");
  const banner = page.locator(".page-banner");
  const effects = () => runningEffects(banner);
  await expect
    .poll(effects)
    .toEqual(["drip", "rainfall", "ripple", "shop-glow", "splash"]);

  const image = banner.locator(".banner-art");
  await image.evaluate((img: HTMLImageElement) => img.decode());
  for (const [width, height] of [
    [390, 844],
    [844, 390],
    [1360, 800],
  ]) {
    await page.setViewportSize({ width, height });
    const offset = await image.evaluate((img: HTMLImageElement) => {
      const art = img.getBoundingClientRect();
      const overlay = img
        .parentElement!.querySelector(".bookshop svg")!
        .getBoundingClientRect();
      const scale = Math.max(
        art.width / img.naturalWidth,
        art.height / img.naturalHeight,
      );
      const [x, y] = getComputedStyle(img)
        .objectPosition.split(" ")
        .map(parseFloat);
      const w = img.naturalWidth * scale;
      const h = img.naturalHeight * scale;
      return Math.max(
        Math.abs(overlay.width - w),
        Math.abs(overlay.height - h),
        Math.abs(overlay.left - art.left - ((art.width - w) * x) / 100),
        Math.abs(overlay.top - art.top - ((art.height - h) * y) / 100),
      );
    });
    expect(offset).toBeLessThan(1);
  }
  await page.emulateMedia({ reducedMotion: "reduce" });
  await expect.poll(effects).toEqual([]);
  await expect(image).toBeVisible();
});

test("scene effects follow the selected artwork and reduced motion", async ({
  page,
}) => {
  await page.emulateMedia({ reducedMotion: "no-preference" });
  await page.goto("/");
  await expect(page.locator("body")).toHaveAttribute("data-hydrated", "");
  const effects = () => runningEffects(page.locator(".landscape"));

  for (const expected of [
    ["rainfall"],
    ["rainfall", "trickle"],
    ["ripple", "shore-break"],
    ["ember", "glow", "twinkle"],
  ]) {
    await expect.poll(effects).toEqual(expected);
    await page.emulateMedia({ reducedMotion: "reduce" });
    await expect.poll(effects).toEqual([]);
    await page.emulateMedia({ reducedMotion: "no-preference" });
    await expect.poll(effects).toEqual(expected);
    await page.getByRole("button", { name: "Next scene" }).click();
  }
  await expect.poll(effects).toEqual(["rainfall"]);
});

test("the mobile hero fits narrow screens and respects reduced motion", async ({
  page,
}) => {
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.setViewportSize({ width: 320, height: 690 });
  await page.goto("/");
  await page.evaluate(() => document.fonts.ready);
  expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBe(
    320,
  );
  await expect(page.getByRole("heading", { level: 1 })).toHaveText(
    "Corwin W. Marsh",
  );
  await expect(
    page.getByRole("button", { name: "Next scene" }),
  ).toBeInViewport();
  expect(
    await page
      .locator(".home-hero")
      .evaluate((hero) => hero.getAnimations({ subtree: true }).length),
  ).toBe(0);
  await page
    .getByRole("link", { name: "Get in touch", exact: true })
    .first()
    .click();
  await expect(page.locator("#contact")).toBeInViewport();
});

test("phone rotation preserves scene proportions and keeps the controls visible", async ({
  page,
}) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto("/");
  await page.evaluate(() => document.fonts.ready);
  for (const [width, height] of [
    [390, 844],
    [844, 390],
    [844, 320],
    [667, 375],
    [320, 568],
    [541, 320],
    [568, 320],
    [390, 844],
  ]) {
    await page.setViewportSize({ width, height });
    const brand = page.getByRole("link", { name: "Corwin W. Marsh home" });
    await expect(brand).toHaveText("Corwin W. Marsh");
    await expect(brand).toBeInViewport({ ratio: 1 });
    // The rain and embers are positioned relative to the full artwork.
    const ratios = await page
      .locator(".landscape img")
      .evaluate((image: HTMLImageElement) => {
        const rect = image.getBoundingClientRect();
        return [
          rect.width / rect.height,
          image.naturalWidth / image.naturalHeight,
        ];
      });
    expect(ratios[0], `${width}×${height}`).toBeCloseTo(ratios[1], 2);
    await expect(
      page.getByRole("button", { name: "Next scene" }),
    ).toBeInViewport({ ratio: 1 });
    await expect(page.locator(".home-actions")).toBeInViewport({ ratio: 1 });
  }
});

test.describe("static portfolio", () => {
  test.use({ javaScriptEnabled: false });
  test("keeps navigation and disclosures usable without interactive media", async ({
    page,
  }) => {
    await page.goto("/");
    await expect(page.getByRole("button", { name: "Next scene" })).toBeHidden();
    await expect(
      page.getByRole("button", { name: "Background music" }),
    ).toBeHidden();
    await page.getByRole("link", { name: "View projects" }).click();
    await page.getByText("Details for Arashi").click();
    await expect(page.getByText(/Designed for multi-repo/)).toBeVisible();
    await page.getByText("Slalom", { exact: true }).last().click();
    await expect(page.getByText(/Manage 5 direct reports/)).toBeVisible();
    const resume = page.getByRole("link", { name: "View resume (PDF)" });
    await expect(resume).toHaveAttribute("href", "/resume.pdf");
    await expect(resume).not.toHaveAttribute("download");
    await expect(page.locator('a[href="/resume"]')).toHaveCount(0);
  });
});

test("blog cards show keyboard focus and article navigation returns to the portfolio", async ({
  page,
}) => {
  await page.goto("/blog");
  const card = page.locator('a[href="/blog/arashi"]');
  const title = card.getByRole("heading");
  const defaultColor = await title.evaluate(
    (element) => getComputedStyle(element).color,
  );
  await page.getByRole("link", { name: "RSS feed", exact: true }).focus();
  await page.keyboard.press("Tab");
  await expect(card).toBeFocused();
  await expect(card).toHaveCSS("outline-style", "solid");
  await expect(title).not.toHaveCSS("color", defaultColor);
  await page.keyboard.press("Enter");
  const outline = page.getByRole("navigation", { name: "On this page" });
  await outline.getByRole("link", { name: "So what is Arashi?" }).click();
  await expect(page.locator("#what-is-arashi")).toBeInViewport();
  await page
    .getByRole("navigation", { name: "Main" })
    .getByRole("link", { name: "Projects" })
    .click();
  await expect(page).toHaveURL("/#projects");
  await expect(page.locator("#projects")).toBeInViewport();
});

test("sound stays under visitor control across page changes", async ({
  page,
}) => {
  await page.goto("/");
  const music = page.getByRole("button", { name: "Background music" });
  await music.click();
  await expect(music).toHaveAttribute("aria-pressed", "true");
  await page.getByRole("link", { name: "Blog", exact: true }).click();
  await expect(page).toHaveURL("/blog");
  await expect(music).toHaveAttribute("aria-pressed", "true");
  await music.click();
  await expect(page.locator("audio")).toHaveJSProperty("paused", true);
});

test("interior pages fit on small phones, including the full resume", async ({
  page,
}) => {
  for (const path of [
    "/blog",
    "/blog/arashi",
    "/blog/oil-code",
    "/blog/introduction",
    "/wishlist",
    "/resume",
  ]) {
    await page.setViewportSize({ width: 320, height: 680 });
    await page.goto(path);
    await page.evaluate(() => document.fonts.ready);
    await expect(page.getByRole("heading", { level: 1 })).toBeVisible();
    await expect(page.getByRole("navigation", { name: "Main" })).toBeVisible();
    expect(
      await page.evaluate(() => document.documentElement.scrollWidth),
      path,
    ).toBe(320);
    const banner = page.locator(".banner-art");
    await expect(banner).toHaveCSS("object-fit", "cover");
    await page.setViewportSize({ width: 680, height: 320 });
    await expect(banner).toHaveCSS("object-fit", "cover");
    await expect(banner).toBeInViewport({ ratio: 1 });
  }
  await expect(
    page.getByRole("heading", { name: "Professional Experience" }),
  ).toBeVisible();
  await expect(page.getByRole("heading", { name: "Education" })).toBeVisible();
  await page.emulateMedia({ media: "print" });
  await expect(
    page.getByRole("heading", { name: "Professional Experience" }),
  ).toBeVisible();
  await expect(page.getByRole("navigation", { name: "Main" })).toBeHidden();
  await expect(
    page.getByRole("link", { name: "Download resume PDF" }),
  ).toBeHidden();
});

test("wishlist names distinguish retailer links and sharing remains optional", async ({
  page,
}) => {
  await page.addInitScript(() => {
    Object.defineProperty(navigator, "share", { value: async () => {} });
  });
  await page.goto("/wishlist");
  await expect(
    page.getByRole("link", { name: "Amazon for Carly" }),
  ).toHaveAttribute("href", /^https:\/\/www.amazon.com\//);
  await expect(
    page.getByRole("button", { name: "Share Carly’s wishlist" }),
  ).toBeVisible();
  await expect(page.locator('meta[name="robots"]')).toHaveAttribute(
    "content",
    /noindex/,
  );
});
