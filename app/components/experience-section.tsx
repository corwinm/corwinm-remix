import { ArrowUpRight, Download, FileText, Sparkles } from "lucide-react";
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

function FeaturedExperienceCard({ role }: { role: CareerRole }) {
  const [filter, setFilter] = useState<ImpactFilter>("all");

  const visibleHighlights =
    filter === "all"
      ? role.homepage.highlights
      : role.homepage.highlights.filter(
          (highlight) => classifyHighlight(highlight) === filter,
        );

  const filterTabs: { id: ImpactFilter; label: string }[] = [
    { id: "all", label: `All (${role.homepage.highlights.length})` },
    { id: "leadership", label: "Leadership & AI" },
    { id: "architecture", label: "Platforms & Delivery" },
  ];

  return (
    <article className="observatory-card relative overflow-hidden rounded-3xl border border-slate-200/90 bg-white/85 p-7 backdrop-blur-xl sm:p-9 dark:border-slate-800/90 dark:bg-slate-900/60">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-1 bg-gradient-to-r from-indigo-500 via-sky-400 to-teal-400"
      />

      <div className="flex flex-col gap-4 md:flex-row md:items-start md:justify-between">
        <div>
          <p className="inline-flex items-center gap-2 font-mono text-xs font-medium uppercase tracking-wider text-indigo-600 dark:text-indigo-300">
            <span
              aria-hidden="true"
              className="h-2 w-2 rounded-full bg-emerald-500"
            />
            Current role · Chapter 03
          </p>
          <h3 className="mt-2 font-display text-3xl font-bold tracking-tight text-slate-950 dark:text-white">
            {role.title}
          </h3>
          <p className="mt-1.5 text-lg text-slate-700 dark:text-slate-300">
            <Company role={role} />
            {role.location ? (
              <span className="text-slate-400 dark:text-slate-500">
                {" "}
                · {role.location}
              </span>
            ) : null}
          </p>
        </div>
        <p className="shrink-0 self-start rounded-full border border-slate-200 bg-slate-50 px-4 py-1.5 font-mono text-xs text-slate-600 dark:border-slate-700/80 dark:bg-slate-800/80 dark:text-slate-300">
          {role.duration}
        </p>
      </div>

      <p className="mt-6 max-w-3xl text-base leading-relaxed text-slate-700 sm:text-lg dark:text-slate-300">
        {role.homepage.summary}
      </p>

      <div className="mt-7">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <p className="font-mono text-xs font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400">
            Selected impact
          </p>
          <div
            role="tablist"
            aria-label="Filter Slalom highlights"
            className="flex flex-wrap gap-1.5"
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
                  className={`rounded-full px-3 py-1 font-mono text-xs transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500 ${
                    isSelected
                      ? "bg-indigo-600 text-white dark:bg-indigo-400 dark:text-slate-950"
                      : "border border-slate-200 bg-slate-50 text-slate-600 hover:border-indigo-300 hover:text-indigo-700 dark:border-slate-700/80 dark:bg-slate-800/60 dark:text-slate-300 dark:hover:border-indigo-400/50"
                  }`}
                >
                  {tab.label}
                </button>
              );
            })}
          </div>
        </div>

        <ul className="mt-4 grid gap-3 sm:grid-cols-2">
          {visibleHighlights.map((highlight) => (
            <li
              key={highlight}
              className="flex items-start gap-2.5 rounded-2xl border border-slate-200/75 bg-slate-50/75 p-4 text-sm leading-relaxed text-slate-700 dark:border-slate-800/90 dark:bg-slate-950/50 dark:text-slate-300"
            >
              <Sparkles
                aria-hidden="true"
                className="mt-0.5 h-3.5 w-3.5 shrink-0 text-indigo-500 dark:text-indigo-300"
              />
              <span>{highlight}</span>
            </li>
          ))}
        </ul>
      </div>

      <div className="mt-7 flex flex-wrap items-center gap-3 border-t border-slate-200/80 pt-5 dark:border-slate-800">
        <Link
          to="/resume"
          viewTransition
          className="inline-flex items-center gap-1.5 rounded-full border border-slate-300 bg-white px-4 py-2 text-sm font-semibold text-slate-900 transition-colors hover:border-indigo-400 hover:text-indigo-600 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-100 dark:hover:border-indigo-400 dark:hover:text-indigo-300"
        >
          <FileText aria-hidden="true" className="h-4 w-4" />
          <span>View interactive resume</span>
          <ArrowUpRight aria-hidden="true" className="h-3.5 w-3.5" />
        </Link>
        <a
          href="/resume.pdf"
          download
          className="inline-flex items-center gap-1.5 rounded-full px-4 py-2 font-mono text-xs font-medium text-slate-600 transition-colors hover:bg-slate-100 hover:text-slate-950 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500 dark:text-slate-400 dark:hover:bg-slate-800/80 dark:hover:text-slate-100"
        >
          <Download aria-hidden="true" className="h-3.5 w-3.5" />
          <span>Download PDF</span>
        </a>
      </div>
    </article>
  );
}

