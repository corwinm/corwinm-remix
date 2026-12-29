import { useState } from "react";
import { Link } from "react-router";
import {
  type CareerRole,
  currentCareerRole,
  previousCareerRoles,
} from "~/content/career";
import LinkHeader from "./link-header";
import { ProfileLink } from "./profile-link";
import ProfileSection from "./profile-section";

type ImpactFilter = "all" | "leadership" | "architecture";

function classifyHighlight(highlight: string): Exclude<ImpactFilter, "all"> {
  const lower = highlight.toLowerCase();
  if (
    lower.includes("direct reports") ||
    lower.includes("ai ") ||
    lower.includes("ai-assisted") ||
    lower.includes("coaching") ||
    lower.includes("classes")
  ) {
    return "leadership";
  }
  return "architecture";
}

function Company({ role }: { role: CareerRole }) {
  if (role.company.url) {
    return (
      <ProfileLink href={role.company.url}>{role.company.name}</ProfileLink>
    );
  }

  return <span>{role.company.name}</span>;
}

const timelineEras = [
  {
    id: "dominos-pizza",
    label: "Domino's Pizza",
    years: "2009 – 2014",
    role: "General Manager · VBA tools spark",
    weight: "md:col-span-3",
  },
  {
    id: "intellicheck-mobilisa",
    label: "Intellicheck",
    years: "2014 – 2015",
    role: "Jr. Software Engineer",
    weight: "md:col-span-2",
  },
  {
    id: "slalom",
    label: "Slalom",
    years: "2015 – Present",
    role: "Senior Principal · 10+ yrs",
    weight: "md:col-span-7",
  },
] as const;

