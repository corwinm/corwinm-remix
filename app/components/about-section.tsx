import { publicProfile } from "~/content/profile";
import LinkHeader from "./link-header";
import { ProfileLink, ProfileRouterLink } from "./profile-link";

export default function AboutSection() {
  return (
    <section className="home-section">
      <LinkHeader id="about">About me</LinkHeader>
      <div className="home-about">
        <p>
          Hi, I’m {publicProfile.firstName}. I’ve worked in software since 2014.
          Today I’m a {publicProfile.jobTitle} at{" "}
          <ProfileLink href={publicProfile.employer.url}>
            {publicProfile.employer.name}
          </ProfileLink>{" "}
          in {publicProfile.city}. I design frontend platforms, lead engineering
          teams, and coach developers on working with AI agents.
        </p>
        <p>
          I built{" "}
          <ProfileRouterLink href="/blog/arashi">Arashi</ProfileRouterLink> with
          Arashi. The CLI, docs, skills, and VS Code extension each live in
          their own Git repository. I wanted one command to start work on a
          feature across all four.
        </p>
      </div>
    </section>
  );
}
