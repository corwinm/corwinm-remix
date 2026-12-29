export interface ProjectLink {
  label: string;
  href: string;
}

export interface FeaturedProject {
  title: string;
  category: string;
  description: string;
  highlights: string[];
  technologies: string[];
  storyHref?: string;
  links: ProjectLink[];
}

export interface ResumeProject {
  name: string;
  description: string;
  technologies: string[];
}

export const featuredProjects: FeaturedProject[] = [
  {
    title: "oil.code",
    category: "VS Code extension",
    description:
      "Edit a directory like a text file in VS Code. Rename a file by typing over its name, or move it by changing its path.",
    highlights: [
      "Built for developers who want an oil.nvim-style workflow without leaving VS Code.",
      "Supports create, move, rename, delete, preview, and directory navigation directly from the editor.",
    ],
    technologies: ["TypeScript", "VS Code API", "Vim workflows"],
    storyHref: "/blog/oil-code",
    links: [
      {
        label: "Marketplace",
        href: "https://marketplace.visualstudio.com/items?itemName=haphazarddev.oil-code",
      },
      {
        label: "GitHub",
        href: "https://github.com/corwinm/oil.code",
      },
    ],
  },
  {
    title: "Arashi",
    category: "CLI developer tool",
    description:
      "Create a Git worktree across several repositories at once. Arashi keeps related repos on the same feature branch.",
    highlights: [
      "Designed for multi-repo development and spec-driven workflows.",
      "Includes commands for creating, switching, syncing, and setting up coordinated worktrees.",
    ],
    technologies: ["TypeScript", "Node.js", "Git", "CLI UX"],
    storyHref: "/blog/arashi",
    links: [
      {
        label: "Docs",
        href: "https://arashi.haphazard.dev",
      },
      {
        label: "Marketplace",
        href: "https://marketplace.visualstudio.com/items?itemName=haphazarddev.arashi-vscode",
      },
      {
        label: "npm",
        href: "https://www.npmjs.com/package/arashi",
      },
      {
        label: "GitHub",
        href: "https://github.com/corwinm/arashi",
      },
    ],
  },
  {
    title: "coding-agents-tmux",
    category: "tmux integration",
    description:
      "See which coding agents are busy, idle, or waiting for input, then jump straight to their tmux sessions.",
    highlights: [
      "Makes it easier to manage multiple agent sessions from a single tmux workflow.",
      "Supports pi, opencode, and codex session discovery, switching, popups, and status summaries.",
    ],
    technologies: ["TypeScript", "tmux", "Terminal tooling", "Agent UX"],
    links: [
      {
        label: "GitHub",
        href: "https://github.com/corwinm/coding-agents-tmux",
      },
    ],
  },
  {
    title: "pi-extensions",
    category: "pi ecosystem",
    description:
      "Give the pi coding agent a few extra tricks, from interactive code reviews to Vim-style quit commands.",
    highlights: [
      "Includes packages for asking user questions, copying code blocks, interactive review, and Vim-style quit commands.",
      "A place for experimenting with pragmatic extensions that make pi more ergonomic day to day.",
    ],
    technologies: ["TypeScript", "pi", "Extensions", "Developer experience"],
    links: [
      {
        label: "GitHub",
        href: "https://github.com/HaphazardDev/pi-extensions",
      },
      {
        label: "pi.dev",
        href: "https://pi.dev",
      },
    ],
  },
];

export const resumeProjects: ResumeProject[] = featuredProjects.map(
  (project) => {
    const projectUrl =
      project.links.find((link) => link.label === "GitHub")?.href ??
      project.links[0]?.href ??
      "";

    return {
      name: `${project.title} - ${projectUrl.replace(/^https?:\/\//, "")}`,
      description: project.highlights[0] ?? project.description,
      technologies: project.technologies,
    };
  },
);
