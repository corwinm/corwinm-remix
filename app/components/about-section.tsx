import { useState } from "react";
import { publicProfile } from "~/content/profile";
import LinkHeader from "./link-header";
import { useSeattleClock } from "./pnw-horizon";
import { ProfileLink } from "./profile-link";
import ProfileSection from "./profile-section";

const craftAreas = [
  {
    id: "ai",
    index: "01",
    title: "Reviewable AI-assisted delivery",
    description:
      "Context engineering, spec-driven implementation, and human-in-the-loop guardrails so teams ship faster without losing control.",
    proof: "Classes, coaching & team workflow guardrails",
  },
  {
    id: "platforms",
    index: "02",
    title: "Frontend platforms at scale",
    description:
      "React design systems for 100+ person programs, shared OAuth2 libraries, and single-spa microfrontends built for long-term ownership.",
    proof: "Multi-team enterprise web architecture",
  },
  {
    id: "tooling",
    index: "03",
    title: "Keyboard-first developer tooling",
    description:
      "Open-source utilities around Vim-style file buffers, multi-repo Git worktrees, and tmux coding-agent workflows.",
    proof: "oil.code · Arashi · coding-agents-tmux · pi",
  },
  {
    id: "leadership",
    index: "04",
    title: "People-first leadership",
    description:
      "Managing 5 direct reports through regular 1:1s, technical mentorship, and steady guidance through high-ambiguity programs.",
    proof: "5 direct reports & cross-functional teams",
  },
] as const;

export default function AboutSection() {
  const [selectedId, setSelectedId] = useState<
    (typeof craftAreas)[number]["id"]
  >(craftAreas[0].id);
  const seattleTime = useSeattleClock();

  return (
    <ProfileSection>
      <div className="py-12 md:py-16">
        <div className="grid gap-10 md:grid-cols-12 md:gap-8 lg:gap-12">
          <div className="md:col-span-5">
            <LinkHeader id="about">A little about me:</LinkHeader>

            <p className="mt-5 font-serif text-2xl leading-snug font-medium text-slate-950 sm:text-3xl dark:text-white">
              Hi, I’m{" "}
              <span className="italic text-[#24597a] dark:text-[#7ab8c9]">
                {publicProfile.firstName}
              </span>
              . I work at{" "}
              <ProfileLink href={publicProfile.employer.url}>
                {publicProfile.employer.name}
              </ProfileLink>{" "}
              in {publicProfile.city} as a {publicProfile.jobTitle}.
            </p>

            <p className="mt-4 text-base leading-relaxed text-slate-600 dark:text-slate-300">
              I focus on developer experience, frontend platforms, people
              leadership, and AI-assisted engineering workflows that help teams
              ship maintainable software without losing control of the work.
            </p>

            <dl className="mt-7 grid grid-cols-3 gap-3 border-t border-slate-900/10 pt-5 font-mono text-xs dark:border-white/10">
              <div>
                <dt className="text-[10px] uppercase tracking-wider text-slate-500 dark:text-slate-400">
                  Based in
                </dt>
                <dd className="mt-1 text-slate-900 dark:text-slate-100">
                  {publicProfile.location}
                </dd>
              </div>
              <div>
                <dt className="text-[10px] uppercase tracking-wider text-slate-500 dark:text-slate-400">
                  Shipping
                </dt>
                <dd className="mt-1 text-slate-900 dark:text-slate-100">
                  Since 2014
                </dd>
              </div>
              <div>
                <dt className="text-[10px] uppercase tracking-wider text-slate-500 dark:text-slate-400">
                  Seattle
                </dt>
                <dd className="mt-1 tabular-nums text-slate-900 dark:text-slate-100">
                  {seattleTime ?? "Pacific Time"}
                </dd>
              </div>
            </dl>
          </div>

          <div className="grid gap-3.5 sm:grid-cols-2 md:col-span-7">
            {craftAreas.map((area) => {
              const isSelected = area.id === selectedId;
              return (
                <button
                  key={area.id}
                  type="button"
                  onClick={() => setSelectedId(area.id)}
                  aria-pressed={isSelected}
                  className={`flex flex-col justify-between rounded-3xl border p-5 text-left transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#24597a] ${
                    isSelected
                      ? "border-[#24597a] bg-[#24597a] text-white shadow-lg shadow-[#24597a]/15 dark:border-[#7ab8c9] dark:bg-[#13253b] dark:text-white"
                      : "border-slate-900/10 bg-white/85 text-slate-900 hover:border-[#24597a]/50 dark:border-white/10 dark:bg-[#101824]/85 dark:text-slate-100 dark:hover:border-[#7ab8c9]/50"
                  }`}
                >
                  <div>
                    <p
                      className={`font-mono text-xs ${
                        isSelected
                          ? "text-[#f6cba0]"
                          : "text-[#24597a] dark:text-[#7ab8c9]"
                      }`}
                    >
                      {area.index}
                    </p>
                    <h3 className="mt-2 font-serif text-xl font-semibold">
                      {area.title}
                    </h3>
                    <p
                      className={`mt-2 text-sm leading-relaxed ${
                        isSelected
                          ? "text-slate-100/90"
                          : "text-slate-600 dark:text-slate-300"
                      }`}
                    >
                      {area.description}
                    </p>
                  </div>
                  <p
                    className={`mt-4 border-t pt-3 font-mono text-[11px] ${
                      isSelected
                        ? "border-white/15 text-[#f6cba0]"
                        : "border-slate-900/8 text-slate-500 dark:border-white/8 dark:text-slate-400"
                    }`}
                  >
                    {area.proof}
                  </p>
                </button>
              );
            })}
          </div>
        </div>
      </div>
    </ProfileSection>
  );
}
