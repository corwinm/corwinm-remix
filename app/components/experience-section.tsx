import { ArrowUpRight } from "lucide-react";
import { careerRoles } from "~/content/career";
import { publicProfile } from "~/content/profile";
import LinkHeader from "./link-header";

export default function ExperienceSection() {
  return (
    <section className="home-section">
      <LinkHeader id="experience">Experience</LinkHeader>
      <div className="career">
        {careerRoles.map((role) => (
          <details key={role.id}>
            <summary>
              <span>{role.company.name}</span>
              <span>{role.title}</span>
              <span>{role.duration}</span>
            </summary>
            <p>{role.homepage.summary}</p>
            <ul>
              {role.homepage.highlights.map((point) => (
                <li key={point}>{point}</li>
              ))}
            </ul>
          </details>
        ))}
      </div>
      <div className="home-links">
        <a href={publicProfile.links.resume}>
          View resume (PDF) <ArrowUpRight aria-hidden size={16} />
        </a>
      </div>
    </section>
  );
}
