import { faGithub, faLinkedin } from "@fortawesome/free-brands-svg-icons";
import { faGlobe, faMapMarkerAlt } from "@fortawesome/free-solid-svg-icons";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { type MetaFunction } from "react-router";
import { ExperienceItem } from "~/components/experience-item";
import { ArrowDownToLine, Printer } from "lucide-react";
import PageBanner from "~/components/page-banner";
import { publicProfile } from "~/content/profile";
import resumeStyles from "~/resume.css?url";
import { currentCareerRole, resumeCareerRoles } from "~/content/career";
import { resumeProjects } from "~/content/projects";
import { buildMeta, getOriginFromMatches, siteOrigin } from "~/lib/seo";

export const links = () => [{ rel: "stylesheet", href: resumeStyles }];

export const meta: MetaFunction = ({ matches }) => [
  ...buildMeta({
    origin: getOriginFromMatches(matches),
    pathname: "/resume",
    title: "Resume - Corwin W. Marsh",
    description:
      "Corwin Marsh's professional resume, including software architecture experience, technical skills, and selected developer tooling projects.",
  }),
];

export function headers() {
  return {
    "Cache-Control":
      "s-maxage=2592000, stale-while-revalidate=86400, stale-if-error=604800",
  };
}

const professionalSummary = `
Senior Principal and software architect with 10+ years of experience
designing and delivering enterprise web applications, frontend platforms,
cloud-backed systems, and developer tooling. I specialize in turning
ambiguous requirements into maintainable products, mentoring engineering
teams, and improving workflows through practical AI-assisted development
and strong architecture fundamentals.
`;

const skillsData = {
  Frontend: ["TypeScript", "React", "React Router", "Next.js"],
  Backend: ["Node.js", "Python", "Java", "Go", "C#"],
  "Tools & Platforms": ["AWS", "Terraform", "Docker", "GitHub", "Cloudflare"],
  "AI Development": [
    "Pi",
    "OpenCode",
    "Claude Code",
    "Codex",
    "GitHub Copilot",
    "Spec-Driven Development",
  ],
};

const keySkills = [
  "Lead scrum teams to deliver timely software features while using generative AI development tools intentionally and reviewably.",
  "Mentor engineers through technical growth, code review, architecture decisions, and career-development conversations.",
  "Operate in high-ambiguity contexts, identifying and providing solutions across tech, process, product, developer experience, and design practices.",
  "Detailed knowledge of building performant, accessible, and well-tested web applications.",
  "Deploying applications with AWS Lambda, CloudFront and S3, ECS, and Docker.",
  "Infrastructure as code (AWS CloudFormation and Terraform) deployed by CI/CD pipelines (GitHub Actions, Jenkins, AWS CodePipeline).",
  "Designing and implementing RESTful APIs and RPC Services with SQL and NoSQL databases.",
];

const education = [
  {
    result: "Graduate Certificate in Software Design & Development",
    dateRange: "Sept 2013 – June 2014",
    school: "University of Washington - Bothell",
    location: "Bothell, WA",
  },

  {
    result: "BA in Business Administration - Finance",
    dateRange: "Jan 2007 - June 2009",
    school: "Western Washington University",
    location: "Bellingham, WA",
  },
  {
    dateRange: "Sept 2005 - Dec 2006",
    school: "Bellevue College",
    location: "Bellevue, WA",
  },
];

