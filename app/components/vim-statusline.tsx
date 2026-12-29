import { useEffect, useMemo, useRef, useState } from "react";
import { useLocation, useNavigate } from "react-router";
import { publicProfile } from "~/content/profile";

export type WorkbenchToolId = "oil-code" | "arashi" | "tmux" | "pi";

export const WORKBENCH_SELECT_EVENT = "corwin:workbench-select";

export function dispatchWorkbenchSelect(tool: WorkbenchToolId) {
  window.dispatchEvent(
    new CustomEvent<WorkbenchToolId>(WORKBENCH_SELECT_EVENT, { detail: tool }),
  );
}

const sectionIds = ["about", "projects", "experience", "writing", "contact"];

interface VimCommand {
  cmd: string;
  description: string;
  keywords: string[];
  run: () => void;
}

function isEditableElement(target: EventTarget | null) {
  if (!(target instanceof HTMLElement)) return false;
  const tag = target.tagName;
  return (
    tag === "INPUT" ||
    tag === "TEXTAREA" ||
    tag === "SELECT" ||
    target.isContentEditable
  );
}

function CommandLineInput({ onClose }: { onClose: () => void }) {
  const [rawInput, setRawInput] = useState("");
  const [selectedIndex, setSelectedIndex] = useState(0);
  const inputRef = useRef<HTMLInputElement | null>(null);
  const navigate = useNavigate();
  const location = useLocation();

  useEffect(() => {
    const id = window.requestAnimationFrame(() => {
      inputRef.current?.focus();
    });
    return () => window.cancelAnimationFrame(id);
  }, []);

  const commands: VimCommand[] = useMemo(() => {
    const jumpTo = (hash: string) => {
      onClose();
      if (location.pathname !== "/") {
        navigate(`/${hash}`);
        return;
      }
      if (hash === "#top") {
        window.scrollTo({ top: 0, behavior: "smooth" });
        return;
      }
      document.querySelector(hash)?.scrollIntoView({ behavior: "smooth" });
    };

    const launchSpecimen = (tool: WorkbenchToolId) => {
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
        cmd: "oil",
        description: "Open oil.code interactive buffer specimen",
        keywords: ["oil.code", "vscode", "files", "vim"],
        run: () => launchSpecimen("oil-code"),
      },
      {
        cmd: "arashi",
        description: "Open Arashi multi-repo worktree diagram",
        keywords: ["git", "worktree", "cli"],
        run: () => launchSpecimen("arashi"),
      },
      {
        cmd: "tmux",
        description: "Open coding-agents-tmux session matrix",
        keywords: ["agents", "codex", "opencode", "sessions"],
        run: () => launchSpecimen("tmux"),
      },
      {
        cmd: "pi",
        description: "Open pi-extensions switchboard",
        keywords: ["extensions", "workflow"],
        run: () => launchSpecimen("pi"),
      },
      {
        cmd: "about",
        description: "Jump to profile & craft",
        keywords: ["bio", "seattle", "slalom"],
        run: () => jumpTo("#about"),
      },
      {
        cmd: "projects",
        description: "Jump to featured projects",
        keywords: ["work", "oss", "tools"],
        run: () => jumpTo("#projects"),
      },
      {
        cmd: "experience",
        description: "Jump to career history",
        keywords: ["career", "slalom", "dominos"],
        run: () => jumpTo("#experience"),
      },
      {
        cmd: "writing",
        description: "Jump to latest writing",
        keywords: ["articles", "notes"],
        run: () => jumpTo("#writing"),
      },
      {
        cmd: "contact",
        description: "Jump to contact links",
        keywords: ["social", "connect"],
        run: () => jumpTo("#contact"),
      },
      {
        cmd: "blog",
        description: "Open full blog archive",
        keywords: ["posts", "mdx"],
        run: () => {
          onClose();
          navigate("/blog");
        },
      },
      {
        cmd: "resume",
        description: "Open printable web resume",
        keywords: ["cv", "pdf"],
        run: () => {
          onClose();
          navigate("/resume");
        },
      },
      {
        cmd: "github",
        description: "Open github.com/corwinm",
        keywords: ["code", "repos"],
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
        cmd: "top",
        description: "Scroll to top of page",
        keywords: ["gg", "home", "start"],
        run: () => jumpTo("#top"),
      },
    ];
  }, [location.pathname, navigate, onClose]);

  const filtered = useMemo(() => {
    const q = rawInput.trim().replace(/^[:/]/, "").toLowerCase();
    if (!q) return commands;
    return commands.filter((item) =>
      [item.cmd, item.description, ...item.keywords]
        .join(" ")
        .toLowerCase()
        .includes(q),
    );
  }, [commands, rawInput]);

  const clamped = Math.min(selectedIndex, Math.max(0, filtered.length - 1));

  const onKeyDown = (event: React.KeyboardEvent<HTMLInputElement>) => {
    if (event.key === "Escape") {
      event.preventDefault();
      onClose();
    } else if (
      event.key === "ArrowDown" ||
      (event.ctrlKey && event.key === "n")
    ) {
      event.preventDefault();
      setSelectedIndex((prev) =>
        filtered.length === 0 ? 0 : (prev + 1) % filtered.length,
      );
    } else if (
      event.key === "ArrowUp" ||
      (event.ctrlKey && event.key === "p")
    ) {
      event.preventDefault();
      setSelectedIndex((prev) =>
        filtered.length === 0
          ? 0
          : (prev - 1 + filtered.length) % filtered.length,
      );
    } else if (event.key === "Enter" && filtered[clamped]) {
      event.preventDefault();
      filtered[clamped].run();
    }
  };

  return (
    <section
      aria-label="Command bar"
      className="fixed inset-x-0 bottom-8 z-50 mx-auto max-w-2xl px-4 print:hidden"
    >
      <div className="overflow-hidden rounded-t-lg border border-b-0 border-[#161614]/15 bg-[#f7f5f0]/98 shadow-lg backdrop-blur-md dark:border-[#f2efe9]/15 dark:bg-[#161614]/98">
        <div className="max-h-56 overflow-y-auto divide-y divide-[#161614]/8 dark:divide-[#f2efe9]/8">
          {filtered.length === 0 ? (
            <p className="px-3.5 py-3 font-mono text-xs text-[#5c5b55] dark:text-[#9a978e]">
              E492: Not an editor command: {rawInput}
            </p>
          ) : (
            filtered.slice(0, 7).map((item, idx) => (
              <button
                key={item.cmd}
                type="button"
                onMouseEnter={() => setSelectedIndex(idx)}
                onClick={item.run}
                className={`flex w-full items-center justify-between gap-4 px-3.5 py-2 text-left font-mono text-xs transition-colors ${
                  idx === clamped
                    ? "bg-[#2b5c73]/12 text-[#161614] dark:bg-[#7ab8c9]/15 dark:text-[#f2efe9]"
                    : "text-[#5c5b55] hover:bg-[#161614]/[0.03] dark:text-[#9a978e] dark:hover:bg-[#f2efe9]/[0.04]"
                }`}
              >
                <span className="font-medium text-[#2b5c73] dark:text-[#7ab8c9]">
                  :{item.cmd}
                </span>
                <span className="truncate">{item.description}</span>
              </button>
            ))
          )}
        </div>
        <div className="flex items-center gap-2 border-t border-[#161614]/12 bg-[#f0ede6] px-3.5 py-2 font-mono text-xs dark:border-[#f2efe9]/12 dark:bg-[#1c1c1a]">
          <span className="font-medium text-[#2b5c73] dark:text-[#7ab8c9]">
            :
          </span>
          <input
            ref={inputRef}
            type="text"
            value={rawInput}
            onChange={(event) => {
              setRawInput(event.target.value);
              setSelectedIndex(0);
            }}
            onKeyDown={onKeyDown}
            placeholder="type a command (oil, arashi, tmux, pi, resume, blog)..."
            aria-label="Command input"
            className="w-full bg-transparent text-[#161614] placeholder:text-[#5c5b55]/70 focus:outline-none dark:text-[#f2efe9] dark:placeholder:text-[#9a978e]/60"
          />
          <button
            type="button"
            onClick={onClose}
            className="text-[11px] text-[#5c5b55] hover:text-[#161614] dark:text-[#9a978e] dark:hover:text-[#f2efe9]"
          >
            esc
          </button>
        </div>
      </div>
    </section>
  );
}

