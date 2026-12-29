import {
  ArrowUpRight,
  BookOpen,
  Briefcase,
  Check,
  Compass,
  Copy,
  FileText,
  FolderGit2,
  GitBranch,
  Layers,
  Mail,
  Rss,
  Search,
  Sparkles,
  Terminal,
  User,
  X,
} from "lucide-react";
import { useEffect, useMemo, useRef, useState, type ReactNode } from "react";
import { useLocation, useNavigate } from "react-router";
import { publicProfile } from "~/content/profile";

export type WorkbenchToolId = "oil-code" | "arashi" | "tmux" | "pi";

export const WORKBENCH_SELECT_EVENT = "corwin:workbench-select";

export function dispatchWorkbenchSelect(tool: WorkbenchToolId) {
  window.dispatchEvent(
    new CustomEvent<WorkbenchToolId>(WORKBENCH_SELECT_EVENT, { detail: tool }),
  );
}

interface PaletteCommand {
  id: string;
  group: "Interactive Workbench" | "Navigate" | "Pages & Feeds" | "Connect";
  label: string;
  hint: string;
  keywords: string[];
  icon: ReactNode;
  run: () => void;
}

interface CommandPaletteProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

function CommandPaletteDialog({ onClose }: { onClose: () => void }) {
  const [query, setQuery] = useState("");
  const [selectedIndex, setSelectedIndex] = useState(0);
  const [copied, setCopied] = useState(false);
  const inputRef = useRef<HTMLInputElement | null>(null);
  const navigate = useNavigate();
  const location = useLocation();

  useEffect(() => {
    const id = window.requestAnimationFrame(() => {
      inputRef.current?.focus();
    });
    return () => window.cancelAnimationFrame(id);
  }, []);

  const commands: PaletteCommand[] = useMemo(() => {
    const jumpToHash = (hash: string) => {
      onClose();
      if (location.pathname !== "/") {
        navigate(`/${hash}`);
        return;
      }

      const element = document.querySelector(hash);
      if (element) {
        element.scrollIntoView({ behavior: "smooth" });
        window.history.replaceState(null, "", hash);
      }
    };

    const openWorkbenchTool = (tool: WorkbenchToolId) => {
      onClose();
      if (location.pathname !== "/") {
        navigate("/#workbench");
        window.setTimeout(() => dispatchWorkbenchSelect(tool), 250);
        return;
      }

      dispatchWorkbenchSelect(tool);
      document
        .getElementById("workbench")
        ?.scrollIntoView({ behavior: "smooth" });
    };

    return [
      {
        id: "tool-oil",
        group: "Interactive Workbench",
        label: "Launch oil.code buffer simulator",
        hint: "Edit filesystem like text",
        keywords: ["oil", "vscode", "vim", "files", "editor", "workbench"],
        icon: (
          <Terminal className="h-4 w-4 text-indigo-500 dark:text-indigo-300" />
        ),
        run: () => openWorkbenchTool("oil-code"),
      },
      {
        id: "tool-arashi",
        group: "Interactive Workbench",
        label: "Launch Arashi worktree graph",
        hint: "Multi-repo Git worktrees",
        keywords: ["arashi", "git", "worktree", "cli", "meta-repo"],
        icon: <GitBranch className="h-4 w-4 text-sky-500 dark:text-sky-300" />,
        run: () => openWorkbenchTool("arashi"),
      },
      {
        id: "tool-tmux",
        group: "Interactive Workbench",
        label: "Launch coding-agents-tmux cockpit",
        hint: "Live agent session switcher",
        keywords: ["tmux", "agents", "codex", "pi", "opencode", "sessions"],
        icon: (
          <Layers className="h-4 w-4 text-emerald-500 dark:text-emerald-300" />
        ),
        run: () => openWorkbenchTool("tmux"),
      },
      {
        id: "tool-pi",
        group: "Interactive Workbench",
        label: "Launch pi-extensions playground",
        hint: "Composable agent extensions",
        keywords: ["pi", "extensions", "workflow", "review"],
        icon: (
          <Sparkles className="h-4 w-4 text-amber-500 dark:text-amber-300" />
        ),
        run: () => openWorkbenchTool("pi"),
      },
      {
        id: "nav-about",
        group: "Navigate",
        label: "About & Engineering Principles",
        hint: "#about",
        keywords: ["about", "bio", "slalom", "seattle", "principles"],
        icon: <User className="h-4 w-4" />,
        run: () => jumpToHash("#about"),
      },
      {
        id: "nav-projects",
        group: "Navigate",
        label: "Featured Projects",
        hint: "#projects",
        keywords: ["projects", "open source", "tools", "code"],
        icon: <FolderGit2 className="h-4 w-4" />,
        run: () => jumpToHash("#projects"),
      },
      {
        id: "nav-experience",
        group: "Navigate",
        label: "Career Experience",
        hint: "#experience",
        keywords: ["experience", "career", "slalom", "dominos", "history"],
        icon: <Briefcase className="h-4 w-4" />,
        run: () => jumpToHash("#experience"),
      },
      {
        id: "nav-writing",
        group: "Navigate",
        label: "Latest Writing & Field Notes",
        hint: "#writing",
        keywords: ["writing", "articles", "posts", "blog", "notes"],
        icon: <BookOpen className="h-4 w-4" />,
        run: () => jumpToHash("#writing"),
      },
      {
        id: "nav-contact",
        group: "Navigate",
        label: "Connect with Corwin",
        hint: "#contact",
        keywords: ["contact", "social", "reach out"],
        icon: <Mail className="h-4 w-4" />,
        run: () => jumpToHash("#contact"),
      },
      {
        id: "page-blog",
        group: "Pages & Feeds",
        label: "Open Blog Archive",
        hint: "/blog",
        keywords: ["blog", "articles", "mdx", "arashi", "oil"],
        icon: <BookOpen className="h-4 w-4" />,
        run: () => {
          onClose();
          navigate("/blog");
        },
      },
      {
        id: "page-resume",
        group: "Pages & Feeds",
        label: "Open Web Resume",
        hint: "/resume",
        keywords: ["resume", "cv", "skills", "education"],
        icon: <FileText className="h-4 w-4" />,
        run: () => {
          onClose();
          navigate("/resume");
        },
      },
      {
        id: "page-rss",
        group: "Pages & Feeds",
        label: "Subscribe via RSS Feed",
        hint: "/rss.xml",
        keywords: ["rss", "feed", "xml", "subscribe"],
        icon: <Rss className="h-4 w-4" />,
        run: () => {
          onClose();
          window.location.assign("/rss.xml");
        },
      },
      {
        id: "connect-github",
        group: "Connect",
        label: "GitHub (@corwinm)",
        hint: "External",
        keywords: ["github", "code", "repos"],
        icon: <ArrowUpRight className="h-4 w-4" />,
        run: () => {
          onClose();
          window.open(
            publicProfile.links.github,
            "_blank",
            "noopener,noreferrer",
          );
        },
      },
      {
        id: "connect-linkedin",
        group: "Connect",
        label: "LinkedIn Profile",
        hint: "External",
        keywords: ["linkedin", "work", "network"],
        icon: <ArrowUpRight className="h-4 w-4" />,
        run: () => {
          onClose();
          window.open(
            publicProfile.links.linkedin,
            "_blank",
            "noopener,noreferrer",
          );
        },
      },
      {
        id: "connect-bluesky",
        group: "Connect",
        label: "Bluesky (@corwinmarsh.com)",
        hint: "External",
        keywords: ["bluesky", "bsky", "social"],
        icon: <ArrowUpRight className="h-4 w-4" />,
        run: () => {
          onClose();
          window.open(
            publicProfile.links.bluesky,
            "_blank",
            "noopener,noreferrer",
          );
        },
      },
      {
        id: "action-copy",
        group: "Connect",
        label: copied ? "Copied page URL" : "Copy current page URL",
        hint: "Clipboard",
        keywords: ["copy", "link", "share", "url"],
        icon: copied ? (
          <Check className="h-4 w-4 text-emerald-500" />
        ) : (
          <Copy className="h-4 w-4" />
        ),
        run: () => {
          void navigator.clipboard?.writeText(window.location.href);
          setCopied(true);
          window.setTimeout(() => {
            setCopied(false);
            onClose();
          }, 700);
        },
      },
    ];
  }, [copied, location.pathname, navigate, onClose]);

  const filtered = useMemo(() => {
    const trimmed = query.trim().toLowerCase();
    if (!trimmed) return commands;

    return commands.filter((command) => {
      const haystack = [
        command.label,
        command.hint,
        command.group,
        ...command.keywords,
      ]
        .join(" ")
        .toLowerCase();
      return haystack.includes(trimmed);
    });
  }, [commands, query]);

  const clampedIndex = Math.min(
    selectedIndex,
    Math.max(0, filtered.length - 1),
  );

  const groups = Array.from(new Set(filtered.map((item) => item.group)));

  const handleInputKeyDown = (event: React.KeyboardEvent<HTMLInputElement>) => {
    if (event.key === "ArrowDown") {
      event.preventDefault();
      setSelectedIndex((prev) =>
        filtered.length === 0 ? 0 : (prev + 1) % filtered.length,
      );
    } else if (event.key === "ArrowUp") {
      event.preventDefault();
      setSelectedIndex((prev) =>
        filtered.length === 0
          ? 0
          : (prev - 1 + filtered.length) % filtered.length,
      );
    } else if (event.key === "Enter" && filtered[clampedIndex]) {
      event.preventDefault();
      filtered[clampedIndex].run();
    }
  };

  return (
    <div className="fixed inset-0 z-[70] flex items-start justify-center px-4 pt-[12vh] print:hidden">
      <button
        type="button"
        aria-label="Close command palette backdrop"
        onClick={onClose}
        className="fixed inset-0 bg-slate-950/60 backdrop-blur-sm"
      />
      <dialog
        open
        aria-modal="true"
        aria-label="Command palette"
        className="observatory-card relative z-10 m-0 w-full max-w-xl overflow-hidden rounded-2xl border border-slate-200/90 bg-white/95 p-0 text-slate-900 dark:border-slate-700/80 dark:bg-slate-950/95 dark:text-slate-100"
      >
        <div className="flex items-center gap-3 border-b border-slate-200/80 px-4 py-3.5 dark:border-slate-800">
          <Search
            aria-hidden="true"
            className="h-4 w-4 shrink-0 text-slate-400"
          />
          <input
            ref={inputRef}
            type="text"
            value={query}
            onChange={(event) => {
              setQuery(event.target.value);
              setSelectedIndex(0);
            }}
            onKeyDown={handleInputKeyDown}
            placeholder="Jump to a section, launch a tool simulator, or open a page..."
            aria-label="Search commands"
            className="w-full bg-transparent text-sm text-slate-900 placeholder:text-slate-400 focus:outline-none dark:text-slate-100 dark:placeholder:text-slate-500"
          />
          <button
            type="button"
            onClick={onClose}
            aria-label="Close command palette"
            className="rounded-md p-1 text-slate-400 transition-colors hover:bg-slate-100 hover:text-slate-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500 dark:hover:bg-slate-800 dark:hover:text-slate-200"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <div className="max-h-[60vh] overflow-y-auto p-2">
          {filtered.length === 0 ? (
            <div className="flex flex-col items-center gap-2 py-10 text-center text-sm text-slate-500 dark:text-slate-400">
              <Compass aria-hidden="true" className="h-5 w-5 opacity-60" />
              <p>No matching commands for “{query}”.</p>
            </div>
          ) : (
            groups.map((group) => (
              <div key={group} className="mb-2 last:mb-0">
                <p className="px-3 py-1.5 font-mono text-[11px] font-medium uppercase tracking-wider text-slate-400 dark:text-slate-500">
                  {group}
                </p>
                {filtered
                  .filter((item) => item.group === group)
                  .map((item) => {
                    const flatIndex = filtered.indexOf(item);
                    const isSelected = flatIndex === clampedIndex;
                    return (
                      <button
                        key={item.id}
                        type="button"
                        onMouseEnter={() => setSelectedIndex(flatIndex)}
                        onClick={item.run}
                        className={`flex w-full items-center justify-between gap-3 rounded-xl px-3 py-2.5 text-left text-sm transition-colors ${
                          isSelected
                            ? "bg-indigo-50 text-indigo-950 dark:bg-indigo-500/20 dark:text-white"
                            : "text-slate-700 hover:bg-slate-100/80 dark:text-slate-300 dark:hover:bg-slate-900"
                        }`}
                      >
                        <span className="flex items-center gap-3 font-medium">
                          <span aria-hidden="true" className="shrink-0">
                            {item.icon}
                          </span>
                          <span>{item.label}</span>
                        </span>
                        <span className="shrink-0 font-mono text-xs text-slate-400 dark:text-slate-500">
                          {item.hint}
                        </span>
                      </button>
                    );
                  })}
              </div>
            ))
          )}
        </div>

        <div className="flex items-center justify-between border-t border-slate-200/80 bg-slate-50/80 px-4 py-2 font-mono text-[11px] text-slate-500 dark:border-slate-800 dark:bg-slate-900/60 dark:text-slate-400">
          <span>↑↓ navigate · ↵ select</span>
          <span>esc to close</span>
        </div>
      </dialog>
    </div>
  );
}

export default function CommandPalette({
  open,
  onOpenChange,
}: CommandPaletteProps) {
  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === "k") {
        event.preventDefault();
        onOpenChange(!open);
      } else if (event.key === "Escape" && open) {
        event.preventDefault();
        onOpenChange(false);
      }
    };

    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [open, onOpenChange]);

  if (!open) {
    return null;
  }

  return <CommandPaletteDialog onClose={() => onOpenChange(false)} />;
}
