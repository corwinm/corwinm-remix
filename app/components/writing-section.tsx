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
      <div className="border-t border-slate-900/10 pt-14 pb-16 md:pt-20 md:pb-24 dark:border-white/10">
        <div className="flex flex-wrap items-baseline justify-between gap-4">
          <LinkHeader id="writing">Latest writing</LinkHeader>
          <div className="flex items-center gap-6 font-mono text-xs">
            <Link
              to="/blog"
              viewTransition
              className="text-[#24597a] underline underline-offset-4 hover:opacity-80 dark:text-[#7ab8c9]"
            >
              Explore all articles →
            </Link>
            <a
              href="/rss.xml"
              className="text-slate-600 underline underline-offset-4 hover:text-slate-950 dark:text-slate-400 dark:hover:text-white"
            >
              RSS
            </a>
          </div>
        </div>

        <div className="mt-8 divide-y divide-slate-900/10 border-y border-slate-900/10 dark:divide-white/10 dark:border-white/10">
          {posts.slice(0, 3).map((post) => (
            <Link
              key={post.slug}
              to={`/blog/${post.slug}`}
              viewTransition
              className="group grid items-center gap-4 py-6 transition-colors hover:bg-slate-900/[0.02] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#24597a] md:grid-cols-12 dark:hover:bg-white/[0.02]"
            >
              <div className="md:col-span-3">
                {post.created ? (
                  <time
                    dateTime={post.created}
                    className="font-mono text-xs tabular-nums text-slate-500 dark:text-slate-400"
                  >
                    {post.displayDate}
                  </time>
                ) : null}
              </div>

              <div className="md:col-span-6">
                <h3
                  className="font-serif text-xl font-semibold text-slate-950 transition-colors group-hover:text-[#24597a] sm:text-2xl dark:text-white dark:group-hover:text-[#7ab8c9]"
                  style={{
                    viewTransitionName: `blog-title-${post.slug.replaceAll("./", "")}`,
                  }}
                >
                  {post.title}
                </h3>
                {post.description ? (
                  <p className="mt-1.5 text-sm leading-relaxed text-slate-600 dark:text-slate-400">
                    {post.description}
                  </p>
                ) : null}
              </div>

              <div className="flex items-center justify-between gap-4 md:col-span-3 md:justify-end">
                {post.img ? (
                  <div className="h-16 w-28 shrink-0 overflow-hidden rounded-xl border border-slate-900/10 bg-slate-100 dark:border-white/10 dark:bg-slate-900">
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
                  className="font-mono text-sm text-slate-500 transition-transform motion-safe:group-hover:translate-x-1 dark:text-slate-400"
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
