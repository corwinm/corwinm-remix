import {
  Check,
  CheckCircle2,
  Copy,
  FileCode2,
  Folder,
  GitBranch,
  Layers,
  Plus,
  RefreshCw,
  RotateCcw,
  Sparkles,
  Terminal,
  Trash2,
} from "lucide-react";
import { useEffect, useMemo, useState } from "react";
import {
  WORKBENCH_SELECT_EVENT,
  type WorkbenchToolId,
} from "./command-palette";

/* -------------------------------------------------------------------------- */
/*  1. oil.code — Filesystem-as-a-Buffer Simulator                            */
/* -------------------------------------------------------------------------- */

interface OilEntry {
  id: string;
  initialPath: string;
  currentPath: string;
  isDir?: boolean;
  deleted?: boolean;
}

const initialOilEntries: OilEntry[] = [
  {
    id: "dir-app",
    initialPath: "app/",
    currentPath: "app/",
    isDir: true,
  },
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

function OilCodeSimulator() {
  const [entries, setEntries] = useState<OilEntry[]>(initialOilEntries);
  const [statusMessage, setStatusMessage] = useState<string>(
    "Edit any line like a Vim buffer, then run :w to apply.",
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

  const handleAddFile = (path?: string) => {
    const filename = path ?? `specs/feature-${nextFileCount}.md`;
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
    setStatusMessage("Buffer reset to initial workspace tree.");
  };

  return (
    <div className="grid gap-5 lg:grid-cols-12">
      <div className="rounded-2xl border border-slate-800 bg-slate-950/90 p-4 lg:col-span-7">
        <div className="mb-3 flex flex-wrap items-center justify-between gap-2 border-b border-slate-800/90 pb-3">
          <span className="font-mono text-xs text-indigo-300">
            oil:///workspace/corwinmarsh.com/
          </span>
          <div className="flex flex-wrap gap-1.5">
            <button
              type="button"
              onClick={handleQuickRename}
              className="rounded-md border border-slate-700 bg-slate-900 px-2 py-1 font-mono text-[11px] text-slate-200 transition-colors hover:border-indigo-400/70 hover:text-white"
            >
              Rename draft
            </button>
            <button
              type="button"
              onClick={() => handleAddFile()}
              className="inline-flex items-center gap-1 rounded-md border border-slate-700 bg-slate-900 px-2 py-1 font-mono text-[11px] text-slate-200 transition-colors hover:border-emerald-400/70 hover:text-white"
            >
              <Plus aria-hidden="true" className="h-3 w-3" />
              New file
            </button>
            <button
              type="button"
              onClick={handleReset}
              className="inline-flex items-center gap-1 rounded-md border border-slate-800 bg-slate-900/60 px-2 py-1 font-mono text-[11px] text-slate-400 transition-colors hover:text-slate-200"
            >
              <RotateCcw aria-hidden="true" className="h-3 w-3" />
              Reset
            </button>
          </div>
        </div>

        <div className="space-y-1.5 font-mono text-xs">
          {entries.map((entry, idx) => {
            const isModified =
              !entry.deleted &&
              entry.initialPath !== "" &&
              entry.currentPath.trim() !== entry.initialPath;
            const isCreated = !entry.deleted && entry.initialPath === "";

            return (
              <div
                key={entry.id}
                className={`group flex items-center gap-2 rounded-lg px-2 py-1.5 transition-colors ${
                  entry.deleted
                    ? "bg-rose-500/10 text-rose-300/70 line-through"
                    : isCreated
                      ? "bg-emerald-500/10"
                      : isModified
                        ? "bg-amber-500/10"
                        : "hover:bg-slate-900"
                }`}
              >
                <span className="w-6 shrink-0 select-none text-right text-slate-600">
                  {String(idx + 1).padStart(2, "0")}
                </span>
                {entry.isDir ? (
                  <Folder
                    aria-hidden="true"
                    className="h-3.5 w-3.5 shrink-0 text-sky-400"
                  />
                ) : (
                  <FileCode2
                    aria-hidden="true"
                    className="h-3.5 w-3.5 shrink-0 text-indigo-400"
                  />
                )}
                <input
                  type="text"
                  value={entry.currentPath}
                  disabled={entry.deleted}
                  aria-label={`Buffer line ${idx + 1}`}
                  onChange={(event) => handleEdit(entry.id, event.target.value)}
                  className="w-full min-w-0 bg-transparent text-slate-100 focus:outline-none disabled:cursor-not-allowed"
                />
                <button
                  type="button"
                  onClick={() => handleDelete(entry.id)}
                  aria-label={
                    entry.deleted
                      ? `Restore ${entry.initialPath}`
                      : `Mark ${entry.currentPath} for deletion`
                  }
                  className="shrink-0 rounded p-1 text-slate-500 transition-colors hover:bg-slate-800 hover:text-rose-300"
                  title={entry.deleted ? "Undo delete" : "dd (delete line)"}
                >
                  <Trash2 aria-hidden="true" className="h-3.5 w-3.5" />
                </button>
              </div>
            );
          })}
        </div>

        <div className="mt-4 flex items-center justify-between border-t border-slate-800/90 pt-3 font-mono text-[11px]">
          <span className="text-slate-400">{statusMessage}</span>
          <span className="shrink-0 text-indigo-300">
            {operations.length > 0 ? "[+]" : "NORMAL"}
          </span>
        </div>
      </div>

      <div className="flex flex-col justify-between rounded-2xl border border-slate-800 bg-slate-900/75 p-4 lg:col-span-5">
        <div>
          <div className="mb-3 flex items-center justify-between">
            <p className="font-mono text-xs font-medium uppercase tracking-wider text-slate-300">
              Pending Filesystem Plan
            </p>
            <span className="rounded-full bg-slate-800 px-2.5 py-0.5 font-mono text-[11px] text-slate-300">
              {operations.length} {operations.length === 1 ? "op" : "ops"}
            </span>
          </div>

          {operations.length === 0 ? (
            <div className="rounded-xl border border-dashed border-slate-800 p-5 text-center font-mono text-xs text-slate-500">
              Buffer matches disk. Rename a filename, click “New file”, or mark
              a line for deletion to preview safe batch operations.
            </div>
          ) : (
            <div className="space-y-2 font-mono text-xs">
              {operations.map((op) => (
                <div
                  key={`${op.kind}-${op.detail}`}
                  className="flex items-start gap-2 rounded-lg border border-slate-800 bg-slate-950/80 px-3 py-2"
                >
                  <span
                    className={`shrink-0 rounded px-1.5 py-0.5 text-[10px] font-semibold ${
                      op.kind === "CREATE"
                        ? "bg-emerald-500/20 text-emerald-300"
                        : op.kind === "DELETE"
                          ? "bg-rose-500/20 text-rose-300"
                          : "bg-amber-500/20 text-amber-300"
                    }`}
                  >
                    {op.kind}
                  </span>
                  <span className="break-all text-slate-200">{op.detail}</span>
                </div>
              ))}
            </div>
          )}
        </div>

        <button
          type="button"
          onClick={handleApply}
          className="mt-4 inline-flex w-full items-center justify-center gap-2 rounded-xl bg-indigo-500 px-4 py-2.5 font-mono text-xs font-semibold text-white transition-colors hover:bg-indigo-400 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-300"
        >
          <Check aria-hidden="true" className="h-3.5 w-3.5" />
          :w — Apply{" "}
          {operations.length > 0
            ? `${operations.length} ${operations.length === 1 ? "change" : "changes"}`
            : "buffer"}
        </button>
      </div>
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/*  2. Arashi — Multi-Repo Git Worktree Topology Simulator                    */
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

function ArashiSimulator() {
  const [workspaces, setWorkspaces] = useState<ArashiWorkspace[]>(
    initialArashiWorkspaces,
  );
  const [activeId, setActiveId] = useState<string>("agent-sync");
  const [cliLog, setCliLog] = useState<string>(
    "$ arashi switch feat/agent-sync  →  3 child repos aligned",
  );

  const active = workspaces.find((ws) => ws.id === activeId) ?? workspaces[0];

  const handleSelect = (ws: ArashiWorkspace) => {
    setActiveId(ws.id);
    setCliLog(
      `$ arashi switch ${ws.branch}  →  mounted ${ws.repos.length} coordinated worktrees`,
    );
  };

  const handleAddWorkspace = () => {
    const exists = workspaces.some((ws) => ws.id === "observatory");
    if (exists) {
      setActiveId("observatory");
      setCliLog("$ arashi switch feat/observatory  →  already provisioned");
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
      "$ arashi add feat/observatory  →  created 3 synced repo worktrees in 0.4s",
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
      `$ arashi sync ${active.branch}  →  all child worktrees aligned with meta-repo`,
    );
  };

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="flex flex-wrap gap-2">
          {workspaces.map((ws) => (
            <button
              key={ws.id}
              type="button"
              onClick={() => handleSelect(ws)}
              className={`inline-flex items-center gap-2 rounded-xl border px-3 py-1.5 font-mono text-xs transition-colors ${
                ws.id === active.id
                  ? "border-sky-400/80 bg-sky-500/20 text-sky-100"
                  : "border-slate-800 bg-slate-900 text-slate-400 hover:border-slate-700 hover:text-slate-200"
              }`}
            >
              <GitBranch aria-hidden="true" className="h-3.5 w-3.5" />
              <span>{ws.branch}</span>
            </button>
          ))}
        </div>

        <div className="flex flex-wrap gap-2">
          <button
            type="button"
            onClick={handleAddWorkspace}
            className="inline-flex items-center gap-1.5 rounded-xl border border-indigo-400/50 bg-indigo-500/20 px-3 py-1.5 font-mono text-xs text-indigo-100 transition-colors hover:bg-indigo-500/30"
          >
            <Plus aria-hidden="true" className="h-3.5 w-3.5" />
            arashi add feat/observatory
          </button>
          <button
            type="button"
            onClick={handleSync}
            className="inline-flex items-center gap-1.5 rounded-xl border border-slate-700 bg-slate-900 px-3 py-1.5 font-mono text-xs text-slate-200 transition-colors hover:border-emerald-400/70 hover:text-emerald-200"
          >
            <RefreshCw aria-hidden="true" className="h-3.5 w-3.5" />
            arashi sync
          </button>
        </div>
      </div>

      <div className="grid gap-4 rounded-2xl border border-slate-800 bg-slate-950/90 p-5 md:grid-cols-12 md:items-center">
        <div className="rounded-xl border border-sky-400/40 bg-sky-500/10 p-4 md:col-span-4">
          <p className="font-mono text-[10px] uppercase tracking-wider text-sky-300">
            Meta-Repository Root
          </p>
          <p className="mt-1 font-mono text-sm font-semibold text-white">
            workspace-context
          </p>
          <p className="mt-2 font-mono text-xs text-sky-200">
            branch: {active.branch}
          </p>
          <p className="mt-1 font-mono text-[11px] text-slate-400">
            owner: {active.agent}
          </p>
          <span
            className={`mt-3 inline-flex items-center gap-1 rounded-full px-2.5 py-0.5 font-mono text-[10px] ${
              active.synced
                ? "bg-emerald-500/20 text-emerald-300"
                : "bg-amber-500/20 text-amber-300"
            }`}
          >
            {active.synced ? "SYNCED ACROSS REPOS" : "NEEDS SYNC"}
          </span>
        </div>

        <div
          aria-hidden="true"
          className="hidden items-center justify-center md:col-span-1 md:flex"
        >
          <svg viewBox="0 0 40 120" className="h-28 w-10 text-sky-400/60">
            <path
              d="M0 60 C 20 60, 20 20, 40 20"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.5"
            />
            <path
              d="M0 60 L 40 60"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.5"
            />
            <path
              d="M0 60 C 20 60, 20 100, 40 100"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.5"
            />
          </svg>
        </div>

        <div className="space-y-2.5 md:col-span-7">
          {active.repos.map((repo) => (
            <div
              key={repo.name}
              className="flex flex-wrap items-center justify-between gap-2 rounded-xl border border-slate-800 bg-slate-900/90 px-4 py-3 font-mono text-xs"
            >
              <div>
                <p className="font-semibold text-slate-100">{repo.name}</p>
                <p className="text-[11px] text-slate-400">{repo.path}</p>
              </div>
              <span
                className={`rounded-md px-2 py-0.5 text-[11px] ${
                  repo.status.includes("behind")
                    ? "bg-amber-500/20 text-amber-300"
                    : "bg-emerald-500/15 text-emerald-300"
                }`}
              >
                {repo.status}
              </span>
            </div>
          ))}
        </div>
      </div>

      <div className="rounded-xl border border-slate-800 bg-black/50 px-4 py-2.5 font-mono text-xs text-sky-300">
        {cliLog}
      </div>
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/*  3. coding-agents-tmux — Live Agent Session Cockpit                        */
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

function TmuxCockpitSimulator() {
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

  const counts = {
    busy: sessions.filter((s) => s.state === "BUSY").length,
    waiting: sessions.filter((s) => s.state === "WAITING").length,
    idle: sessions.filter((s) => s.state === "IDLE").length,
  };

  return (
    <div className="space-y-4">
      <div className="grid gap-4 lg:grid-cols-12">
        <div className="space-y-2 lg:col-span-5">
          {sessions.map((session, idx) => {
            const isSelected = idx === activeIndex;
            return (
              <button
                key={session.id}
                type="button"
                onClick={() => setActiveIndex(idx)}
                className={`flex w-full items-center justify-between rounded-xl border px-3.5 py-3 text-left font-mono text-xs transition-colors ${
                  isSelected
                    ? "border-emerald-400/70 bg-emerald-500/15 text-white"
                    : "border-slate-800 bg-slate-900/80 text-slate-300 hover:border-slate-700"
                }`}
              >
                <div>
                  <p className="font-semibold">
                    {idx}:{session.agent} · {session.task}
                  </p>
                  <p className="mt-0.5 text-[11px] text-slate-400">
                    {session.branch}
                  </p>
                </div>
                <span
                  className={`rounded-full px-2 py-0.5 text-[10px] font-semibold ${
                    session.state === "WAITING"
                      ? "bg-amber-500/20 text-amber-300"
                      : session.state === "BUSY"
                        ? "bg-sky-500/20 text-sky-300"
                        : "bg-emerald-500/20 text-emerald-300"
                  }`}
                >
                  {session.state}
                </span>
              </button>
            );
          })}

          <div className="flex items-center justify-between pt-1">
            <div className="flex gap-1.5">
              <button
                type="button"
                onClick={() =>
                  setActiveIndex(
                    (prev) => (prev - 1 + sessions.length) % sessions.length,
                  )
                }
                className="rounded-lg border border-slate-800 bg-slate-900 px-2.5 py-1 font-mono text-[11px] text-slate-300 hover:border-slate-700"
              >
                k prev
              </button>
              <button
                type="button"
                onClick={() =>
                  setActiveIndex((prev) => (prev + 1) % sessions.length)
                }
                className="rounded-lg border border-slate-800 bg-slate-900 px-2.5 py-1 font-mono text-[11px] text-slate-300 hover:border-slate-700"
              >
                j next
              </button>
            </div>
            <button
              type="button"
              onClick={handleReset}
              className="inline-flex items-center gap-1 font-mono text-[11px] text-slate-400 hover:text-slate-200"
            >
              <RotateCcw aria-hidden="true" className="h-3 w-3" />
              reset
            </button>
          </div>
        </div>

        <div className="flex flex-col justify-between rounded-2xl border border-slate-800 bg-slate-950/90 p-4 font-mono text-xs lg:col-span-7">
          <div>
            <div className="mb-3 flex items-center justify-between border-b border-slate-800 pb-2 text-[11px] text-slate-400">
              <span>
                tmux pane :: {activeSession.agent} ({activeSession.branch})
              </span>
              <span className="text-emerald-400">{activeSession.state}</span>
            </div>
            <div className="space-y-1.5 text-slate-200">
              {activeSession.logs.map((line) => (
                <p key={line} className="leading-relaxed">
                  {line}
                </p>
              ))}
            </div>
          </div>

          {activeSession.waitingPrompt ? (
            <div className="mt-4 rounded-xl border border-amber-400/40 bg-amber-500/10 p-3">
              <p className="text-amber-200">{activeSession.waitingPrompt}</p>
              <button
                type="button"
                onClick={handleApprove}
                className="mt-3 inline-flex items-center gap-1.5 rounded-lg bg-amber-400 px-3 py-1.5 font-semibold text-slate-950 transition-colors hover:bg-amber-300"
              >
                <CheckCircle2 aria-hidden="true" className="h-3.5 w-3.5" />
                Approve diff [y]
              </button>
            </div>
          ) : null}
        </div>
      </div>

      <div className="flex flex-wrap items-center justify-between gap-2 rounded-xl border border-slate-800 bg-emerald-950/50 px-4 py-2 font-mono text-[11px] text-emerald-200">
        <span>[tmux] coding-agents-status</span>
        <span>
          ● {counts.busy} busy · ▲ {counts.waiting} waiting · ✓ {counts.idle}{" "}
          idle
        </span>
      </div>
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/*  4. pi-extensions — Composable Agent Workflow Extensions                   */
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

function PiExtensionsSimulator() {
  const [enabled, setEnabled] = useState<Record<PiExtensionId, boolean>>({
    "ask-user": true,
    "copy-code": true,
    "interactive-review": true,
    "vim-quit": true,
  });
  const [copiedSnippet, setCopiedSnippet] = useState(false);

  const toggle = (id: PiExtensionId) => {
    setEnabled((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  return (
    <div className="grid gap-4 lg:grid-cols-12">
      <div className="space-y-2 lg:col-span-5">
        {piExtensionsList.map((ext) => {
          const isOn = enabled[ext.id];
          return (
            <button
              key={ext.id}
              type="button"
              role="switch"
              aria-checked={isOn}
              onClick={() => toggle(ext.id)}
              className={`flex w-full items-start justify-between gap-3 rounded-xl border p-3 text-left transition-colors ${
                isOn
                  ? "border-amber-400/60 bg-amber-500/10 text-white"
                  : "border-slate-800 bg-slate-900/70 text-slate-400 hover:border-slate-700"
              }`}
            >
              <div>
                <p className="font-mono text-xs font-semibold">{ext.name}</p>
                <p className="mt-0.5 text-xs text-slate-400">{ext.desc}</p>
              </div>
              <span
                className={`mt-0.5 shrink-0 rounded-full px-2 py-0.5 font-mono text-[10px] ${
                  isOn
                    ? "bg-amber-400 text-slate-950"
                    : "bg-slate-800 text-slate-500"
                }`}
              >
                {isOn ? "ON" : "OFF"}
              </span>
            </button>
          );
        })}
      </div>

      <div className="flex flex-col justify-between rounded-2xl border border-slate-800 bg-slate-950/90 p-4 font-mono text-xs lg:col-span-7">
        <div className="space-y-3">
          <div className="flex items-center justify-between border-b border-slate-800 pb-2 text-[11px] text-slate-400">
            <span>pi session preview</span>
            <span>
              {Object.values(enabled).filter(Boolean).length}/4 extensions
              loaded
            </span>
          </div>

          {enabled["ask-user"] ? (
            <div className="rounded-xl border border-indigo-400/40 bg-indigo-500/10 p-3 text-indigo-100">
              <p className="text-[11px] uppercase tracking-wider text-indigo-300">
                ask-user prompt
              </p>
              <p className="mt-1">
                Should we preserve existing cache headers on the updated route?
                [Y/n]
              </p>
            </div>
          ) : null}

          <div className="rounded-xl border border-slate-800 bg-slate-900/90 p-3">
            <div className="flex items-center justify-between text-[11px] text-slate-400">
              <span>app/lib/cache.ts</span>
              {enabled["copy-code"] ? (
                <button
                  type="button"
                  onClick={() => {
                    setCopiedSnippet(true);
                    window.setTimeout(() => setCopiedSnippet(false), 1200);
                  }}
                  className="inline-flex items-center gap-1 rounded bg-slate-800 px-2 py-0.5 text-sky-300 hover:bg-slate-700"
                >
                  {copiedSnippet ? (
                    <>
                      <Check aria-hidden="true" className="h-3 w-3" />
                      copied
                    </>
                  ) : (
                    <>
                      <Copy aria-hidden="true" className="h-3 w-3" />
                      copy-code
                    </>
                  )}
                </button>
              ) : null}
            </div>
            <pre className="mt-2 overflow-x-auto text-slate-200">
              {`export const cacheHeader = "s-maxage=2592000, stale-while-revalidate=86400";`}
            </pre>
          </div>

          {enabled["interactive-review"] ? (
            <div className="flex flex-wrap items-center justify-between gap-2 rounded-xl border border-emerald-400/35 bg-emerald-500/10 px-3 py-2 text-emerald-200">
              <span>interactive-review :: +1 / -0 hunk staged</span>
              <span className="text-[11px] text-emerald-300">
                [a] accept · [e] edit · [r] reject
              </span>
            </div>
          ) : null}
        </div>

        <div className="mt-4 flex items-center justify-between border-t border-slate-800 pt-2.5 text-[11px] text-slate-400">
          <span>
            {enabled["vim-quit"]
              ? "vim-quit enabled — :q / :wq ready"
              : "standard exit (Ctrl+C)"}
          </span>
          <span className="text-amber-300">pi.dev</span>
        </div>
      </div>
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/*  Workbench Shell                                                           */
/* -------------------------------------------------------------------------- */

const workbenchTabs: {
  id: WorkbenchToolId;
  label: string;
  tagline: string;
  icon: typeof Terminal;
}[] = [
  {
    id: "oil-code",
    label: "oil.code",
    tagline: "Edit your filesystem like a buffer",
    icon: Terminal,
  },
  {
    id: "arashi",
    label: "Arashi",
    tagline: "Synchronized multi-repo Git worktrees",
    icon: GitBranch,
  },
  {
    id: "tmux",
    label: "coding-agents-tmux",
    tagline: "Monitor & approve terminal coding agents",
    icon: Layers,
  },
  {
    id: "pi",
    label: "pi-extensions",
    tagline: "Composable workflow upgrades for pi",
    icon: Sparkles,
  },
];

export default function DeveloperWorkbench() {
  const [activeTool, setActiveTool] = useState<WorkbenchToolId>("oil-code");

  useEffect(() => {
    const handler = (event: Event) => {
      const custom = event as CustomEvent<WorkbenchToolId>;
      if (custom.detail) {
        setActiveTool(custom.detail);
      }
    };

    window.addEventListener(WORKBENCH_SELECT_EVENT, handler);
    return () => window.removeEventListener(WORKBENCH_SELECT_EVENT, handler);
  }, []);

  const currentTab =
    workbenchTabs.find((tab) => tab.id === activeTool) ?? workbenchTabs[0];

  return (
    <div
      id="workbench"
      className="observatory-card mt-12 overflow-hidden rounded-3xl border border-slate-300/80 bg-[#090e1c] text-slate-100 dark:border-slate-800"
    >
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-800/90 bg-slate-950/90 px-4 py-3 sm:px-6">
        <div className="flex items-center gap-3">
          <div aria-hidden="true" className="flex items-center gap-1.5">
            <span className="h-2.5 w-2.5 rounded-full bg-rose-400/80" />
            <span className="h-2.5 w-2.5 rounded-full bg-amber-400/80" />
            <span className="h-2.5 w-2.5 rounded-full bg-emerald-400/80" />
          </div>
          <span className="font-mono text-xs text-slate-300">
            corwin@seattle:~/workbench —{" "}
            <span className="text-indigo-300">{currentTab.label}</span>
          </span>
        </div>
        <span className="font-mono text-[11px] text-slate-400">
          Interactive Tool Sandbox · {currentTab.tagline}
        </span>
      </div>

      <div
        role="tablist"
        aria-label="Interactive developer tool simulators"
        className="flex gap-1.5 overflow-x-auto border-b border-slate-800/90 bg-slate-900/60 px-4 py-2.5 sm:px-6"
      >
        {workbenchTabs.map((tab) => {
          const Icon = tab.icon;
          const isSelected = tab.id === activeTool;
          return (
            <button
              key={tab.id}
              type="button"
              role="tab"
              aria-selected={isSelected}
              onClick={() => setActiveTool(tab.id)}
              className={`inline-flex shrink-0 items-center gap-2 rounded-xl px-3.5 py-2 font-mono text-xs font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-400 ${
                isSelected
                  ? "bg-indigo-500/20 text-white ring-1 ring-indigo-400/50"
                  : "text-slate-400 hover:bg-slate-800/80 hover:text-slate-200"
              }`}
            >
              <Icon aria-hidden="true" className="h-3.5 w-3.5" />
              <span>{tab.label}</span>
            </button>
          );
        })}
      </div>

      <div role="tabpanel" className="p-4 sm:p-6">
        {activeTool === "oil-code" ? <OilCodeSimulator /> : null}
        {activeTool === "arashi" ? <ArashiSimulator /> : null}
        {activeTool === "tmux" ? <TmuxCockpitSimulator /> : null}
        {activeTool === "pi" ? <PiExtensionsSimulator /> : null}
      </div>
    </div>
  );
}
