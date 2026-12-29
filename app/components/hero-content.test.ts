import { createElement } from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { describe, expect, it } from "vitest";
import { publicProfile } from "~/content/profile";
import Hero from "./hero";

const html = renderToStaticMarkup(createElement(Hero));
describe("homepage introduction", () => {
  it("renders Corwin’s name and all three roles before hydration", () => {
    expect(html).toMatch(/<h1[^>]*>.*Corwin W\. Marsh.*<\/h1>/);
    expect(html).toContain("Software Architect. Agentic Engineer. Dad.");
  });
  it("offers direct paths to projects and contact", () => {
    expect(html).toMatch(/href="#projects"[^>]*>View projects/);
    expect(html).toMatch(/href="#contact"[^>]*>Get in touch/);
    for (const href of [
      publicProfile.links.github,
      publicProfile.links.linkedin,
      publicProfile.links.bluesky,
    ])
      expect(html).toContain(href);
  });
});
