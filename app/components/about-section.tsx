import { useEffect, useState } from "react";
import { publicProfile } from "~/content/profile";
import LinkHeader from "./link-header";
import { ProfileLink } from "./profile-link";
import ProfileSection from "./profile-section";

const craftAreas = [
  {
    index: "01",
    title: "Reviewable AI-assisted delivery",
    description:
      "Context engineering, spec-driven implementation, and human-in-the-loop guardrails so teams stay in control of the codebase.",
  },
  {
    index: "02",
    title: "Frontend platforms at scale",
    description:
      "React design systems for 100+ person programs, shared OAuth2 libraries, and single-spa microfrontends built for long-term ownership.",
  },
  {
    index: "03",
    title: "Keyboard-first developer tooling",
    description:
      "Open-source tools around Vim-style file buffers, multi-repo Git worktrees, and tmux coding-agent workflows.",
  },
  {
    index: "04",
    title: "People-first leadership",
    description:
      "Managing 5 direct reports through regular 1:1s, technical mentorship, and steady guidance through ambiguous projects.",
  },
] as const;

export default function AboutSection() {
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

  return (
    <ProfileSection>
      <div className="border-t border-[#161614]/12 pt-16 pb-20 md:pt-24 md:pb-28 dark:border-[#f2efe9]/12">
        <div className="grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <LinkHeader id="about">A little about me:</LinkHeader>
            <dl className="mt-8 space-y-3 border-t border-[#161614]/10 pt-5 font-mono text-xs text-[#5c5b55] dark:border-[#f2efe9]/10 dark:text-[#9a978e]">
              <div className="flex justify-between gap-4">
                <dt className="text-[#5c5b55]/70 dark:text-[#9a978e]/70">
                  Location
                </dt>
                <dd className="text-[#161614] dark:text-[#f2efe9]">
                  {publicProfile.location}
                </dd>
              </div>
              <div className="flex justify-between gap-4">
                <dt className="text-[#5c5b55]/70 dark:text-[#9a978e]/70">
                  Engineering
                </dt>
                <dd className="text-[#161614] dark:text-[#f2efe9]">
                  Since 2014
                </dd>
              </div>
              <div className="flex justify-between gap-4">
                <dt className="text-[#5c5b55]/70 dark:text-[#9a978e]/70">
                  Local time
                </dt>
                <dd className="tabular-nums text-[#161614] dark:text-[#f2efe9]">
                  {seattleTime ?? "Pacific Time"}
                </dd>
              </div>
            </dl>
          </div>

          <div className="lg:col-span-8">
            <p className="font-serif text-3xl leading-snug text-[#161614] sm:text-4xl dark:text-[#f2efe9]">
              Hi, I’m{" "}
              <span className="italic text-[#2b5c73] dark:text-[#7ab8c9]">
                {publicProfile.firstName}
              </span>
              . I work at{" "}
              <ProfileLink href={publicProfile.employer.url}>
                {publicProfile.employer.name}
              </ProfileLink>{" "}
              in {publicProfile.city} as a {publicProfile.jobTitle}.
            </p>

            <p className="mt-6 text-lg leading-relaxed text-[#5c5b55] dark:text-[#b5b2a8]">
              I focus on developer experience, frontend platforms, people
              leadership, and AI-assisted engineering workflows that help teams
              ship maintainable software without losing control of the work.
            </p>

            <div className="mt-12 grid gap-x-10 gap-y-8 border-t border-[#161614]/10 pt-8 sm:grid-cols-2 dark:border-[#f2efe9]/10">
              {craftAreas.map((area) => (
                <div key={area.index}>
                  <p className="font-mono text-[11px] text-[#2b5c73] dark:text-[#7ab8c9]">
                    {area.index}
                  </p>
                  <h3 className="mt-1.5 text-base font-semibold text-[#161614] dark:text-[#f2efe9]">
                    {area.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-[#5c5b55] dark:text-[#9a978e]">
                    {area.description}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </ProfileSection>
  );
}
