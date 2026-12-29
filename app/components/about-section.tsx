import {
  Briefcase,
  Clock,
  Compass,
  Cpu,
  Keyboard,
  Layers,
  MapPin,
  Users,
} from "lucide-react";
import { useEffect, useState } from "react";
import { publicProfile } from "~/content/profile";
import LinkHeader from "./link-header";
import { ProfileLink } from "./profile-link";
import ProfileSection from "./profile-section";

const principles = [
  {
    id: "ai-workflows",
    code: "01",
    title: "Reviewable AI-assisted delivery",
    summary:
      "Context engineering, spec-driven implementation, and human-in-the-loop guardrails so teams move faster without surrendering comprehension.",
    metric: "Classes, coaching & practical guardrails",
    icon: Cpu,
  },
  {
    id: "platforms",
    code: "02",
    title: "Frontend platforms built for scale",
    summary:
      "Design systems, shared OAuth2 libraries, and microfrontend architectures designed for multi-team adoption and long-term ownership.",
    metric: "100+ person enterprise programs",
    icon: Layers,
  },
  {
    id: "ergonomics",
    code: "03",
    title: "Keyboard-first developer tooling",
    summary:
      "Low-friction editors, multi-repo Git worktrees, and tmux agent cockpits that keep engineers focused in flow rather than fighting setup.",
    metric: "oil.code · Arashi · tmux · pi",
    icon: Keyboard,
  },
  {
    id: "leadership",
    code: "04",
    title: "People-first technical leadership",
    summary:
      "Consistent 1:1s, candid mentorship, and steady guidance through ambiguous client programs so engineers grow while shipping great software.",
    metric: "5 direct reports mentored",
    icon: Users,
  },
] as const;

