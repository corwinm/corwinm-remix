import { Link } from "react-router";
import { type BlogPostSummary } from "~/content/blog";
import LinkHeader from "./link-header";
import ProfileSection from "./profile-section";

interface WritingSectionProps {
  posts: BlogPostSummary[];
}

export default function WritingSection({ posts }: WritingSectionProps) {
  if (posts.length === 0) {
    return null;
  }

  return (
    <ProfileSection>
      <div className="border-t border-[#161614]/12 pt-16 pb-20 md:pt-24 md:pb-28 dark:border-[#f2efe9]/12">
        <div className="flex flex-wrap items-baseline justify-between gap-4">
          <LinkHeader id="writing">Latest writing</LinkHeader>
          <div className="flex items-center gap-6 font-mono text-xs">
            <Link
              to="/blog"
              viewTransition
              className="text-[#2b5c73] underline-offset-4 hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2b5c73] dark:text-[#7ab8c9]"
            >
              Explore all articles →
            </Link>
            <a
              href="/rss.xml"
              className="text-[#5c5b55] underline-offset-4 hover:text-[#161614] hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2b5c73] dark:text-[#9a978e] dark:hover:text-[#f2efe9]"
            >
              RSS
            </a>
          </div>
        </div>

        <div className="mt-10 divide-y divide-[#161614]/12 border-y border-[#161614]/12 dark:divide-[#f2efe9]/12 dark:border-[#f2efe9]/12">
          {posts.slice(0, 3).map((post) => (
            <Link
              key={post.slug}
              to={`/blog/${post.slug}`}
              viewTransition
              className="group grid items-center gap-5 py-7 transition-colors hover:bg-[#161614]/[0.02] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2b5c73] md:grid-cols-12 dark:hover:bg-[#f2efe9]/[0.02]"
            >
              <div className="md:col-span-3">
                {post.created ? (
                  <time
                    dateTime={post.created}
                    className="font-mono text-xs tabular-nums text-[#5c5b55] dark:text-[#9a978e]"
                  >
                    {post.displayDate}
                  </time>
                ) : null}
              </div>

              <div className="md:col-span-6">
                <h3
                  className="font-serif text-2xl text-[#161614] transition-colors group-hover:text-[#2b5c73] sm:text-3xl dark:text-[#f2efe9] dark:group-hover:text-[#7ab8c9]"
                  style={{
                    viewTransitionName: `blog-title-${post.slug.replaceAll("./", "")}`,
                  }}
                >
                  {post.title}
                </h3>
                {post.description ? (
                  <p className="mt-2 text-sm leading-relaxed text-[#5c5b55] dark:text-[#9a978e]">
                    {post.description}
                  </p>
                ) : null}
              </div>

              <div className="flex items-center justify-between gap-4 md:col-span-3 md:justify-end">
                {post.img ? (
                  <div className="h-16 w-28 shrink-0 overflow-hidden border border-[#161614]/12 bg-[#f0ede6] dark:border-[#f2efe9]/12 dark:bg-[#1a1a18]">
                    <img
                      src={post.img}
                      alt={post.imgAlt ?? ""}
                      loading="lazy"
                      decoding="async"
                      className="h-full w-full object-cover"
                      style={{
                        viewTransitionName: `blog-image-${post.slug.replaceAll("./", "")}`,
                      }}
                    />
                  </div>
                ) : null}
                <span
                  aria-hidden="true"
                  className="font-mono text-sm text-[#5c5b55] transition-transform motion-safe:group-hover:translate-x-1 dark:text-[#9a978e]"
                >
                  →
                </span>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </ProfileSection>
  );
}
