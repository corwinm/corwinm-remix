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

function FeaturedRoleRow({ role }: { role: CareerRole }) {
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
    <article className="py-8 first:pt-0">
      <div className="flex flex-wrap items-baseline justify-between gap-2">
        <div>
          <h3 className="font-serif text-3xl text-[#161614] dark:text-[#f2efe9]">
            {role.title}
          </h3>
          <p className="mt-1 text-base text-[#5c5b55] dark:text-[#b5b2a8]">
            <Company role={role} />
            {role.location ? ` · ${role.location}` : null}
          </p>
        </div>
        <p className="font-mono text-xs tabular-nums text-[#5c5b55] dark:text-[#9a978e]">
          {role.duration}
        </p>
      </div>

      <p className="mt-4 text-base leading-relaxed text-[#5c5b55] dark:text-[#b5b2a8]">
        {role.homepage.summary}
      </p>

      <div
        role="tablist"
        aria-label="Filter Slalom highlights"
        className="mt-6 flex flex-wrap gap-5 border-b border-[#161614]/10 font-mono text-xs dark:border-[#f2efe9]/10"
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
              className={`border-b-2 pb-2 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2b5c73] ${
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

      <ul className="mt-5 ml-4 list-disc space-y-2.5 text-sm leading-relaxed text-[#5c5b55] dark:text-[#b5b2a8]">
        {visibleHighlights.map((highlight) => (
          <li key={highlight}>{highlight}</li>
        ))}
      </ul>
    </article>
  );
}

function PreviousRoleRow({ role }: { role: CareerRole }) {
  return (
    <article className="py-8">
      <div className="flex flex-wrap items-baseline justify-between gap-2">
        <div>
          <h3 className="font-serif text-2xl text-[#161614] sm:text-3xl dark:text-[#f2efe9]">
            {role.title}
          </h3>
          <p className="mt-1 text-base text-[#5c5b55] dark:text-[#b5b2a8]">
            <Company role={role} />
            {role.location ? ` · ${role.location}` : null}
          </p>
        </div>
        <p className="font-mono text-xs tabular-nums text-[#5c5b55] dark:text-[#9a978e]">
          {role.duration}
        </p>
      </div>

      <p className="mt-4 text-base leading-relaxed text-[#5c5b55] dark:text-[#b5b2a8]">
        {role.homepage.summary}
      </p>

      <ul className="mt-4 ml-4 list-disc space-y-2 text-sm leading-relaxed text-[#5c5b55] dark:text-[#9a978e]">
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
      <div className="border-t border-[#161614]/12 pt-16 pb-20 md:pt-24 md:pb-28 dark:border-[#f2efe9]/12">
        <div className="grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <LinkHeader id="experience">My experience:</LinkHeader>
            <p className="mt-5 text-sm leading-relaxed text-[#5c5b55] dark:text-[#9a978e]">
              From writing Domino&apos;s Pizza Excel/VBA tools that spread
              across the region to architecting enterprise frontend platforms
              and coaching teams on agentic engineering.
            </p>
            <div className="mt-8 flex flex-col items-start gap-2.5 border-t border-[#161614]/10 pt-5 font-mono text-xs dark:border-[#f2efe9]/10">
              <Link
                to="/resume"
                viewTransition
                className="text-[#2b5c73] underline-offset-4 hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2b5c73] dark:text-[#7ab8c9]"
              >
                View full web resume →
              </Link>
              <a
                href="/resume.pdf"
                download
                className="text-[#5c5b55] underline-offset-4 hover:text-[#161614] hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2b5c73] dark:text-[#9a978e] dark:hover:text-[#f2efe9]"
              >
                Download resume PDF ↓
              </a>
            </div>
          </div>

          <div className="divide-y divide-[#161614]/12 lg:col-span-8 dark:divide-[#f2efe9]/12">
            <FeaturedRoleRow role={currentCareerRole} />
            {previousCareerRoles.map((role) => (
              <PreviousRoleRow key={role.id} role={role} />
            ))}
          </div>
        </div>
      </div>
    </ProfileSection>
  );
}