function ExperienceCard({
  role,
  chapter,
}: {
  role: CareerRole;
  chapter: string;
}) {
  return (
    <article className="observatory-card flex h-full flex-col rounded-3xl border border-slate-200/90 bg-white/75 p-6 backdrop-blur-xl sm:p-7 dark:border-slate-800/90 dark:bg-slate-900/45">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
        <div>
          <p className="font-mono text-[11px] uppercase tracking-wider text-indigo-600 dark:text-indigo-300">
            {chapter}
          </p>
          <h3 className="mt-1.5 font-display text-2xl font-bold tracking-tight text-slate-950 dark:text-white">
            {role.title}
          </h3>
          <p className="mt-1 text-slate-700 dark:text-slate-300">
            <Company role={role} />
            {role.location ? (
              <span className="text-slate-400 dark:text-slate-500">
                {" "}
                · {role.location}
              </span>
            ) : null}
          </p>
        </div>
        <p className="shrink-0 font-mono text-xs text-slate-500 dark:text-slate-400">
          {role.duration}
        </p>
      </div>

      <p className="mt-4 text-slate-700 dark:text-slate-300">
        {role.homepage.summary}
      </p>

      <ul className="mt-4 ml-5 list-disc space-y-2 text-sm text-slate-600 dark:text-slate-400">
        {role.homepage.highlights.map((highlight) => (
          <li key={highlight}>{highlight}</li>
        ))}
      </ul>
    </article>
  );
}

export default function ExperienceSection() {
  return (
    <ProfileSection>
      <LinkHeader id="experience" eyebrow="03 / Career Trajectory">
        My experience:
      </LinkHeader>
      <p className="mx-auto mt-5 max-w-3xl text-center text-base leading-relaxed text-slate-600 sm:text-lg dark:text-slate-400">
        From writing Domino&apos;s Pizza Excel/VBA tools that spread regionally
        to architecting enterprise frontend platforms and coaching teams on
        agentic engineering.
      </p>

      <div className="mt-12 space-y-8">
        <FeaturedExperienceCard role={currentCareerRole} />

        <div>
          <div className="mb-4 flex items-center gap-3">
            <p className="font-mono text-xs font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400">
              Earlier chapters · 2009 – 2015
            </p>
            <div
              aria-hidden="true"
              className="h-px flex-1 bg-slate-200 dark:bg-slate-800"
            />
          </div>
          <div className="grid gap-6 md:grid-cols-2">
            {previousCareerRoles.map((role, index) => (
              <ExperienceCard
                key={role.id}
                role={role}
                chapter={index === 0 ? "Chapter 02" : "Chapter 01 · Origin"}
              />
            ))}
          </div>
        </div>
      </div>
    </ProfileSection>
  );
}
