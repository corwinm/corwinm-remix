import { createElement } from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { describe, expect, it } from "vitest";
import { publicProfile } from "~/content/profile";
import ContactSection from "./contact-section";

const html = renderToStaticMarkup(createElement(ContactSection));
describe("contact section", () => {
  it("has a linkable second-level heading", () => {
    expect(html).toMatch(/<h2 id="contact">.*Get in touch.*<\/h2>/);
  });
  it("links directly to Corwin’s social profiles and back to the top", () => {
    for (const href of [
      publicProfile.links.linkedin,
      publicProfile.links.bluesky,
      publicProfile.links.github,
      "#home",
    ])
      expect(html).toContain(`href="${href}"`);
  });
});
