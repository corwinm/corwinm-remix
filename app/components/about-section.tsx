import { publicProfile } from "~/content/profile";
import LinkHeader from "./link-header";
import ProfileImage from "./profile-image";
import { ProfileLink } from "./profile-link";

export default function AboutSection() {
  return (
    <section className="home-section">
      <LinkHeader id="about">About me</LinkHeader>
      <div className="home-about">
        <ProfileImage />
        <div>
          <p>
            Hi, I’m {publicProfile.firstName}. I’m a {publicProfile.jobTitle} at{" "}
            <ProfileLink href={publicProfile.employer.url}>
              {publicProfile.employer.name}
            </ProfileLink>{" "}
            in {publicProfile.city}. I design frontend platforms, lead
            engineering teams, and coach developers on working with AI agents.
          </p>
          <p>
            My first developer tools were spreadsheets. When I managed a pizza
            shop, I wrote VBA to help figure out how much food to order and who
            to schedule. Other stores started using those tools, too.
          </p>
          <p>
            I’ve worked in software since 2014. I still like starting with a
            task someone has to do every day and finding a way to make it
            easier.
          </p>
        </div>
      </div>
    </section>
  );
}
