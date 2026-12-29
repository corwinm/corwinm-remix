import displayFont from "@fontsource/jersey-10/files/jersey-10-latin-400-normal.woff2?url";
import homeStyles from "~/home.css?url";
import { type LinksFunction, useLoaderData } from "react-router";
import { siteOrigin } from "~/lib/seo";
import AboutSection from "~/components/about-section";
import ContactSection from "~/components/contact-section";
import ExperienceSection from "~/components/experience-section";
import Hero from "~/components/hero";
import ProjectsSection from "~/components/projects-section";
import { buildProfilePageStructuredData } from "~/lib/profile-structured-data";

export const links: LinksFunction = () => [
  {
    rel: "preload",
    as: "font",
    type: "font/woff2",
    href: displayFont,
    crossOrigin: "anonymous",
  },
  { rel: "stylesheet", href: homeStyles },
];

export function headers() {
  return {
    "Cache-Control":
      "s-maxage=2592000, stale-while-revalidate=86400, stale-if-error=604800",
  };
}

export function loader() {
  return { origin: siteOrigin };
}

const IndexPage = () => {
  const { origin } = useLoaderData<typeof loader>();
  const structuredData = buildProfilePageStructuredData(origin);

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(structuredData).replace(/</g, "\\u003c"),
        }}
      />
      <Hero />
      <ProjectsSection />
      <AboutSection />
      <ExperienceSection />
      <ContactSection />
    </>
  );
};

export default IndexPage;
