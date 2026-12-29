import { useEffect, useMemo, useState } from "react";
import { WORKBENCH_SELECT_EVENT, type WorkbenchToolId } from "./vim-statusline";

/* -------------------------------------------------------------------------- */
/*  1. oil.code — Editable Filesystem Buffer Specimen                         */
/* -------------------------------------------------------------------------- */

interface OilEntry {
  id: string;
  initialPath: string;
  currentPath: string;
  isDir?: boolean;
  deleted?: boolean;
}

const initialOilEntries: OilEntry[] = [
  { id: "dir-app", initialPath: "app/", currentPath: "app/", isDir: true },
  {
    id: "hero",
    initialPath: "components/hero.tsx",
    currentPath: "components/hero.tsx",
  },
  {
    id: "draft",
    initialPath: "content/draft-notes.md",
    currentPath: "content/draft-notes.md",
  },
  {
    id: "worktree",
    initialPath: "lib/worktree.ts",
    currentPath: "lib/worktree.ts",
  },
  {
    id: "legacy",
    initialPath: "scripts/old-helper.js",
    currentPath: "scripts/old-helper.js",
  },
];

function OilCodeSpecimen() {
  const [entries, setEntries] = useState<OilEntry[]>(initialOilEntries);
  const [statusMessage, setStatusMessage] = useState(
    "Edit any line like a text buffer, then write with :w.",
  );
  const [nextFileCount, setNextFileCount] = useState(1);

  const operations = useMemo(() => {
    const ops: { kind: "RENAME" | "CREATE" | "DELETE"; detail: string }[] = [];
    for (const entry of entries) {
      if (entry.deleted && entry.initialPath) {
        ops.push({ kind: "DELETE", detail: entry.initialPath });
      } else if (
        !entry.deleted &&
        !entry.initialPath &&
        entry.currentPath.trim()
      ) {
        ops.push({ kind: "CREATE", detail: entry.currentPath.trim() });
      } else if (
        !entry.deleted &&
        entry.initialPath &&
        entry.currentPath.trim() !== entry.initialPath
      ) {
        ops.push({
          kind: "RENAME",
          detail: `${entry.initialPath} → ${entry.currentPath.trim()}`,
        });
      }
    }
    return ops;
  }, [entries]);

  const handleEdit = (id: string, value: string) => {
    setEntries((prev) =>
      prev.map((item) =>
        item.id === id ? { ...item, currentPath: value } : item,
      ),
    );
  };

  const handleDelete = (id: string) => {
    setEntries((prev) =>
      prev
        .map((item) => {
          if (item.id !== id) return item;
          if (!item.initialPath) return null;
          return { ...item, deleted: !item.deleted };
        })
        .filter((item): item is OilEntry => item !== null),
    );
  };

  const handleAddFile = () => {
    const filename = `specs/feature-${nextFileCount}.md`;
    setNextFileCount((count) => count + 1);
    setEntries((prev) => [
      ...prev,
      {
        id: `new-${Date.now()}-${Math.random()}`,
        initialPath: "",
        currentPath: filename,
      },
    ]);
  };

  const handleQuickRename = () => {
    setEntries((prev) =>
      prev.map((item) =>
        item.id === "draft"
          ? {
              ...item,
              currentPath: "content/architecture-spec.md",
              deleted: false,
            }
          : item,
      ),
    );
  };

  const handleApply = () => {
    if (operations.length === 0) {
      setStatusMessage("No pending buffer changes to write.");
      return;
    }

    const appliedCount = operations.length;
    setEntries((prev) =>
      prev
        .filter((item) => !item.deleted && item.currentPath.trim() !== "")
        .map((item) => ({
          ...item,
          initialPath: item.currentPath.trim(),
          currentPath: item.currentPath.trim(),
        })),
    );
    setStatusMessage(
      `:w applied ${appliedCount} filesystem ${appliedCount === 1 ? "operation" : "operations"} cleanly.`,
    );
  };

  const handleReset = () => {
    setEntries(initialOilEntries);
    setNextFileCount(1);
    setStatusMessage("Buffer reset to initial directory listing.");
  };

  return (
    <div className="space-y-5 font-mono text-xs">
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#161614]/10 pb-3 dark:border-[#f2efe9]/10">
        <span className="text-[#2b5c73] dark:text-[#7ab8c9]">
          oil:///workspace/corwinmarsh.com/
        </span>
        <div className="flex flex-wrap gap-2">
          <button
            type="button"
            onClick={handleQuickRename}
            className="border border-[#161614]/15 px-2 py-0.5 text-[11px] text-[#161614] transition-colors hover:border-[#161614] dark:border-[#f2efe9]/15 dark:text-[#f2efe9] dark:hover:border-[#f2efe9]"
          >
            Rename draft
          </button>
          <button
            type="button"
            onClick={handleAddFile}
            className="border border-[#161614]/15 px-2 py-0.5 text-[11px] text-[#161614] transition-colors hover:border-[#161614] dark:border-[#f2efe9]/15 dark:text-[#f2efe9] dark:hover:border-[#f2efe9]"
          >
            + New file
          </button>
          <button
            type="button"
            onClick={handleReset}
            className="px-1.5 py-0.5 text-[11px] text-[#5c5b55] transition-colors hover:text-[#161614] dark:text-[#9a978e] dark:hover:text-[#f2efe9]"
          >
            Reset
          </button>
        </div>
      </div>

      <div className="divide-y divide-[#161614]/8 border-y border-[#161614]/10 dark:divide-[#f2efe9]/8 dark:border-[#f2efe9]/10">
        {entries.map((entry, idx) => {
          const isModified =
            !entry.deleted &&
            entry.initialPath !== "" &&
            entry.currentPath.trim() !== entry.initialPath;
          const isCreated = !entry.deleted && entry.initialPath === "";

          return (
            <div
              key={entry.id}
              className={`flex items-center gap-3 px-2 py-2 transition-colors ${
                entry.deleted
                  ? "bg-rose-900/[0.06] text-rose-700/70 line-through dark:bg-rose-400/10 dark:text-rose-300/70"
                  : isCreated
                    ? "bg-emerald-900/[0.06] dark:bg-emerald-400/10"
                    : isModified
                      ? "bg-amber-900/[0.06] dark:bg-amber-400/10"
                      : ""
              }`}
            >
              <span className="w-5 shrink-0 select-none text-right tabular-nums text-[#5c5b55]/60 dark:text-[#9a978e]/50">
                {String(idx + 1).padStart(2, "0")}
              </span>
              <span className="w-6 shrink-0 text-[10px] text-[#5c5b55] dark:text-[#9a978e]">
                {entry.isDir ? "dir" : "file"}
              </span>
              <input
                type="text"
                value={entry.currentPath}
                disabled={entry.deleted}
                aria-label={`Buffer line ${idx + 1}`}
                onChange={(event) => handleEdit(entry.id, event.target.value)}
                className="w-full min-w-0 bg-transparent text-[#161614] focus:outline-none disabled:cursor-not-allowed dark:text-[#f2efe9]"
              />
              <button
                type="button"
                onClick={() => handleDelete(entry.id)}
                aria-label={
                  entry.deleted
                    ? `Restore ${entry.initialPath}`
                    : `Mark ${entry.currentPath} for deletion`
                }
                className="shrink-0 px-1.5 text-[11px] text-[#5c5b55] hover:text-rose-700 dark:text-[#9a978e] dark:hover:text-rose-300"
              >
                {entry.deleted ? "undo" : "dd"}
              </button>
            </div>
          );
        })}
      </div>

      <div className="space-y-3">
        <div className="flex items-center justify-between text-[11px] text-[#5c5b55] dark:text-[#9a978e]">
          <span className="uppercase tracking-wider">
            Pending Filesystem Plan
          </span>
          <span className="tabular-nums">
            {operations.length} {operations.length === 1 ? "op" : "ops"}
          </span>
        </div>

        {operations.length === 0 ? (
          <p className="text-[#5c5b55] dark:text-[#9a978e]">{statusMessage}</p>
        ) : (
          <div className="space-y-1.5">
            {operations.map((op) => (
              <div
                key={`${op.kind}-${op.detail}`}
                className="flex items-baseline gap-2.5 border-l-2 border-[#2b5c73] pl-3 dark:border-[#7ab8c9]"
              >
                <span className="shrink-0 text-[10px] font-medium uppercase text-[#2b5c73] dark:text-[#7ab8c9]">
                  {op.kind}
                </span>
                <span className="break-all text-[#161614] dark:text-[#f2efe9]">
                  {op.detail}
                </span>
              </div>
            ))}
          </div>
        )}

        <div className="flex items-center justify-between gap-3 pt-1">
          <span className="text-[11px] text-[#5c5b55] dark:text-[#9a978e]">
            {operations.length > 0 ? "[modified]" : "[clean]"}
          </span>
          <button
            type="button"
            onClick={handleApply}
            className="bg-[#161614] px-3.5 py-2 text-xs font-medium text-[#f7f5f0] transition-colors hover:bg-[#2b5c73] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2b5c73] dark:bg-[#f2efe9] dark:text-[#111110] dark:hover:bg-[#7ab8c9]"
          >
            :w — Apply{" "}
            {operations.length > 0
              ? `${operations.length} ${operations.length === 1 ? "change" : "changes"}`
              : "buffer"}
          </button>
        </div>
      </div>
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/*  2. Arashi — Multi-Repo Git Worktree Schematic                             */
/* -------------------------------------------------------------------------- */

interface ArashiWorkspace {
  id: string;
  branch: string;
  agent: string;
  synced: boolean;
  repos: { name: string; status: string; path: string }[];
}

const initialArashiWorkspaces: ArashiWorkspace[] = [
  {
    id: "main",
    branch: "main",
    agent: "baseline",
    synced: true,
    repos: [
      { name: "web-frontend", status: "clean", path: "main/web-frontend" },
      { name: "edge-api", status: "clean", path: "main/edge-api" },
      { name: "design-system", status: "clean", path: "main/design-system" },
    ],
  },
  {
    id: "agent-sync",
    branch: "feat/agent-sync",
    agent: "pi-session #1",
    synced: true,
    repos: [
      {
        name: "web-frontend",
        status: "2 files modified",
        path: ".worktrees/feat-agent-sync/web-frontend",
      },
      {
        name: "edge-api",
        status: "1 migration ready",
        path: ".worktrees/feat-agent-sync/edge-api",
      },
      {
        name: "design-system",
        status: "aligned",
        path: ".worktrees/feat-agent-sync/design-system",
      },
    ],
  },
  {
    id: "oauth-v2",
    branch: "feat/oauth-v2",
    agent: "codex-session #2",
    synced: false,
    repos: [
      {
        name: "web-frontend",
        status: "behind origin/main",
        path: ".worktrees/feat-oauth-v2/web-frontend",
      },
      {
        name: "edge-api",
        status: "token spec updated",
        path: ".worktrees/feat-oauth-v2/edge-api",
      },
      {
        name: "design-system",
        status: "aligned",
        path: ".worktrees/feat-oauth-v2/design-system",
      },
    ],
  },
];

function ArashiSpecimen() {
  const [workspaces, setWorkspaces] = useState<ArashiWorkspace[]>(
    initialArashiWorkspaces,
  );
  const [activeId, setActiveId] = useState("agent-sync");
  const [cliLog, setCliLog] = useState(
    "$ arashi switch feat/agent-sync → 3 child repos aligned",
  );

  const active = workspaces.find((ws) => ws.id === activeId) ?? workspaces[0];

  const handleSelect = (ws: ArashiWorkspace) => {
    setActiveId(ws.id);
    setCliLog(
      `$ arashi switch ${ws.branch} → mounted ${ws.repos.length} coordinated worktrees`,
    );
  };

  const handleAddWorkspace = () => {
    const exists = workspaces.some((ws) => ws.id === "observatory");
    if (exists) {
      setActiveId("observatory");
      setCliLog("$ arashi switch feat/observatory → already provisioned");
      return;
    }

    const next: ArashiWorkspace = {
      id: "observatory",
      branch: "feat/observatory",
      agent: "new agent slot",
      synced: true,
      repos: [
        {
          name: "web-frontend",
          status: "worktree created",
          path: ".worktrees/feat-observatory/web-frontend",
        },
        {
          name: "edge-api",
          status: "worktree created",
          path: ".worktrees/feat-observatory/edge-api",
        },
        {
          name: "design-system",
          status: "worktree created",
          path: ".worktrees/feat-observatory/design-system",
        },
      ],
    };

    setWorkspaces((prev) => [...prev, next]);
    setActiveId(next.id);
    setCliLog(
      "$ arashi add feat/observatory → created 3 synced repo worktrees",
    );
  };

  const handleSync = () => {
    setWorkspaces((prev) =>
      prev.map((ws) =>
        ws.id === active.id
          ? {
              ...ws,
              synced: true,
              repos: ws.repos.map((repo) => ({
                ...repo,
                status:
                  repo.status === "behind origin/main"
                    ? "rebased & synced"
                    : repo.status,
              })),
            }
          : ws,
      ),
    );
    setCliLog(
      `$ arashi sync ${active.branch} → all child worktrees aligned with meta-repo`,
    );
  };

  return (
    <div className="space-y-5 font-mono text-xs">
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#161614]/10 pb-3 dark:border-[#f2efe9]/10">
        <div className="flex flex-wrap gap-1.5">
          {workspaces.map((ws) => (
            <button
              key={ws.id}
              type="button"
              onClick={() => handleSelect(ws)}
              className={`border px-2.5 py-1 text-[11px] transition-colors ${
                ws.id === active.id
                  ? "border-[#161614] bg-[#161614] text-[#f7f5f0] dark:border-[#f2efe9] dark:bg-[#f2efe9] dark:text-[#111110]"
                  : "border-[#161614]/15 text-[#5c5b55] hover:border-[#161614] hover:text-[#161614] dark:border-[#f2efe9]/15 dark:text-[#9a978e] dark:hover:border-[#f2efe9] dark:hover:text-[#f2efe9]"
              }`}
            >
              {ws.branch}
            </button>
          ))}
        </div>
        <div className="flex flex-wrap gap-2">
          <button
            type="button"
            onClick={handleAddWorkspace}
            className="border border-[#2b5c73]/40 px-2.5 py-1 text-[11px] text-[#2b5c73] transition-colors hover:bg-[#2b5c73] hover:text-[#f7f5f0] dark:border-[#7ab8c9]/40 dark:text-[#7ab8c9] dark:hover:bg-[#7ab8c9] dark:hover:text-[#111110]"
          >
            arashi add feat/observatory
          </button>
          <button
            type="button"
            onClick={handleSync}
            className="border border-[#161614]/15 px-2.5 py-1 text-[11px] text-[#161614] transition-colors hover:border-[#161614] dark:border-[#f2efe9]/15 dark:text-[#f2efe9] dark:hover:border-[#f2efe9]"
          >
            arashi sync
          </button>
        </div>
      </div>

      <div className="border-l-2 border-[#2b5c73] pl-4 dark:border-[#7ab8c9]">
        <div className="flex flex-wrap items-baseline justify-between gap-2">
          <div>
            <p className="text-[10px] uppercase tracking-wider text-[#5c5b55] dark:text-[#9a978e]">
              Meta-Repo Root · {active.agent}
            </p>
            <p className="mt-0.5 text-sm font-medium text-[#161614] dark:text-[#f2efe9]">
              workspace-context ({active.branch})
            </p>
          </div>
          <span className="text-[11px] text-[#2b5c73] dark:text-[#7ab8c9]">
            {active.synced ? "ALIGNED" : "NEEDS SYNC"}
          </span>
        </div>

        <div className="mt-4 divide-y divide-[#161614]/8 border-t border-[#161614]/10 dark:divide-[#f2efe9]/8 dark:border-[#f2efe9]/10">
          {active.repos.map((repo) => (
            <div
              key={repo.name}
              className="flex flex-wrap items-baseline justify-between gap-2 py-2.5"
            >
              <div>
                <p className="text-[#161614] dark:text-[#f2efe9]">
                  ├─ {repo.name}
                </p>
                <p className="pl-5 text-[11px] text-[#5c5b55] dark:text-[#9a978e]">
                  {repo.path}
                </p>
              </div>
              <span className="text-[11px] text-[#5c5b55] dark:text-[#9a978e]">
                {repo.status}
              </span>
            </div>
          ))}
        </div>
      </div>

      <p className="border-t border-[#161614]/10 pt-3 text-[11px] text-[#2b5c73] dark:border-[#f2efe9]/10 dark:text-[#7ab8c9]">
        {cliLog}
      </p>
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/*  3. coding-agents-tmux — Session Matrix Specimen                           */
/* -------------------------------------------------------------------------- */

type AgentState = "BUSY" | "WAITING" | "IDLE";

interface TmuxSession {
  id: string;
  agent: string;
  task: string;
  state: AgentState;
  branch: string;
  logs: string[];
  waitingPrompt?: string;
}

const initialSessions: TmuxSession[] = [
  {
    id: "pi-0",
    agent: "pi",
    task: "design-system-tokens",
    state: "BUSY",
    branch: "feat/tokens-v3",
    logs: [
      "[pi] reading specs/token-architecture.md",
      "[pi] updated 4 semantic surface variables",
      "[pi] running pnpm vitest run — 42/42 passing...",
    ],
  },
  {
    id: "codex-1",
    agent: "codex",
    task: "oauth-client-guardrails",
    state: "WAITING",
    branch: "feat/oauth-pkce",
    waitingPrompt:
      "Ready to write 2 files (pkce.ts, pkce.test.ts). Approve human-in-the-loop diff?",
    logs: [
      "[codex] drafted PKCE verifier helper + unit tests",
      "[codex] diff size: +68 / -12 lines (reviewable)",
      "[codex] WAITING for human confirmation before commit",
    ],
  },
  {
    id: "opencode-2",
    agent: "opencode",
    task: "release-changelog",
    state: "IDLE",
    branch: "chore/release-notes",
    logs: [
      "[opencode] summarized 6 merged PRs since v1.4.0",
      "[opencode] verified markdown links & formatting",
      "[opencode] IDLE — ready for next prompt",
    ],
  },
];

function TmuxSpecimen() {
  const [sessions, setSessions] = useState<TmuxSession[]>(initialSessions);
  const [activeIndex, setActiveIndex] = useState(1);

  const activeSession = sessions[activeIndex] ?? sessions[0];

  const handleApprove = () => {
    setSessions((prev) =>
      prev.map((session) =>
        session.id === activeSession.id
          ? {
              ...session,
              state: "IDLE",
              waitingPrompt: undefined,
              logs: [
                ...session.logs,
                "[human] approved diff [y]",
                "[codex] applied changes & verified 14/14 tests ✓",
                "[codex] IDLE — ready for PR review",
              ],
            }
          : session,
      ),
    );
  };

  const handleReset = () => {
    setSessions(initialSessions);
    setActiveIndex(1);
  };

  return (
    <div className="space-y-4 font-mono text-xs">
      <div className="divide-y divide-[#161614]/8 border-y border-[#161614]/10 dark:divide-[#f2efe9]/8 dark:border-[#f2efe9]/10">
        {sessions.map((session, idx) => {
          const selected = idx === activeIndex;
          return (
            <button
              key={session.id}
              type="button"
              onClick={() => setActiveIndex(idx)}
              className={`flex w-full items-center justify-between gap-3 px-2.5 py-2.5 text-left transition-colors ${
                selected
                  ? "bg-[#2b5c73]/10 text-[#161614] dark:bg-[#7ab8c9]/12 dark:text-[#f2efe9]"
                  : "text-[#5c5b55] hover:text-[#161614] dark:text-[#9a978e] dark:hover:text-[#f2efe9]"
              }`}
            >
              <span>
                {idx}:{session.agent} · {session.task}
              </span>
              <span
                className={`text-[10px] font-medium ${
                  session.state === "WAITING"
                    ? "text-amber-700 dark:text-amber-300"
                    : session.state === "BUSY"
                      ? "text-[#2b5c73] dark:text-[#7ab8c9]"
                      : "text-emerald-700 dark:text-emerald-300"
                }`}
              >
                {session.state}
              </span>
            </button>
          );
        })}
      </div>

      <div className="space-y-1.5 border-l-2 border-[#161614]/20 pl-3.5 text-[#161614] dark:border-[#f2efe9]/20 dark:text-[#f2efe9]">
        {activeSession.logs.map((line) => (
          <p key={line} className="leading-relaxed">
            {line}
          </p>
        ))}
      </div>

      {activeSession.waitingPrompt ? (
        <div className="flex flex-wrap items-center justify-between gap-3 border border-amber-700/30 bg-amber-900/[0.06] p-3 dark:border-amber-300/30 dark:bg-amber-400/10">
          <p className="text-[#161614] dark:text-[#f2efe9]">
            {activeSession.waitingPrompt}
          </p>
          <button
            type="button"
            onClick={handleApprove}
            className="bg-[#161614] px-3 py-1.5 text-xs font-medium text-[#f7f5f0] transition-colors hover:bg-[#2b5c73] dark:bg-[#f2efe9] dark:text-[#111110] dark:hover:bg-[#7ab8c9]"
          >
            Approve diff [y]
          </button>
        </div>
      ) : (
        <div className="flex justify-end">
          <button
            type="button"
            onClick={handleReset}
            className="text-[11px] text-[#5c5b55] underline underline-offset-4 hover:text-[#161614] dark:text-[#9a978e] dark:hover:text-[#f2efe9]"
          >
            Reset session demo
          </button>
        </div>
      )}
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/*  4. pi-extensions — Tactile Switchboard Specimen                           */
/* -------------------------------------------------------------------------- */

const piExtensionsList = [
  {
    id: "ask-user",
    name: "ask-user",
    desc: "Structured clarifying questions before the agent guesses.",
  },
  {
    id: "copy-code",
    name: "copy-code",
    desc: "One-keystroke clipboard copy for generated code blocks.",
  },
  {
    id: "interactive-review",
    name: "interactive-review",
    desc: "Review diffs hunk-by-hunk inside the terminal loop.",
  },
  {
    id: "vim-quit",
    name: "vim-quit",
    desc: "Exit cleanly with :q or :wq like muscle memory expects.",
  },
] as const;

type PiExtensionId = (typeof piExtensionsList)[number]["id"];

function PiExtensionsSpecimen() {
  const [enabled, setEnabled] = useState<Record<PiExtensionId, boolean>>({
    "ask-user": true,
    "copy-code": true,
    "interactive-review": true,
    "vim-quit": true,
  });

  const toggle = (id: PiExtensionId) => {
    setEnabled((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  const activeCount = Object.values(enabled).filter(Boolean).length;

  return (
    <div className="space-y-5 font-mono text-xs">
      <div className="divide-y divide-[#161614]/8 border-y border-[#161614]/10 dark:divide-[#f2efe9]/8 dark:border-[#f2efe9]/10">
        {piExtensionsList.map((ext) => {
          const isOn = enabled[ext.id];
          return (
            <button
              key={ext.id}
              type="button"
              role="switch"
              aria-checked={isOn}
              onClick={() => toggle(ext.id)}
              className="flex w-full items-start justify-between gap-4 py-2.5 text-left transition-colors hover:bg-[#161614]/[0.02] dark:hover:bg-[#f2efe9]/[0.03]"
            >
              <div>
                <p className="font-medium text-[#161614] dark:text-[#f2efe9]">
                  {ext.name}
                </p>
                <p className="mt-0.5 text-[11px] text-[#5c5b55] dark:text-[#9a978e]">
                  {ext.desc}
                </p>
              </div>
              <span
                className={`mt-0.5 shrink-0 border px-2 py-0.5 text-[10px] ${
                  isOn
                    ? "border-[#161614] bg-[#161614] text-[#f7f5f0] dark:border-[#f2efe9] dark:bg-[#f2efe9] dark:text-[#111110]"
                    : "border-[#161614]/20 text-[#5c5b55] dark:border-[#f2efe9]/20 dark:text-[#9a978e]"
                }`}
              >
                {isOn ? "ON" : "OFF"}
              </span>
            </button>
          );
        })}
      </div>

      <div className="space-y-2 border-l-2 border-[#2b5c73] pl-3.5 text-[11px] dark:border-[#7ab8c9]">
        <p className="text-[#5c5b55] dark:text-[#9a978e]">
          pi session ({activeCount}/4 extensions active)
        </p>
        {enabled["ask-user"] ? (
          <p className="text-[#161614] dark:text-[#f2efe9]">
            ? Preserve existing cache headers on the updated route? [Y/n]
          </p>
        ) : null}
        {enabled["copy-code"] ? (
          <p className="text-[#2b5c73] dark:text-[#7ab8c9]">
            [y] copy code block available on assistant snippets
          </p>
        ) : null}
        {enabled["interactive-review"] ? (
          <p className="text-[#161614] dark:text-[#f2efe9]">
            review hunk +1/-0 → [a] accept · [e] edit · [r] reject
          </p>
        ) : null}
        <p className="text-[#5c5b55] dark:text-[#9a978e]">
          {enabled["vim-quit"]
            ? "exit: :q / :wq enabled"
            : "exit: Ctrl+C standard"}
        </p>
      </div>
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/*  Specimen Shell                                                            */
/* -------------------------------------------------------------------------- */

const specimenTabs: { id: WorkbenchToolId; label: string }[] = [
  { id: "oil-code", label: "oil.code" },
  { id: "arashi", label: "Arashi" },
  { id: "tmux", label: "coding-agents-tmux" },
  { id: "pi", label: "pi-extensions" },
];

interface DeveloperWorkbenchProps {
  activeTool?: WorkbenchToolId;
  onSelectTool?: (tool: WorkbenchToolId) => void;
}

export default function DeveloperWorkbench({
  activeTool: controlledTool,
  onSelectTool,
}: DeveloperWorkbenchProps) {
  const [internalTool, setInternalTool] = useState<WorkbenchToolId>("oil-code");
  const activeTool = controlledTool ?? internalTool;

  const selectTool = (tool: WorkbenchToolId) => {
    setInternalTool(tool);
    onSelectTool?.(tool);
  };

  useEffect(() => {
    const handler = (event: Event) => {
      const custom = event as CustomEvent<WorkbenchToolId>;
      if (custom.detail) {
        setInternalTool(custom.detail);
        onSelectTool?.(custom.detail);
      }
    };

    window.addEventListener(WORKBENCH_SELECT_EVENT, handler);
    return () => window.removeEventListener(WORKBENCH_SELECT_EVENT, handler);
  }, [onSelectTool]);

  return (
    <div
      id="workbench"
      className="border border-[#161614]/15 bg-[#f0ede6]/65 dark:border-[#f2efe9]/15 dark:bg-[#171715]"
    >
      <div className="flex items-center justify-between border-b border-[#161614]/12 px-5 py-3 font-mono text-[11px] text-[#5c5b55] dark:border-[#f2efe9]/12 dark:text-[#9a978e]">
        <span>Interactive specimen</span>
        <span>Try it live</span>
      </div>

      <div
        role="tablist"
        aria-label="Interactive developer tool simulators"
        className="flex gap-5 overflow-x-auto border-b border-[#161614]/12 px-5 dark:border-[#f2efe9]/12"
      >
        {specimenTabs.map((tab) => {
          const isSelected = tab.id === activeTool;
          return (
            <button
              key={tab.id}
              type="button"
              role="tab"
              aria-selected={isSelected}
              onClick={() => selectTool(tab.id)}
              className={`shrink-0 border-b-2 py-3 font-mono text-xs transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2b5c73] ${
                isSelected
                  ? "border-[#161614] font-medium text-[#161614] dark:border-[#f2efe9] dark:text-[#f2efe9]"
                  : "border-transparent text-[#5c5b55] hover:text-[#161614] dark:text-[#9a978e] dark:hover:text-[#f2efe9]"
              }`}
            >
              {tab.label}
            </button>
          );
        })}
      </div>

      <div role="tabpanel" className="p-5 sm:p-6">
        {activeTool === "oil-code" ? <OilCodeSpecimen /> : null}
        {activeTool === "arashi" ? <ArashiSpecimen /> : null}
        {activeTool === "tmux" ? <TmuxSpecimen /> : null}
        {activeTool === "pi" ? <PiExtensionsSpecimen /> : null}
      </div>
    </div>
  );
}
