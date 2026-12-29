import { readFileSync } from "node:fs";
import { describe, expect, it } from "vitest";

const readComponent = (fileName: string) =>
  readFileSync(new URL(`./${fileName}`, import.meta.url), "utf8");

const componentSources = [
  "../routes/wishlist.tsx",
  "profile-section.tsx",
  "profile-link.tsx",
  "social-links.tsx",
].map((fileName) => ({ fileName, source: readComponent(fileName) }));

const appStyles = readFileSync(new URL("../app.css", import.meta.url), "utf8");

describe("reduced-motion support", () => {
  it.each(componentSources)(
    "$fileName reads the visitor's reduced-motion preference",
    ({ source }) => {
      expect(source).toContain("useReducedMotion");
      expect(source).toContain(
        "const shouldReduceMotion = useReducedMotion();",
      );
    },
  );

  it("reveals entrance content without scripting or hydration", () => {
    expect(appStyles).toMatch(
      /@media \(scripting: none\)[^{]*\{\s*\[data-motion-entrance\]\s*\{\s*opacity: 1 !important;/,
    );
    expect(appStyles).toContain(
      "body:not([data-hydrated]) [data-motion-entrance]",
    );
    expect(readComponent("../routes/wishlist.tsx")).toContain(
      'data-motion-entrance=""',
    );
  });

  it("keeps entrance markup SSR-stable and marks it for CSS overrides", () => {
    const profileSectionSource = readComponent("profile-section.tsx");
    expect(profileSectionSource).toContain('data-motion-entrance=""');
    expect(profileSectionSource).toContain(
      "initial={{ opacity: 0, translateY: 64 }}",
    );
  });

  it("makes entrance content immediately visible with reduced motion before hydration", () => {
    expect(appStyles).toMatch(
      /@media \(prefers-reduced-motion: reduce\)[\s\S]*\[data-motion-entrance\][\s\S]*opacity: 1 !important;[\s\S]*transform: none !important;/,
    );
    expect(appStyles).toMatch(
      /@media \(prefers-reduced-motion: reduce\)[\s\S]*html \{[\s\S]*scroll-behavior: auto !important;/,
    );
    expect(appStyles).toMatch(
      /@media \(prefers-reduced-motion: reduce\)[\s\S]*\[data-slot="button"\][\s\S]*transition-duration: 0s !important;[\s\S]*transform: none !important;/,
    );
  });

  it("removes entrance transition duration when reduced motion is requested", () => {
    expect(readComponent("profile-section.tsx")).toMatch(
      /transition=\{\s*shouldReduceMotion\s*\? \{ duration: 0 \}/,
    );
  });

  it("disables hover and tap transforms on animated links", () => {
    const profileLinkSource = readComponent("profile-link.tsx");
    expect(profileLinkSource.match(/const shouldReduceMotion/g)).toHaveLength(
      2,
    );
    expect(
      profileLinkSource.match(/whileHover=\{\s*shouldReduceMotion/g),
    ).toHaveLength(2);
    expect(
      profileLinkSource.match(/whileTap=\{\s*shouldReduceMotion/g),
    ).toHaveLength(2);

    const socialLinksSource = readComponent("social-links.tsx");
    expect(
      socialLinksSource.match(/whileHover=\{\s*shouldReduceMotion/g),
    ).toHaveLength(2);
    expect(
      socialLinksSource.match(/whileTap=\{\s*shouldReduceMotion/g),
    ).toHaveLength(2);
  });
});
