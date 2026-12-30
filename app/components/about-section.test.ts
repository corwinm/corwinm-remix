import { createElement } from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { MemoryRouter } from "react-router";
import { describe, expect, it } from "vitest";
import { publicProfile } from "~/content/profile";
import AboutSection from "./about-section";

const html = renderToStaticMarkup(
  createElement(MemoryRouter, null, createElement(AboutSection)),
);
describe("about section content", () => {
  it("presents a personal introduction without a list of tools", () => {
    expect(html).toContain("Hi, I’m " + publicProfile.firstName);
    expect(html).not.toContain("<ul");
  });

  it("links to current work without a portrait or pizza-shop introduction", () => {
    expect(html).toContain('href="/blog/arashi"');
    expect(html).not.toContain("<img");
    expect(html).not.toMatch(/pizza/i);
  });

  it("preserves career facts and engineering focus", () => {
    for (const fact of [
      publicProfile.employer.url,
      publicProfile.employer.name,
      publicProfile.jobTitle,
      publicProfile.city,
      "since 2014",
      "frontend platforms",
      "AI agents",
    ])
      expect(html).toContain(fact);
  });
});