export default function ExperienceSection() {
  const [filter, setFilter] = useState<ImpactFilter>("all");
  const [focusedRoleId, setFocusedRoleId] = useState<string>("slalom");

  const visibleHighlights =
    filter === "all"
      ? currentCareerRole.homepage.highlights
      : currentCareerRole.homepage.highlights.filter(
          (highlight) => classifyHighlight(highlight) === filter,
        );

  const filterTabs: { id: ImpactFilter; label: string }[] = [
    {
      id: "all",
      label: `All (${currentCareerRole.homepage.highlights.length})`,
    },
    { id: "leadership", label: "Leadership & AI" },
    { id: "architecture", label: "Platforms & Delivery" },
  ];

  return (
    <ProfileSection>
      <div className="border-t border-slate-900/10 pt-14 pb-16 md:pt-20 md:pb-24 dark:border-white/10">
        <div className="grid items-end gap-4 md:grid-cols-12">
          <div className="md:col-span-5">
            <LinkHeader id="experience">My experience:</LinkHeader>
          </div>
          <div className="flex flex-wrap items-center justify-between gap-4 md:col-span-7">
            <p className="max-w-lg text-base leading-relaxed text-slate-600 dark:text-slate-300">
              From writing Domino&apos;s Pizza Excel/VBA tools that spread
              regionally to architecting enterprise frontend platforms and
              coaching teams on agentic engineering.
            </p>
            <div className="flex items-center gap-4 font-mono text-xs">
              <Link
                to="/resume"
                viewTransition
                className="text-[#24597a] underline underline-offset-4 hover:opacity-80 dark:text-[#7ab8c9]"
              >
                Web resume →
              </Link>
              <a
                href="/resume.pdf"
                download
                className="text-slate-600 underline underline-offset-4 hover:text-slate-950 dark:text-slate-400 dark:hover:text-white"
              >
                PDF ↓
              </a>
            </div>
          </div>
        </div>

        {/* Proportional Career Arc Strip */}
        <div className="mt-8 grid gap-2.5 md:grid-cols-12">
          {timelineEras.map((era) => {
            const active = era.id === focusedRoleId;
            return (
              <button
                key={era.id}
                type="button"
                onClick={() => setFocusedRoleId(era.id)}
                className={`${era.weight} rounded-2xl border px-4 py-3 text-left transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#24597a] ${
                  active
                    ? "border-[#24597a] bg-[#24597a] text-white dark:border-[#7ab8c9] dark:bg-[#13253b]"
                    : "border-slate-900/10 bg-white/80 text-slate-700 hover:border-[#24597a]/50 dark:border-white/10 dark:bg-[#101824]/80 dark:text-slate-300"
                }`}
              >
                <div className="flex items-baseline justify-between gap-2 font-mono text-[11px]">
                  <span className="font-semibold">{era.label}</span>
                  <span
                    className={active ? "text-[#f6cba0]" : "text-slate-400"}
                  >
                    {era.years}
                  </span>
                </div>
                <p
                  className={`mt-1 truncate text-xs ${
                    active
                      ? "text-slate-100/90"
                      : "text-slate-500 dark:text-slate-400"
                  }`}
                >
                  {era.role}
                </p>
              </button>
            );
          })}
        </div>

        {/* Current Role Featured Spread */}
        <article
          className={`mt-6 rounded-3xl border bg-white/90 p-6 transition-colors sm:p-8 dark:bg-[#101824]/90 ${
            focusedRoleId === currentCareerRole.id
              ? "border-[#24597a] shadow-md shadow-[#24597a]/10 dark:border-[#7ab8c9]"
              : "border-slate-900/10 dark:border-white/10"
          }`}
        >
          <div className="flex flex-wrap items-baseline justify-between gap-3">
            <div>
              <h3 className="font-serif text-3xl font-semibold text-slate-950 dark:text-white">
                {currentCareerRole.title}
              </h3>
              <p className="mt-1 text-base text-slate-600 dark:text-slate-300">
                <Company role={currentCareerRole} />
                {currentCareerRole.location
                  ? ` · ${currentCareerRole.location}`
                  : null}
              </p>
            </div>
            <p className="font-mono text-xs tabular-nums text-slate-500 dark:text-slate-400">
              {currentCareerRole.duration}
            </p>
          </div>

          <p className="mt-4 max-w-3xl text-base leading-relaxed text-slate-600 dark:text-slate-300">
            {currentCareerRole.homepage.summary}
          </p>

          <div
            role="tablist"
            aria-label="Filter Slalom highlights"
            className="mt-6 flex flex-wrap gap-5 border-b border-slate-900/10 font-mono text-xs dark:border-white/10"
          >
            {filterTabs.map((tab) => {
              const isSelected = tab.id === filter;
              return (
                <button
                  key={tab.id}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  onClick={() => setFilter(tab.id)}
                  className={`border-b-2 pb-2 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#24597a] ${
                    isSelected
                      ? "border-[#24597a] font-medium text-slate-950 dark:border-[#7ab8c9] dark:text-white"
                      : "border-transparent text-slate-500 hover:text-slate-900 dark:text-slate-400 dark:hover:text-white"
                  }`}
                >
                  {tab.label}
                </button>
              );
            })}
          </div>

          <ul className="mt-5 grid gap-3 text-sm leading-relaxed text-slate-600 md:grid-cols-2 dark:text-slate-300">
            {visibleHighlights.map((highlight) => (
              <li
                key={highlight}
                className="rounded-2xl border border-slate-900/8 bg-[#f9f8f5] p-3.5 dark:border-white/8 dark:bg-[#0b1018]"
              >
                {highlight}
              </li>
            ))}
          </ul>
        </article>

        {/* Earlier Roles — Side by side from md (opened foldable!) upward */}
        <div className="mt-5 grid gap-5 md:grid-cols-2">
          {previousCareerRoles.map((role) => (
            <article
              key={role.id}
              className={`rounded-3xl border bg-white/85 p-6 transition-colors dark:bg-[#101824]/85 ${
                focusedRoleId === role.id
                  ? "border-[#24597a] shadow-md shadow-[#24597a]/10 dark:border-[#7ab8c9]"
                  : "border-slate-900/10 dark:border-white/10"
              }`}
            >
              <div className="flex flex-wrap items-baseline justify-between gap-2">
                <div>
                  <h3 className="font-serif text-2xl font-semibold text-slate-950 dark:text-white">
                    {role.title}
                  </h3>
                  <p className="mt-0.5 text-sm text-slate-600 dark:text-slate-300">
                    <Company role={role} />
                    {role.location ? ` · ${role.location}` : null}
                  </p>
                </div>
                <p className="font-mono text-xs tabular-nums text-slate-500 dark:text-slate-400">
                  {role.duration}
                </p>
              </div>

              <p className="mt-3 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
                {role.homepage.summary}
              </p>

              <ul className="mt-3 ml-4 list-disc space-y-1.5 text-sm text-slate-600 dark:text-slate-400">
                {role.homepage.highlights.map((highlight) => (
                  <li key={highlight}>{highlight}</li>
                ))}
              </ul>
            </article>
          ))}
        </div>
      </div>
    </ProfileSection>
  );
}