export default function Resume() {
  return (
    <>
      <PageBanner scene="architecture" className="resume-banner">
        <div className="page-label">Resume</div>
        <h1>{publicProfile.name}</h1>
        <p>
          {currentCareerRole.title} at {currentCareerRole.company.name} ·{" "}
          {publicProfile.city}, WA
        </p>
        <div className="home-actions">
          <a
            className="pixel-button"
            href={publicProfile.links.resume}
            download
          >
            Download resume PDF <ArrowDownToLine aria-hidden size={18} />
          </a>
          <button
            className="pixel-button secondary print-resume"
            onClick={() => window.print()}
            type="button"
          >
            Print Resume <Printer aria-hidden size={18} />
          </button>
        </div>
      </PageBanner>
      <div className="resume-grid print:grid print:grid-cols-5 print:gap-6 print:h-max">
        <div className="resume-content print:col-span-3 print:space-y-2 print:min-h-full">
          <section className="print:mt-5">
            <h2 className="print:font-bold print:mb-2 print:text-lg">
              Professional Summary
            </h2>
            <p className="print:text-xs print:leading-[1.35]">
              {professionalSummary.trim()}
            </p>
          </section>
          <section>
            <h2 className="print:font-bold print:mb-2 print:text-lg">
              Professional Experience
            </h2>
            <div className="print:space-y-3">
              {resumeCareerRoles.map((role) => (
                <ExperienceItem
                  key={role.id}
                  title={role.title}
                  company={role.company.name}
                  duration={role.duration}
                  location={role.location}
                  description={role.resume.description}
                  projects={role.resume.projects}
                />
              ))}
            </div>
          </section>
          <section className="print:mb-[9px]">
            <h2 className="print:font-bold print:mb-2 print:text-lg">
              Open Source Projects
            </h2>
            <div className="print:space-y-1">
              {resumeProjects.map((project) => (
                <div key={project.name}>
                  <h3 className="font-semibold print:text-xs">
                    <a href={project.url}>
                      {project.name}
                      <span className="hidden print:inline">
                        {" "}
                        - {project.url.replace(/^https?:\/\//, "")}
                      </span>
                    </a>
                  </h3>
                  <p className="print:text-[.7rem] mt-0.5">
                    {project.description}
                  </p>
                </div>
              ))}
            </div>
          </section>
        </div>
        <div className="resume-sidebar print:order-first print:col-span-2 print:min-h-[10.2in] print:px-4 print:py-3 print:bg-[#3476A3] print:text-slate-200">
          <section className="resume-identity">
            <h2 className="text-2xl font-bold">Corwin Marsh</h2>
            <p className="text-sm mt-1">{currentCareerRole.title}</p>
            <div className="space-y-1 text-xs mt-3 ml-2">
              <p>
                <FontAwesomeIcon
                  icon={faMapMarkerAlt}
                  size="lg"
                  className="w-4 pr-1.5"
                />{" "}
                {publicProfile.location}
              </p>
              <p>
                <FontAwesomeIcon
                  icon={faLinkedin}
                  size="lg"
                  className="w-4 pr-1.5"
                />{" "}
                <a href={publicProfile.links.linkedin}>
                  linkedin.com/in/corwin-marsh
                </a>
              </p>
              <p>
                <FontAwesomeIcon
                  icon={faGithub}
                  size="lg"
                  className="w-4 pr-1.5"
                />{" "}
                <a href={publicProfile.links.github}>github.com/corwinm</a>
              </p>
              <p>
                <FontAwesomeIcon
                  icon={faGlobe}
                  size="lg"
                  className="w-4 pr-1.5"
                />{" "}
                <a href={siteOrigin}>corwinmarsh.com</a>
              </p>
            </div>
          </section>
          <section className="print:mt-3">
            <h2 className="print:text-xl print:font-bold">Key Skills</h2>
            <ul className="print:space-y-0.5 print:text-sm print:mt-1.5 print:pl-5 print:list-disc">
              {keySkills.map((skill) => (
                <li
                  key={skill}
                  className="print:pl-0.5 print:text-xs print:leading-tight"
                >
                  {skill}
                </li>
              ))}
            </ul>
          </section>
          <section className="print:mt-1.5">
            <h2 className="print:text-lg print:font-bold">Technical Skills</h2>
            <div className="print:space-y-0.5">
              {Object.entries(skillsData).map(([category, skills]) => (
                <div key={category} className="flex flex-col">
                  <h3 className="font-semibold print:text-sm">
                    {category}
                    <span className="hidden print:inline">:</span>
                  </h3>
                  <p className="print:text-[.7rem]">{skills.join(", ")}</p>
                </div>
              ))}
            </div>
          </section>
          <section className="print:mt-1.5">
            <h2 className="print:text-lg print:font-bold">Education</h2>
            <div className="print:mt-1">
              {education.map((edu) => (
                <div key={edu.school}>
                  {edu.result && (
                    <h3 className="font-semibold print:text-xs print:mt-1">
                      {edu.result}
                    </h3>
                  )}
                  <p className="print:text-[.7rem]">{edu.school}</p>
                  <p className="print:text-[.7rem]">{edu.dateRange}</p>
                </div>
              ))}
            </div>
          </section>
        </div>
      </div>
    </>
  );
}
