import { BookOpen, ExternalLink, FolderGit2, Play } from "lucide-react";
import { motion, useReducedMotion } from "motion/react";
import { featuredProjects } from "~/content/projects";
import {
  dispatchWorkbenchSelect,
  type WorkbenchToolId,
} from "./command-palette";
import DeveloperWorkbench from "./developer-workbench";
import LinkHeader from "./link-header";
import { ProfileLink, ProfileRouterLink } from "./profile-link";
import ProfileSection from "./profile-section";

const projectWorkbenchMap: Record<string, WorkbenchToolId> = {
  "oil.code": "oil-code",
  Arashi: "arashi",
  "coding-agents-tmux": "tmux",
  "pi-extensions": "pi",
};

export default function ProjectsSection() {
  const shouldReduceMotion = useReducedMotion();

  const launchTool = (title: string) => {
    const toolId = projectWorkbenchMap[title];
    if (!toolId) return;
    dispatchWorkbenchSelect(toolId);
    document
      .getElementById("workbench")
      ?.scrollIntoView({ behavior: shouldReduceMotion ? "auto" : "smooth" });
  };

  return (
    <ProfileSection>
      <LinkHeader
        id="projects"
        eyebrow="02 / Open Source & Interactive Sandbox"
      >
        Featured projects
      </LinkHeader>
      <p className="mx-auto mt-5 max-w-3xl text-center text-base leading-relaxed text-slate-600 sm:text-lg dark:text-slate-400">
        A few of the developer tools and experiments I&apos;ve been building
        around agent workflows, multi-repo coordination, and lower-friction
        product teams. Try any of them interactively right here in the browser.
      </p>

      <DeveloperWorkbench />

      <div className="mt-10 grid gap-6 md:grid-cols-2">
        {featuredProjects.map((project, index) => (
          <motion.article
            data-motion-entrance=""
            key={project.title}
            className="observatory-card group relative flex h-full flex-col overflow-hidden rounded-3xl border border-slate-200/90 bg-white/80 p-6 backdrop-blur-xl transition-colors hover:border-indigo-300/80 sm:p-7 dark:border-slate-800/90 dark:bg-slate-900/55 dark:hover:border-indigo-400/40"
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={
              shouldReduceMotion
                ? { duration: 0 }
                : { duration: 0.45, delay: index * 0.08 }
            }
            viewport={{ once: true, margin: "-80px" }}
          >
            <div className="flex items-start justify-between gap-4">
              <div>
                <p className="font-mono text-xs font-medium uppercase tracking-wider text-indigo-600 dark:text-indigo-300">
                  {project.category}
                </p>
                <h3 className="mt-2 font-display text-2xl font-bold tracking-tight text-slate-950 dark:text-white">
                  {project.title}
                </h3>
              </div>
              <div className="flex items-center gap-2">
                {projectWorkbenchMap[project.title] ? (
                  <button
                    type="button"
                    onClick={() => launchTool(project.title)}
                    className="inline-flex items-center gap-1.5 rounded-full border border-indigo-200 bg-indigo-50/90 px-3 py-1 font-mono text-[11px] font-medium text-indigo-700 transition-colors hover:bg-indigo-100 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500 dark:border-indigo-400/30 dark:bg-indigo-500/15 dark:text-indigo-200 dark:hover:bg-indigo-500/25"
                  >
                    <Play aria-hidden="true" className="h-3 w-3" />
                    <span>Try demo</span>
                    <span className="sr-only"> for {project.title}</span>
                  </button>
                ) : null}
                <FolderGit2
                  aria-hidden="true"
                  className="h-5 w-5 shrink-0 text-indigo-500 dark:text-indigo-400"
                />
              </div>
            </div>

            <p className="mt-4 text-slate-700 dark:text-slate-300">
              {project.description}
            </p>

            <ul className="mt-4 ml-5 list-disc space-y-2 text-sm text-slate-600 dark:text-slate-400">
              {project.highlights.map((highlight) => (
                <li key={highlight}>{highlight}</li>
              ))}
            </ul>

            <div className="mt-6 flex flex-wrap gap-2">
              {project.technologies.map((tech) => (
                <span
                  key={tech}
                  className="rounded-full border border-indigo-200/70 bg-indigo-50/80 px-3 py-1 font-mono text-xs text-indigo-700 dark:border-indigo-400/20 dark:bg-indigo-950/70 dark:text-indigo-200"
                >
                  {tech}
                </span>
              ))}
            </div>

            <div className="mt-auto flex flex-wrap gap-x-4 gap-y-2 border-t border-slate-200/70 pt-5 dark:border-slate-800/80">
              {project.storyHref ? (
                <ProfileRouterLink href={project.storyHref}>
                  <span className="inline-flex items-center gap-1 text-sm font-medium">
                    Read the story
                    <span className="sr-only"> for {project.title}</span>
                    <BookOpen aria-hidden="true" className="h-3.5 w-3.5" />
                  </span>
                </ProfileRouterLink>
              ) : null}
              {project.links.map((link) => (
                <ProfileLink href={link.href} key={link.href}>
                  <span className="inline-flex items-center gap-1 text-sm font-medium">
                    {link.label}
                    <span className="sr-only"> for {project.title}</span>
                    <ExternalLink aria-hidden="true" className="h-3.5 w-3.5" />
                  </span>
                </ProfileLink>
              ))}
            </div>
          </motion.article>
        ))}
      </div>
    </ProfileSection>
  );
}
