import { ArrowUpRight, BookOpen } from "lucide-react";
import { featuredProjects } from "~/content/projects";
import LinkHeader from "./link-header";
import { ProfileLink, ProfileRouterLink } from "./profile-link";
import ProjectIcon from "./project-icon";

export default function ProjectsSection() {
  return (
    <section className="home-section">
      <LinkHeader id="projects">Featured projects</LinkHeader>
      <div className="project-grid">
        {featuredProjects.map((project) => (
          <article key={project.title}>
            <div className="project-heading">
              <ProjectIcon title={project.title} />
              <div>
                <p>{project.category}</p>
                <h3>{project.title}</h3>
              </div>
            </div>
            <p>{project.description}</p>
            <details>
              <summary>
                Details<span className="sr-only"> for {project.title}</span>
              </summary>
              <ul>
                {project.highlights.map((point) => (
                  <li key={point}>{point}</li>
                ))}
              </ul>
              <p>{project.technologies.join(" · ")}</p>
            </details>
            <div className="home-links">
              {project.storyHref && (
                <ProfileRouterLink href={project.storyHref}>
                  Read the story
                  <span className="sr-only"> for {project.title}</span>
                  <BookOpen aria-hidden="true" size={15} />
                </ProfileRouterLink>
              )}
              {project.links.map((link) => (
                <ProfileLink href={link.href} key={link.href}>
                  {link.label}
                  <span className="sr-only"> for {project.title}</span>
                  <ArrowUpRight aria-hidden="true" size={15} />
                </ProfileLink>
              ))}
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
