import { useLoaderData } from "react-router";
import AboutSection from "~/components/about-section";
import ContactSection from "~/components/contact-section";
import ExperienceSection from "~/components/experience-section";
import Hero from "~/components/hero";
import ProjectsSection from "~/components/projects-section";
import WritingSection from "~/components/writing-section";
import { getBlogPostSummaries } from "~/content/blog";
import { buildProfilePageStructuredData } from "~/lib/profile-structured-data";
import { siteOrigin } from "~/lib/seo";

export function headers() {
  return {
    "Cache-Control":
      "s-maxage=2592000, stale-while-revalidate=86400, stale-if-error=604800",
  };
}

export function loader() {
  return {
    origin: siteOrigin,
    posts: getBlogPostSummaries(
      import.meta.glob("./blog.*.mdx", { eager: true }),
    ),
  };
}

const IndexPage = () => {
  const { origin, posts } = useLoaderData<typeof loader>();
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
      <AboutSection />
      <ProjectsSection />
      <ExperienceSection />
      <WritingSection posts={posts} />
      <ContactSection />
    </>
  );
};

export default IndexPage;
