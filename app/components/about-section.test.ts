import { createElement } from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { describe, expect, it } from "vitest";
import { publicProfile } from "~/content/profile";
import AboutSection from "./about-section";

const html = renderToStaticMarkup(createElement(AboutSection));
describe("about section content", () => {
  it("presents a personal introduction without a list of tools", () => {
    expect(html).toContain("Hi, I’m " + publicProfile.firstName);
    expect(html).not.toContain("<ul");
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
