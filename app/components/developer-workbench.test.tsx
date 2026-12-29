import { renderToStaticMarkup } from "react-dom/server";
import { describe, expect, it } from "vitest";
import DeveloperWorkbench from "./developer-workbench";

describe("DeveloperWorkbench", () => {
  const markup = renderToStaticMarkup(<DeveloperWorkbench />);

  it("exposes all four interactive tool simulator tabs", () => {
    expect(markup).toContain('id="workbench"');
    expect(markup).toContain('role="tablist"');
    for (const label of [
      "oil.code",
      "Arashi",
      "coding-agents-tmux",
      "pi-extensions",
    ]) {
      expect(markup).toContain(label);
    }
  });

  it("renders the oil.code buffer simulator by default for SSR and no-JS visitors", () => {
    expect(markup).toContain("oil:///workspace/corwinmarsh.com/");
    expect(markup).toContain("Pending Filesystem Plan");
    expect(markup).toContain("content/draft-notes.md");
  });
});
