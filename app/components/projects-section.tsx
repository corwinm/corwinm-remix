import { BookOpen, ExternalLink, Play } from "lucide-react";
import { motion, useReducedMotion } from "motion/react";
import { useState } from "react";
import { featuredProjects } from "~/content/projects";
import DeveloperWorkbench from "./developer-workbench";
import LinkHeader from "./link-header";
import { ProfileLink, ProfileRouterLink } from "./profile-link";
import ProfileSection from "./profile-section";
import { type WorkbenchToolId } from "./vim-statusline";

const projectWorkbenchMap: Record<string, WorkbenchToolId> = {
  "oil.code": "oil-code",
  Arashi: "arashi",
  "coding-agents-tmux": "tmux",
  "pi-extensions": "pi",
};

export default function ProjectsSection() {
  const shouldReduceMotion = useReducedMotion();
  const [activeTool, setActiveTool] = useState<WorkbenchToolId>("oil-code");

  const inspectTool = (title: string) => {
    const toolId = projectWorkbenchMap[title];
    if (!toolId) return;
    setActiveTool(toolId);
    document
      .getElementById("workbench")
      ?.scrollIntoView({ behavior: shouldReduceMotion ? "auto" : "smooth" });
  };

  return (
    <ProfileSection>
      <div className="border-t border-slate-900/10 pt-14 pb-16 md:pt-20 md:pb-24 dark:border-white/10">
        <div className="grid items-end gap-4 md:grid-cols-12">
          <div className="md:col-span-5">
            <LinkHeader id="projects">Featured projects</LinkHeader>
          </div>
          <p className="text-base leading-relaxed text-slate-600 md:col-span-7 dark:text-slate-300">
            Four open-source tools built as one cohesive workflow around
            multi-repo worktrees, terminal coding agents, and keyboard-first
            file editing. Try them together below.
          </p>
        </div>

        <div className="mt-8">
          <DeveloperWorkbench
            activeTool={activeTool}
            onSelectTool={setActiveTool}
          />
        </div>

        {/* Balanced 2x2 from md (768px — opened foldable!) upward */}
        <div className="mt-8 grid gap-5 md:grid-cols-2">
          {featuredProjects.map((project, index) => {
            const toolId = projectWorkbenchMap[project.title];
            const isSelected = toolId === activeTool;

            return (
              <motion.article
                data-motion-entrance=""
                key={project.title}
                className={`flex h-full flex-col rounded-3xl border bg-white/90 p-6 transition-colors dark:bg-[#101824]/90 ${
                  isSelected
                    ? "border-[#24597a] shadow-md shadow-[#24597a]/10 dark:border-[#7ab8c9]"
                    : "border-slate-900/10 hover:border-slate-900/25 dark:border-white/10 dark:hover:border-white/25"
                }`}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={
                  shouldReduceMotion
                    ? { duration: 0 }
                    : { duration: 0.45, delay: index * 0.06 }
                }
                viewport={{ once: true, margin: "-80px" }}
              >
                <div className="flex items-start justify-between gap-3">
                  <div>
                    <p className="font-mono text-[11px] text-[#24597a] dark:text-[#7ab8c9]">
                      {project.category}
                    </p>
                    <h3 className="mt-1 font-serif text-2xl font-semibold text-slate-950 dark:text-white">
                      {project.title}
                    </h3>
                  </div>
                  {toolId ? (
                    <button
                      type="button"
                      onClick={() => inspectTool(project.title)}
                      className={`inline-flex shrink-0 items-center gap-1.5 rounded-full border px-3 py-1 font-mono text-[11px] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#24597a] ${
                        isSelected
                          ? "border-[#24597a] bg-[#24597a] text-white dark:border-[#7ab8c9] dark:bg-[#7ab8c9] dark:text-[#0b1018]"
                          : "border-slate-900/15 text-slate-600 hover:border-[#24597a] hover:text-[#24597a] dark:border-white/15 dark:text-slate-300 dark:hover:border-[#7ab8c9] dark:hover:text-[#7ab8c9]"
                      }`}
                    >
                      <Play aria-hidden="true" className="h-2.5 w-2.5" />
                      <span>{isSelected ? "Active" : "Focus"}</span>
                      <span className="sr-only"> for {project.title}</span>
                    </button>
                  ) : null}
                </div>

                <p className="mt-3 text-sm leading-relaxed text-slate-600 sm:text-base dark:text-slate-300">
                  {project.description}
                </p>

                <ul className="mt-3 ml-4 list-disc space-y-1.5 text-sm text-slate-600 dark:text-slate-400">
                  {project.highlights.map((highlight) => (
                    <li key={highlight}>{highlight}</li>
                  ))}
                </ul>

                <p className="mt-4 font-mono text-[11px] text-slate-500 dark:text-slate-400">
                  {project.technologies.join(" · ")}
                </p>

                <div className="mt-auto flex flex-wrap gap-x-5 gap-y-2 border-t border-slate-900/8 pt-4 text-sm dark:border-white/8">
                  {project.storyHref ? (
                    <ProfileRouterLink href={project.storyHref}>
                      <span className="inline-flex items-center gap-1">
                        Read the story
                        <span className="sr-only"> for {project.title}</span>
                        <BookOpen aria-hidden="true" className="h-3 w-3" />
                      </span>
                    </ProfileRouterLink>
                  ) : null}
                  {project.links.map((link) => (
                    <ProfileLink href={link.href} key={link.href}>
                      <span className="inline-flex items-center gap-1">
                        {link.label}
                        <span className="sr-only"> for {project.title}</span>
                        <ExternalLink aria-hidden="true" className="h-3 w-3" />
                      </span>
                    </ProfileLink>
                  ))}
                </div>
              </motion.article>
            );
          })}
        </div>
      </div>
    </ProfileSection>
  );
}
