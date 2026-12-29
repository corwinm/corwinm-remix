import {
  ArrowRight,
  Check,
  GitBranch,
  Layers,
  Plus,
  RefreshCw,
  RotateCcw,
  Sparkles,
  Terminal,
} from "lucide-react";
import { useEffect, useMemo, useState } from "react";
import { WORKBENCH_SELECT_EVENT, type WorkbenchToolId } from "./vim-statusline";

/* -------------------------------------------------------------------------- */
/*  Shared Reactive Pipeline State Types                                      */
/* -------------------------------------------------------------------------- */

interface OilEntry {
  id: string;
  initialPath: string;
  currentPath: string;
  isDir?: boolean;
  deleted?: boolean;
  origin?: string;
}

interface ArashiWorkspace {
  id: string;
  branch: string;
  agent: string;
  synced: boolean;
  repos: { name: string; status: string; path: string }[];
}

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

const initialSessions: TmuxSession[] = [
  {
    id: "pi-0",
    agent: "pi",
    task: "design-system-tokens",
    state: "BUSY",
    branch: "feat/agent-sync",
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
    branch: "feat/oauth-v2",
    waitingPrompt:
      "Ready to write lib/pkce-verifier.ts + tests. Approve diff to sync into oil.code?",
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
    branch: "main",
    logs: [
      "[opencode] summarized 6 merged PRs since v1.4.0",
      "[opencode] verified markdown links & formatting",
      "[opencode] IDLE — ready for next prompt",
    ],
  },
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

  // Shared live state across all 4 tools so actions in one tool ripple into the others!
  const [entries, setEntries] = useState<OilEntry[]>(initialOilEntries);
  const [oilStatus, setOilStatus] = useState(
    "Edit any line like a Vim buffer, then run :w to sync changes across the workspace.",
  );
  const [nextFileCount, setNextFileCount] = useState(1);

  const [workspaces, setWorkspaces] = useState<ArashiWorkspace[]>(
    initialArashiWorkspaces,
  );
  const [activeWorkspaceId, setActiveWorkspaceId] = useState("agent-sync");
  const [arashiLog, setArashiLog] = useState(
    "$ arashi switch feat/agent-sync → 3 child repos aligned",
  );

  const [sessions, setSessions] = useState<TmuxSession[]>(initialSessions);
  const [activeSessionIndex, setActiveSessionIndex] = useState(1);

  const [extensions, setExtensions] = useState<Record<PiExtensionId, boolean>>({
    "ask-user": true,
    "copy-code": true,
    "interactive-review": true,
    "vim-quit": true,
  });

  const [pipelineEvent, setPipelineEvent] = useState(
    "Connected pipeline: actions in Arashi, tmux, pi, and oil.code share live workspace state.",
  );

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

  /* --- Derived counts for the live pipeline strip --- */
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

  const waitingCount = sessions.filter((s) => s.state === "WAITING").length;
  const activeExtCount = Object.values(extensions).filter(Boolean).length;
  const activeWorkspace =
    workspaces.find((ws) => ws.id === activeWorkspaceId) ?? workspaces[0];
  const activeSession = sessions[activeSessionIndex] ?? sessions[0];

  /* --- Cross-tool reactive actions --- */
  const handleOilApply = () => {
    if (operations.length === 0) {
      setOilStatus("No pending buffer changes to write.");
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
    setOilStatus(
      `:w applied ${appliedCount} filesystem ${appliedCount === 1 ? "operation" : "operations"} cleanly.`,
    );
    setWorkspaces((prev) =>
      prev.map((ws) =>
        ws.id === activeWorkspace.id
          ? {
              ...ws,
              repos: ws.repos.map((repo, idx) =>
                idx === 0
                  ? { ...repo, status: `${appliedCount} oil.code ops written` }
                  : repo,
              ),
            }
          : ws,
      ),
    );
    setPipelineEvent(
      `oil.code → Arashi: wrote ${appliedCount} filesystem ${appliedCount === 1 ? "change" : "changes"} to ${activeWorkspace.branch}.`,
    );
  };

  const handleArashiAdd = () => {
    const exists = workspaces.some((ws) => ws.id === "observatory");
    if (exists) {
      setActiveWorkspaceId("observatory");
      setArashiLog("$ arashi switch feat/observatory → already provisioned");
      return;
    }

    const nextWs: ArashiWorkspace = {
      id: "observatory",
      branch: "feat/observatory",
      agent: "pi-session #3",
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

    setWorkspaces((prev) => [...prev, nextWs]);
    setActiveWorkspaceId(nextWs.id);
    setArashiLog(
      "$ arashi add feat/observatory → spawned 3 synced worktrees + tmux agent",
    );

    // Ripple into tmux & oil.code!
    setSessions((prev) => [
      ...prev,
      {
        id: "pi-3",
        agent: "pi",
        task: "observatory-horizon",
        state: "BUSY",
        branch: "feat/observatory",
        logs: [
          "[pi] attached to Arashi worktree feat/observatory",
          "[pi] scaffolding specs/observatory.md in buffer",
          "[pi] BUSY — drafting interactive horizon layout",
        ],
      },
    ]);
    setEntries((prev) =>
      prev.some((e) => e.currentPath === "specs/observatory.md")
        ? prev
        : [
            ...prev,
            {
              id: "from-arashi",
              initialPath: "specs/observatory.md",
              currentPath: "specs/observatory.md",
              origin: "arashi",
            },
          ],
    );
    setPipelineEvent(
      "Arashi → tmux & oil.code: spawned feat/observatory worktrees, attached pi agent #3, and mounted specs/observatory.md.",
    );
  };

  const handleArashiSync = () => {
    setWorkspaces((prev) =>
      prev.map((ws) =>
        ws.id === activeWorkspace.id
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
    setArashiLog(
      `$ arashi sync ${activeWorkspace.branch} → all child worktrees aligned`,
    );
  };

  const handleApproveDiff = () => {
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
                "[codex] synced lib/pkce-verifier.ts to oil.code buffer",
              ],
            }
          : session,
      ),
    );

    // Ripple approved file directly into oil.code buffer!
    setEntries((prev) =>
      prev.some((e) => e.currentPath === "lib/pkce-verifier.ts")
        ? prev
        : [
            ...prev,
            {
              id: "from-codex",
              initialPath: "lib/pkce-verifier.ts",
              currentPath: "lib/pkce-verifier.ts",
              origin: "codex",
            },
          ],
    );
    setPipelineEvent(
      "tmux → oil.code: approved codex diff and synced lib/pkce-verifier.ts into the live file buffer.",
    );
  };

  const handleResetAll = () => {
    setEntries(initialOilEntries);
    setNextFileCount(1);
    setOilStatus("Buffer reset to initial workspace listing.");
    setWorkspaces(initialArashiWorkspaces);
    setActiveWorkspaceId("agent-sync");
    setSessions(initialSessions);
    setActiveSessionIndex(1);
    setPipelineEvent("Pipeline reset to initial state.");
  };

  const pipelineNodes: {
    id: WorkbenchToolId;
    label: string;
    metric: string;
    icon: typeof Terminal;
  }[] = [
    {
      id: "oil-code",
      label: "oil.code",
      metric:
        operations.length > 0
          ? `${operations.length} pending`
          : `${entries.length} paths`,
      icon: Terminal,
    },
    {
      id: "arashi",
      label: "Arashi",
      metric: `${workspaces.length} trees`,
      icon: GitBranch,
    },
    {
      id: "tmux",
      label: "coding-agents-tmux",
      metric:
        waitingCount > 0
          ? `${waitingCount} waiting`
          : `${sessions.length} live`,
      icon: Layers,
    },
    {
      id: "pi",
      label: "pi-extensions",
      metric: `${activeExtCount}/4 on`,
      icon: Sparkles,
    },
  ];

  return (
    <div
      id="workbench"
      className="overflow-hidden rounded-3xl border border-slate-900/12 bg-white shadow-xl shadow-slate-950/5 dark:border-white/12 dark:bg-[#101824] dark:shadow-black/40"
    >
      {/* Interactive 4-stage Connected Pipeline Bar */}
      <div className="border-b border-slate-900/10 bg-[#f9f8f5] px-4 py-4 sm:px-6 dark:border-white/10 dark:bg-[#0d141f]">
        <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
          <p className="font-mono text-xs text-slate-600 dark:text-slate-300">
            <span className="font-semibold text-[#24597a] dark:text-[#7ab8c9]">
              Connected Workflow
            </span>{" "}
            · {pipelineEvent}
          </p>
          <button
            type="button"
            onClick={handleResetAll}
            className="inline-flex items-center gap-1 font-mono text-[11px] text-slate-500 transition-colors hover:text-slate-900 dark:text-slate-400 dark:hover:text-white"
          >
            <RotateCcw aria-hidden="true" className="h-3 w-3" />
            Reset pipeline
          </button>
        </div>

        <div
          role="tablist"
          aria-label="Interactive developer tool simulators"
          className="grid grid-cols-2 gap-2 lg:grid-cols-4"
        >
          {pipelineNodes.map((node) => {
            const Icon = node.icon;
            const isSelected = node.id === activeTool;
            return (
              <button
                key={node.id}
                type="button"
                role="tab"
                aria-selected={isSelected}
                onClick={() => selectTool(node.id)}
                className={`flex items-center justify-between gap-2 rounded-2xl border px-3.5 py-2.5 text-left transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#24597a] ${
                  isSelected
                    ? "border-[#24597a] bg-[#24597a] text-white shadow-sm dark:border-[#7ab8c9] dark:bg-[#7ab8c9] dark:text-[#0b1018]"
                    : "border-slate-900/10 bg-white text-slate-700 hover:border-[#24597a]/50 dark:border-white/10 dark:bg-[#131d2b] dark:text-slate-200 dark:hover:border-[#7ab8c9]/50"
                }`}
              >
                <span className="flex min-w-0 items-center gap-2">
                  <Icon aria-hidden="true" className="h-3.5 w-3.5 shrink-0" />
                  <span className="truncate font-mono text-xs font-medium">
                    {node.label}
                  </span>
                </span>
                <span
                  className={`shrink-0 font-mono text-[10px] ${
                    isSelected
                      ? "text-white/85 dark:text-[#0b1018]/80"
                      : "text-slate-500 dark:text-slate-400"
                  }`}
                >
                  {node.metric}
                </span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Stage Workspace Panel (Dual-pane at md / opened foldable!) */}
      <div role="tabpanel" className="p-5 sm:p-6">
        {activeTool === "oil-code" ? (
          <div className="grid gap-6 font-mono text-xs md:grid-cols-12">
            <div className="space-y-3 md:col-span-7">
              <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-900/10 pb-3 dark:border-white/10">
                <span className="font-medium text-[#24597a] dark:text-[#7ab8c9]">
                  oil:///workspace/corwinmarsh.com/
                </span>
                <div className="flex flex-wrap gap-1.5">
                  <button
                    type="button"
                    onClick={() =>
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
                      )
                    }
                    className="rounded-lg border border-slate-900/15 px-2.5 py-1 text-[11px] text-slate-800 transition-colors hover:border-[#24597a] dark:border-white/15 dark:text-slate-200 dark:hover:border-[#7ab8c9]"
                  >
                    Rename draft
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      const filename = `specs/feature-${nextFileCount}.md`;
                      setNextFileCount((c) => c + 1);
                      setEntries((prev) => [
                        ...prev,
                        {
                          id: `new-${Date.now()}-${Math.random()}`,
                          initialPath: "",
                          currentPath: filename,
                        },
                      ]);
                    }}
                    className="inline-flex items-center gap-1 rounded-lg border border-slate-900/15 px-2.5 py-1 text-[11px] text-slate-800 transition-colors hover:border-[#24597a] dark:border-white/15 dark:text-slate-200 dark:hover:border-[#7ab8c9]"
                  >
                    <Plus aria-hidden="true" className="h-3 w-3" />
                    New file
                  </button>
                </div>
              </div>

              <div className="divide-y divide-slate-900/8 rounded-2xl border border-slate-900/10 bg-[#f9f8f5] dark:divide-white/8 dark:border-white/10 dark:bg-[#0b1018]">
                {entries.map((entry, idx) => {
                  const isModified =
                    !entry.deleted &&
                    entry.initialPath !== "" &&
                    entry.currentPath.trim() !== entry.initialPath;
                  const isCreated = !entry.deleted && entry.initialPath === "";
                  return (
                    <div
                      key={entry.id}
                      className={`flex items-center gap-2.5 px-3 py-2 ${
                        entry.deleted
                          ? "bg-rose-500/10 text-rose-700/70 line-through dark:text-rose-300/70"
                          : isCreated
                            ? "bg-emerald-500/10"
                            : isModified
                              ? "bg-amber-500/10"
                              : ""
                      }`}
                    >
                      <span className="w-5 shrink-0 select-none text-right tabular-nums text-slate-400">
                        {String(idx + 1).padStart(2, "0")}
                      </span>
                      <input
                        type="text"
                        value={entry.currentPath}
                        disabled={entry.deleted}
                        aria-label={`Buffer line ${idx + 1}`}
                        onChange={(event) =>
                          setEntries((prev) =>
                            prev.map((item) =>
                              item.id === entry.id
                                ? { ...item, currentPath: event.target.value }
                                : item,
                            ),
                          )
                        }
                        className="w-full min-w-0 bg-transparent text-slate-900 focus:outline-none disabled:cursor-not-allowed dark:text-slate-100"
                      />
                      {entry.origin ? (
                        <span className="shrink-0 rounded-full bg-[#24597a]/15 px-2 py-0.5 text-[10px] text-[#24597a] dark:bg-[#7ab8c9]/20 dark:text-[#7ab8c9]">
                          via {entry.origin}
                        </span>
                      ) : null}
                      <button
                        type="button"
                        onClick={() =>
                          setEntries((prev) =>
                            prev
                              .map((item) => {
                                if (item.id !== entry.id) return item;
                                if (!item.initialPath) return null;
                                return { ...item, deleted: !item.deleted };
                              })
                              .filter(
                                (item): item is OilEntry => item !== null,
                              ),
                          )
                        }
                        aria-label={
                          entry.deleted
                            ? `Restore ${entry.initialPath}`
                            : `Mark ${entry.currentPath} for deletion`
                        }
                        className="shrink-0 px-1 text-[11px] text-slate-400 hover:text-rose-600 dark:hover:text-rose-300"
                      >
                        {entry.deleted ? "undo" : "dd"}
                      </button>
                    </div>
                  );
                })}
              </div>
              <p className="text-[11px] text-slate-500 dark:text-slate-400">
                {oilStatus}
              </p>
            </div>

            <div className="flex flex-col justify-between rounded-2xl border border-slate-900/10 bg-[#f9f8f5] p-4 md:col-span-5 dark:border-white/10 dark:bg-[#0b1018]">
              <div>
                <div className="mb-3 flex items-center justify-between text-[11px] text-slate-500 dark:text-slate-400">
                  <span className="font-semibold uppercase tracking-wider">
                    Pending Filesystem Plan
                  </span>
                  <span>
                    {operations.length} {operations.length === 1 ? "op" : "ops"}
                  </span>
                </div>
                {operations.length === 0 ? (
                  <p className="leading-relaxed text-slate-500 dark:text-slate-400">
                    Buffer matches disk. Rename a line, add a file, or approve
                    the waiting diff in{" "}
                    <button
                      type="button"
                      onClick={() => selectTool("tmux")}
                      className="text-[#24597a] underline underline-offset-2 dark:text-[#7ab8c9]"
                    >
                      coding-agents-tmux
                    </button>{" "}
                    to watch new files arrive here.
                  </p>
                ) : (
                  <div className="space-y-2">
                    {operations.map((op) => (
                      <div
                        key={`${op.kind}-${op.detail}`}
                        className="flex items-start gap-2 rounded-lg border border-slate-900/10 bg-white px-2.5 py-2 dark:border-white/10 dark:bg-[#131d2b]"
                      >
                        <span className="shrink-0 font-semibold text-[#24597a] dark:text-[#7ab8c9]">
                          {op.kind}
                        </span>
                        <span className="break-all text-slate-800 dark:text-slate-200">
                          {op.detail}
                        </span>
                      </div>
                    ))}
                  </div>
                )}
              </div>

              <button
                type="button"
                onClick={handleOilApply}
                className="mt-4 inline-flex w-full items-center justify-center gap-1.5 rounded-xl bg-[#11161f] px-4 py-2.5 text-xs font-medium text-white transition-colors hover:bg-[#24597a] dark:bg-white dark:text-[#0b1018] dark:hover:bg-[#f6cba0]"
              >
                <Check aria-hidden="true" className="h-3.5 w-3.5" />
                :w — Apply{" "}
                {operations.length > 0
                  ? `${operations.length} ${operations.length === 1 ? "change" : "changes"}`
                  : "buffer"}
              </button>
            </div>
          </div>
        ) : null}

        {activeTool === "arashi" ? (
          <div className="space-y-4 font-mono text-xs">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div className="flex flex-wrap gap-1.5">
                {workspaces.map((ws) => (
                  <button
                    key={ws.id}
                    type="button"
                    onClick={() => {
                      setActiveWorkspaceId(ws.id);
                      setArashiLog(
                        `$ arashi switch ${ws.branch} → mounted ${ws.repos.length} coordinated worktrees`,
                      );
                    }}
                    className={`rounded-xl border px-3 py-1.5 text-[11px] transition-colors ${
                      ws.id === activeWorkspace.id
                        ? "border-[#24597a] bg-[#24597a] text-white dark:border-[#7ab8c9] dark:bg-[#7ab8c9] dark:text-[#0b1018]"
                        : "border-slate-900/15 text-slate-700 hover:border-[#24597a] dark:border-white/15 dark:text-slate-300"
                    }`}
                  >
                    {ws.branch}
                  </button>
                ))}
              </div>
              <div className="flex flex-wrap gap-2">
                <button
                  type="button"
                  onClick={handleArashiAdd}
                  className="inline-flex items-center gap-1.5 rounded-xl bg-[#11161f] px-3 py-1.5 text-[11px] font-medium text-white transition-colors hover:bg-[#24597a] dark:bg-white dark:text-[#0b1018] dark:hover:bg-[#f6cba0]"
                >
                  <Plus aria-hidden="true" className="h-3.5 w-3.5" />
                  arashi add feat/observatory
                </button>
                <button
                  type="button"
                  onClick={handleArashiSync}
                  className="inline-flex items-center gap-1.5 rounded-xl border border-slate-900/15 px-3 py-1.5 text-[11px] text-slate-700 transition-colors hover:border-[#24597a] dark:border-white/15 dark:text-slate-200"
                >
                  <RefreshCw aria-hidden="true" className="h-3 w-3" />
                  arashi sync
                </button>
              </div>
            </div>

            <div className="grid gap-4 rounded-2xl border border-slate-900/10 bg-[#f9f8f5] p-4 md:grid-cols-12 md:items-center dark:border-white/10 dark:bg-[#0b1018]">
              <div className="rounded-xl border border-[#24597a]/30 bg-white p-4 md:col-span-4 dark:border-[#7ab8c9]/30 dark:bg-[#131d2b]">
                <p className="text-[10px] uppercase tracking-wider text-[#24597a] dark:text-[#7ab8c9]">
                  Meta-Repo · {activeWorkspace.agent}
                </p>
                <p className="mt-1 text-sm font-semibold text-slate-950 dark:text-white">
                  {activeWorkspace.branch}
                </p>
                <p className="mt-2 text-[11px] text-slate-500 dark:text-slate-400">
                  {activeWorkspace.synced
                    ? "All child repos aligned"
                    : "Rebase recommended"}
                </p>
              </div>

              <div className="space-y-2 md:col-span-8">
                {activeWorkspace.repos.map((repo) => (
                  <div
                    key={repo.name}
                    className="flex flex-wrap items-center justify-between gap-2 rounded-xl border border-slate-900/10 bg-white px-3.5 py-2.5 dark:border-white/10 dark:bg-[#131d2b]"
                  >
                    <div>
                      <p className="font-semibold text-slate-900 dark:text-white">
                        {repo.name}
                      </p>
                      <p className="text-[11px] text-slate-500 dark:text-slate-400">
                        {repo.path}
                      </p>
                    </div>
                    <span className="rounded-full bg-[#24597a]/10 px-2.5 py-0.5 text-[11px] text-[#24597a] dark:bg-[#7ab8c9]/15 dark:text-[#7ab8c9]">
                      {repo.status}
                    </span>
                  </div>
                ))}
              </div>
            </div>

            <p className="text-[11px] text-[#24597a] dark:text-[#7ab8c9]">
              {arashiLog}
            </p>
          </div>
        ) : null}

        {activeTool === "tmux" ? (
          <div className="grid gap-5 font-mono text-xs md:grid-cols-12">
            <div className="space-y-2 md:col-span-5">
              {sessions.map((session, idx) => (
                <button
                  key={session.id}
                  type="button"
                  onClick={() => setActiveSessionIndex(idx)}
                  className={`flex w-full items-center justify-between gap-3 rounded-2xl border px-3.5 py-3 text-left transition-colors ${
                    idx === activeSessionIndex
                      ? "border-[#24597a] bg-[#24597a]/10 text-slate-950 dark:border-[#7ab8c9] dark:bg-[#7ab8c9]/15 dark:text-white"
                      : "border-slate-900/10 bg-[#f9f8f5] text-slate-700 hover:border-slate-900/25 dark:border-white/10 dark:bg-[#0b1018] dark:text-slate-300"
                  }`}
                >
                  <div>
                    <p className="font-semibold">
                      {idx}:{session.agent} · {session.task}
                    </p>
                    <p className="mt-0.5 text-[11px] text-slate-500 dark:text-slate-400">
                      {session.branch}
                    </p>
                  </div>
                  <span
                    className={`rounded-full px-2 py-0.5 text-[10px] font-semibold ${
                      session.state === "WAITING"
                        ? "bg-amber-500/20 text-amber-800 dark:text-amber-300"
                        : session.state === "BUSY"
                          ? "bg-sky-500/20 text-sky-800 dark:text-sky-300"
                          : "bg-emerald-500/20 text-emerald-800 dark:text-emerald-300"
                    }`}
                  >
                    {session.state}
                  </span>
                </button>
              ))}
            </div>

            <div className="flex flex-col justify-between rounded-2xl border border-slate-900/10 bg-[#f9f8f5] p-4 md:col-span-7 dark:border-white/10 dark:bg-[#0b1018]">
              <div className="space-y-1.5">
                <div className="mb-2 flex items-center justify-between border-b border-slate-900/10 pb-2 text-[11px] text-slate-500 dark:border-white/10 dark:text-slate-400">
                  <span>
                    pane :: {activeSession.agent} ({activeSession.branch})
                  </span>
                  <span>{activeExtCount} pi-ext active</span>
                </div>
                {activeSession.logs.map((line) => (
                  <p
                    key={line}
                    className="leading-relaxed text-slate-800 dark:text-slate-200"
                  >
                    {line}
                  </p>
                ))}
              </div>

              {activeSession.waitingPrompt ? (
                <div className="mt-4 flex flex-wrap items-center justify-between gap-3 rounded-xl border border-amber-500/40 bg-amber-500/10 p-3">
                  <p className="text-slate-900 dark:text-amber-100">
                    {activeSession.waitingPrompt}
                  </p>
                  <button
                    type="button"
                    onClick={handleApproveDiff}
                    className="rounded-xl bg-[#11161f] px-3.5 py-2 text-xs font-medium text-white transition-colors hover:bg-[#24597a] dark:bg-amber-300 dark:text-[#0b1018] dark:hover:bg-amber-200"
                  >
                    Approve diff [y]
                  </button>
                </div>
              ) : (
                <button
                  type="button"
                  onClick={() => selectTool("oil-code")}
                  className="mt-4 inline-flex items-center gap-1.5 self-end text-[11px] text-[#24597a] hover:underline dark:text-[#7ab8c9]"
                >
                  Inspect synced buffer in oil.code
                  <ArrowRight aria-hidden="true" className="h-3 w-3" />
                </button>
              )}
            </div>
          </div>
        ) : null}

        {activeTool === "pi" ? (
          <div className="grid gap-5 font-mono text-xs md:grid-cols-12">
            <div className="space-y-2 md:col-span-6">
              {piExtensionsList.map((ext) => {
                const isOn = extensions[ext.id];
                return (
                  <button
                    key={ext.id}
                    type="button"
                    role="switch"
                    aria-checked={isOn}
                    onClick={() =>
                      setExtensions((prev) => ({
                        ...prev,
                        [ext.id]: !prev[ext.id],
                      }))
                    }
                    className={`flex w-full items-start justify-between gap-3 rounded-2xl border p-3 text-left transition-colors ${
                      isOn
                        ? "border-[#24597a]/60 bg-[#24597a]/8 dark:border-[#7ab8c9]/60 dark:bg-[#7ab8c9]/10"
                        : "border-slate-900/10 bg-[#f9f8f5] dark:border-white/10 dark:bg-[#0b1018]"
                    }`}
                  >
                    <div>
                      <p className="font-semibold text-slate-950 dark:text-white">
                        {ext.name}
                      </p>
                      <p className="mt-0.5 text-[11px] text-slate-500 dark:text-slate-400">
                        {ext.desc}
                      </p>
                    </div>
                    <span
                      className={`shrink-0 rounded-full px-2.5 py-0.5 text-[10px] font-semibold ${
                        isOn
                          ? "bg-[#24597a] text-white dark:bg-[#7ab8c9] dark:text-[#0b1018]"
                          : "bg-slate-200 text-slate-600 dark:bg-slate-800 dark:text-slate-400"
                      }`}
                    >
                      {isOn ? "ON" : "OFF"}
                    </span>
                  </button>
                );
              })}
            </div>

            <div className="flex flex-col justify-between rounded-2xl border border-slate-900/10 bg-[#f9f8f5] p-4 md:col-span-6 dark:border-white/10 dark:bg-[#0b1018]">
              <div className="space-y-2.5">
                <p className="border-b border-slate-900/10 pb-2 text-[11px] text-slate-500 dark:border-white/10 dark:text-slate-400">
                  pi session ({activeExtCount}/4 extensions active)
                </p>
                {extensions["ask-user"] ? (
                  <p className="rounded-xl border border-[#24597a]/25 bg-white p-3 text-slate-800 dark:border-[#7ab8c9]/25 dark:bg-[#131d2b] dark:text-slate-200">
                    ? Preserve existing cache headers on the updated route?
                    [Y/n]
                  </p>
                ) : null}
                {extensions["copy-code"] ? (
                  <p className="text-[#24597a] dark:text-[#7ab8c9]">
                    [y] copy-code shortcut ready on generated blocks
                  </p>
                ) : null}
                {extensions["interactive-review"] ? (
                  <p className="text-emerald-700 dark:text-emerald-300">
                    interactive-review :: [a] accept · [e] edit · [r] reject
                  </p>
                ) : null}
              </div>
              <p className="mt-4 border-t border-slate-900/10 pt-2.5 text-[11px] text-slate-500 dark:border-white/10 dark:text-slate-400">
                {extensions["vim-quit"]
                  ? "vim-quit enabled — :q / :wq ready"
                  : "standard exit (Ctrl+C)"}
              </p>
            </div>
          </div>
        ) : null}
      </div>
    </div>
  );
}
