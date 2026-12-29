import { BookOpen, ExternalLink } from "lucide-react";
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
  };

  return (
    <ProfileSection>
      <div className="border-t border-[#161614]/12 pt-16 pb-20 md:pt-24 md:pb-28 dark:border-[#f2efe9]/12">
        <div className="grid items-end gap-6 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <LinkHeader id="projects">Featured projects</LinkHeader>
          </div>
          <p className="text-base leading-relaxed text-[#5c5b55] lg:col-span-7 dark:text-[#b5b2a8]">
            A few of the developer tools and experiments I&apos;ve been building
            around agent workflows, multi-repo coordination, and lower-friction
            product teams. Select any project to try its interactive specimen.
          </p>
        </div>

        <div className="mt-12 grid items-start gap-10 lg:grid-cols-12">
          <div className="divide-y divide-[#161614]/12 border-y border-[#161614]/12 lg:col-span-6 dark:divide-[#f2efe9]/12 dark:border-[#f2efe9]/12">
            {featuredProjects.map((project, index) => {
              const toolId = projectWorkbenchMap[project.title];
              const isSelected = toolId === activeTool;

              return (
                <motion.article
                  data-motion-entrance=""
                  key={project.title}
                  className={`py-7 transition-colors ${
                    isSelected
                      ? "border-l-2 border-l-[#2b5c73] pl-5 dark:border-l-[#7ab8c9]"
                      : "pl-0"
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
                  <div className="flex items-baseline justify-between gap-4">
                    <div>
                      <p className="font-mono text-[11px] text-[#5c5b55] dark:text-[#9a978e]">
                        {String(index + 1).padStart(2, "0")} ·{" "}
                        {project.category}
                      </p>
                      <h3 className="mt-1 font-serif text-3xl text-[#161614] dark:text-[#f2efe9]">
                        {project.title}
                      </h3>
                    </div>
                    {toolId ? (
                      <button
                        type="button"
                        onClick={() => inspectTool(project.title)}
                        className={`shrink-0 font-mono text-xs underline-offset-4 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2b5c73] ${
                          isSelected
                            ? "text-[#2b5c73] underline dark:text-[#7ab8c9]"
                            : "text-[#5c5b55] hover:text-[#161614] hover:underline dark:text-[#9a978e] dark:hover:text-[#f2efe9]"
                        }`}
                      >
                        {isSelected ? "Active specimen" : "Load specimen"}
                        <span className="sr-only"> for {project.title}</span>
                      </button>
                    ) : null}
                  </div>

                  <p className="mt-3 text-sm leading-relaxed text-[#5c5b55] sm:text-base dark:text-[#b5b2a8]">
                    {project.description}
                  </p>

                  <ul className="mt-3 ml-4 list-disc space-y-1.5 text-sm text-[#5c5b55] dark:text-[#9a978e]">
                    {project.highlights.map((highlight) => (
                      <li key={highlight}>{highlight}</li>
                    ))}
                  </ul>

                  <p className="mt-4 font-mono text-[11px] text-[#5c5b55]/85 dark:text-[#9a978e]/85">
                    {project.technologies.join(" · ")}
                  </p>

                  <div className="mt-4 flex flex-wrap gap-x-5 gap-y-2 text-sm">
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
                          <ExternalLink
                            aria-hidden="true"
                            className="h-3 w-3"
                          />
                        </span>
                      </ProfileLink>
                    ))}
                  </div>
                </motion.article>
              );
            })}
          </div>

          <div className="lg:sticky lg:top-24 lg:col-span-6">
            <DeveloperWorkbench
              activeTool={activeTool}
              onSelectTool={setActiveTool}
            />
          </div>
        </div>
      </div>
    </ProfileSection>
  );
}
