import { readFileSync } from "node:fs";
import { describe, expect, it } from "vitest";

const readComponent = (fileName: string) =>
  readFileSync(new URL(`./${fileName}`, import.meta.url), "utf8");

describe("homepage decorative media", () => {
  it("gives the profile portrait a descriptive accessible name", () => {
    expect(readComponent("profile-image.tsx")).toContain(
      "alt={`Portrait of ${publicProfile.name}`}",
    );
  });

  it("hides decorative external-link icons from assistive technology", () => {
    const projectSource = readComponent("projects-section.tsx");
    const socialSource = readComponent("social-links.tsx");

    expect(projectSource).toMatch(/<ArrowUpRight\s+aria-hidden(?:="true")?/);
    expect(socialSource).toMatch(
      /<FontAwesomeIcon\s+aria-hidden="true"\s+icon=\{faExternalLinkSquareAlt\}/,
    );
  });
});
