import { renderToStaticMarkup } from "react-dom/server";
import { MemoryRouter } from "react-router";
import { describe, expect, it } from "vitest";
import WritingSection from "./writing-section";

describe("WritingSection", () => {
  const samplePosts = [
    {
      slug: "arashi",
      created: "2026-05-31",
      displayDate: "May 31, 2026",
      title: "Chasing the Storm. The Arashi CLI",
      description:
        "Why Arashi makes sense in 2026 and how it helps tame multi-repo, agent-driven work.",
      img: "/blog-arashi-cli-og.png",
      imgAlt: "",
    },
  ];

  it("renders article cards, dates, and archive/RSS links", () => {
    const markup = renderToStaticMarkup(
      <MemoryRouter>
        <WritingSection posts={samplePosts} />
      </MemoryRouter>,
    );

    expect(markup).toContain('id="writing"');
    expect(markup).toContain('href="/blog/arashi"');
    expect(markup).toContain("Chasing the Storm. The Arashi CLI");
    expect(markup).toContain("May 31, 2026");
    expect(markup).toContain('href="/blog"');
    expect(markup).toContain('href="/rss.xml"');
  });

  it("renders nothing when no posts are supplied", () => {
    const markup = renderToStaticMarkup(
      <MemoryRouter>
        <WritingSection posts={[]} />
      </MemoryRouter>,
    );

    expect(markup).toBe("");
  });
});