export default function AboutSection() {
  const [activeId, setActiveId] = useState<(typeof principles)[number]["id"]>(
    principles[0].id,
  );
  const [seattleTime, setSeattleTime] = useState<string | null>(null);

  useEffect(() => {
    const formatter = new Intl.DateTimeFormat("en-US", {
      timeZone: "America/Los_Angeles",
      hour: "numeric",
      minute: "2-digit",
      timeZoneName: "short",
    });

    const update = () => setSeattleTime(formatter.format(new Date()));
    update();
    const timer = window.setInterval(update, 30_000);
    return () => window.clearInterval(timer);
  }, []);

  const activePrinciple =
    principles.find((item) => item.id === activeId) ?? principles[0];

  return (
    <ProfileSection>
      <LinkHeader id="about" eyebrow="01 / Profile & Craft">
        A little about me:
      </LinkHeader>

      <div className="mt-12 grid gap-6 lg:grid-cols-12">
        <div className="observatory-card flex flex-col justify-between rounded-3xl border border-slate-200/90 bg-white/80 p-7 backdrop-blur-xl sm:p-9 lg:col-span-7 dark:border-slate-800/90 dark:bg-slate-900/60">
          <div>
            <div className="mb-6 flex flex-wrap items-center gap-2 font-mono text-xs text-slate-500 dark:text-slate-400">
              <span className="inline-flex items-center gap-1.5 rounded-full border border-slate-200 bg-slate-50 px-3 py-1 dark:border-slate-700/80 dark:bg-slate-800/70">
                <MapPin
                  aria-hidden="true"
                  className="h-3.5 w-3.5 text-indigo-500 dark:text-indigo-300"
                />
                <span>{publicProfile.location}</span>
              </span>
              <span className="inline-flex items-center gap-1.5 rounded-full border border-slate-200 bg-slate-50 px-3 py-1 dark:border-slate-700/80 dark:bg-slate-800/70">
                <Briefcase
                  aria-hidden="true"
                  className="h-3.5 w-3.5 text-sky-500 dark:text-sky-300"
                />
                <span>Since 2014</span>
              </span>
              <span className="inline-flex items-center gap-1.5 rounded-full border border-slate-200 bg-slate-50 px-3 py-1 dark:border-slate-700/80 dark:bg-slate-800/70">
                <Clock
                  aria-hidden="true"
                  className="h-3.5 w-3.5 text-teal-500 dark:text-teal-300"
                />
                <span>{seattleTime ?? "Pacific Time"}</span>
              </span>
            </div>

            <p className="font-display text-3xl font-bold tracking-tight text-slate-950 sm:text-4xl dark:text-white">
              Hi, I’m{" "}
              <span className="bg-linear-to-r from-indigo-600 to-sky-500 bg-clip-text text-transparent dark:from-indigo-300 dark:to-sky-300">
                {publicProfile.firstName}
              </span>
              .
            </p>

            <p className="mt-4 text-lg leading-relaxed text-slate-800 sm:text-xl dark:text-slate-200">
              I work at{" "}
              <ProfileLink href={publicProfile.employer.url}>
                {publicProfile.employer.name}
              </ProfileLink>{" "}
              in {publicProfile.city} as a {publicProfile.jobTitle}.
            </p>

            <p className="mt-4 text-base leading-relaxed text-slate-600 sm:text-lg dark:text-slate-300">
              I focus on developer experience, frontend platforms, people
              leadership, and AI-assisted engineering workflows that help teams
              ship maintainable software without losing control of the work.
            </p>
          </div>

          <div className="mt-8 grid grid-cols-2 gap-3 border-t border-slate-200/80 pt-6 sm:grid-cols-3 dark:border-slate-800">
            <div>
              <p className="font-mono text-[11px] uppercase tracking-wider text-slate-400 dark:text-slate-500">
                Current Focus
              </p>
              <p className="mt-1 text-sm font-semibold text-slate-900 dark:text-slate-100">
                Agentic Workflows
              </p>
            </div>
            <div>
              <p className="font-mono text-[11px] uppercase tracking-wider text-slate-400 dark:text-slate-500">
                People Leadership
              </p>
              <p className="mt-1 text-sm font-semibold text-slate-900 dark:text-slate-100">
                5 Direct Reports
              </p>
            </div>
            <div className="col-span-2 sm:col-span-1">
              <p className="font-mono text-[11px] uppercase tracking-wider text-slate-400 dark:text-slate-500">
                Origin Story
              </p>
              <p className="mt-1 text-sm font-semibold text-slate-900 dark:text-slate-100">
                Domino’s VBA → Principal
              </p>
            </div>
          </div>
        </div>

        <div className="observatory-card flex flex-col justify-between rounded-3xl border border-slate-200/90 bg-white/80 p-6 backdrop-blur-xl sm:p-7 lg:col-span-5 dark:border-slate-800/90 dark:bg-slate-900/60">
          <div>
            <div className="mb-4 flex items-center justify-between">
              <p className="inline-flex items-center gap-2 font-mono text-xs font-medium uppercase tracking-wider text-indigo-600 dark:text-indigo-300">
                <Compass aria-hidden="true" className="h-3.5 w-3.5" />
                Working Principles
              </p>
              <span className="font-mono text-[11px] text-slate-400 dark:text-slate-500">
                {activePrinciple.code} / 04
              </span>
            </div>

            <div
              className="grid gap-2"
              role="tablist"
              aria-label="Working principles"
            >
              {principles.map((item) => {
                const Icon = item.icon;
                const isSelected = item.id === activePrinciple.id;
                return (
                  <button
                    key={item.id}
                    type="button"
                    role="tab"
                    aria-selected={isSelected}
                    onClick={() => setActiveId(item.id)}
                    className={`group flex w-full items-center justify-between gap-3 rounded-2xl border px-4 py-3 text-left transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500 ${
                      isSelected
                        ? "border-indigo-400/80 bg-indigo-50/90 text-slate-950 shadow-xs dark:border-indigo-400/60 dark:bg-indigo-500/15 dark:text-white"
                        : "border-slate-200/80 bg-slate-50/60 text-slate-600 hover:border-slate-300 hover:bg-white dark:border-slate-800/80 dark:bg-slate-950/40 dark:text-slate-300 dark:hover:border-slate-700 dark:hover:bg-slate-900/70"
                    }`}
                  >
                    <span className="flex items-center gap-3">
                      <span
                        className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-xl transition-colors ${
                          isSelected
                            ? "bg-indigo-600 text-white dark:bg-indigo-400 dark:text-slate-950"
                            : "bg-slate-200/80 text-slate-600 dark:bg-slate-800 dark:text-slate-400"
                        }`}
                      >
                        <Icon aria-hidden="true" className="h-4 w-4" />
                      </span>
                      <span className="text-sm font-semibold">
                        {item.title}
                      </span>
                    </span>
                    <span className="font-mono text-xs text-slate-400 dark:text-slate-500">
                      {item.code}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>

          <div
            role="tabpanel"
            className="mt-5 rounded-2xl border border-slate-200/80 bg-slate-50/90 p-4 dark:border-slate-800 dark:bg-slate-950/70"
          >
            <p className="text-sm leading-relaxed text-slate-700 dark:text-slate-300">
              {activePrinciple.summary}
            </p>
            <p className="mt-3 font-mono text-xs text-indigo-600 dark:text-indigo-300">
              → {activePrinciple.metric}
            </p>
          </div>
        </div>
      </div>
    </ProfileSection>
  );
}