export default function VimStatusline() {
  const location = useLocation();
  const [commandOpen, setCommandOpen] = useState(false);
  const [activeSection, setActiveSection] = useState("top");
  const [scrollPercent, setScrollPercent] = useState(0);

  const isHome = location.pathname === "/";

  useEffect(() => {
    const updateScroll = () => {
      const maxScroll =
        document.documentElement.scrollHeight - window.innerHeight;
      if (maxScroll <= 0) {
        setScrollPercent(0);
      } else {
        setScrollPercent(
          Math.round(
            Math.min(100, Math.max(0, (window.scrollY / maxScroll) * 100)),
          ),
        );
      }

      if (!isHome) return;

      let current = "top";
      for (const id of sectionIds) {
        const el = document.getElementById(id);
        if (el && el.getBoundingClientRect().top <= 180) {
          current = id;
        }
      }
      setActiveSection(current);
    };

    updateScroll();
    window.addEventListener("scroll", updateScroll, { passive: true });
    window.addEventListener("resize", updateScroll);
    return () => {
      window.removeEventListener("scroll", updateScroll);
      window.removeEventListener("resize", updateScroll);
    };
  }, [isHome]);

  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === "k") {
        event.preventDefault();
        setCommandOpen((prev) => !prev);
        return;
      }

      if (commandOpen || isEditableElement(event.target)) {
        return;
      }

      if (event.metaKey || event.ctrlKey || event.altKey) {
        return;
      }

      if (event.key === ":" || event.key === "/") {
        event.preventDefault();
        setCommandOpen(true);
      } else if (isHome && (event.key === "j" || event.key === "k")) {
        const order = ["top", ...sectionIds];
        const currentIndex = order.indexOf(activeSection);
        const nextIndex =
          event.key === "j"
            ? Math.min(order.length - 1, currentIndex + 1)
            : Math.max(0, currentIndex - 1);
        const targetId = order[nextIndex];
        if (!targetId) return;
        event.preventDefault();
        if (targetId === "top") {
          window.scrollTo({ top: 0, behavior: "smooth" });
        } else {
          document
            .getElementById(targetId)
            ?.scrollIntoView({ behavior: "smooth" });
        }
      }
    };

    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [activeSection, commandOpen, isHome]);

  const scrollLabel =
    scrollPercent <= 1
      ? "TOP"
      : scrollPercent >= 99
        ? "BOT"
        : `${scrollPercent}%`;

  const bufferPath = isHome
    ? `~/corwinmarsh.com#${activeSection}`
    : `~/corwinmarsh.com${location.pathname}`;

  return (
    <>
      {commandOpen ? (
        <CommandLineInput onClose={() => setCommandOpen(false)} />
      ) : null}
      <div className="fixed inset-x-0 bottom-0 z-40 border-t border-[#161614]/12 bg-[#f7f5f0]/95 font-mono text-[11px] text-[#5c5b55] backdrop-blur-md print:hidden dark:border-[#f2efe9]/12 dark:bg-[#111110]/95 dark:text-[#9a978e]">
        <div className="mx-auto flex h-8 max-w-6xl items-center justify-between gap-4 px-4 sm:px-6">
          <div className="flex min-w-0 items-center gap-3">
            <span
              className={`px-1.5 py-0.5 text-[10px] font-medium tracking-wider ${
                commandOpen
                  ? "bg-[#2b5c73] text-[#f7f5f0] dark:bg-[#7ab8c9] dark:text-[#111110]"
                  : "bg-[#161614]/8 text-[#161614] dark:bg-[#f2efe9]/10 dark:text-[#f2efe9]"
              }`}
            >
              {commandOpen ? "COMMAND" : "NORMAL"}
            </span>
            <span className="truncate">{bufferPath}</span>
          </div>

          <div className="flex shrink-0 items-center gap-4">
            <span className="hidden text-[#5c5b55]/75 md:inline dark:text-[#9a978e]/70">
              {isHome ? "j/k sections · : cmd" : ": cmd"}
            </span>
            <button
              type="button"
              onClick={() => setCommandOpen((prev) => !prev)}
              aria-label="Open command bar"
              className="rounded px-1.5 py-0.5 text-[#2b5c73] transition-colors hover:bg-[#2b5c73]/10 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2b5c73] dark:text-[#7ab8c9] dark:hover:bg-[#7ab8c9]/15"
            >
              :cmd
            </button>
            <span className="w-8 text-right tabular-nums">{scrollLabel}</span>
          </div>
        </div>
      </div>
    </>
  );
}
