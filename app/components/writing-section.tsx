import { ArrowRight, Rss } from "lucide-react";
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
      <LinkHeader id="writing" eyebrow="04 / Field Notes & Articles">
        Latest writing
      </LinkHeader>
      <p className="mx-auto mt-5 max-w-2xl text-center text-base leading-relaxed text-slate-600 sm:text-lg dark:text-slate-400">
        Notes on the developer tools I&apos;m building, agentic Git workflows,
        and lessons learned from shipping software in the real world.
      </p>

      <div className="mt-12 grid gap-6 md:grid-cols-3">
        {posts.slice(0, 3).map((post) => (
          <Link
            key={post.slug}
            to={`/blog/${post.slug}`}
            viewTransition
            className="observatory-card group flex flex-col overflow-hidden rounded-3xl border border-slate-200/90 bg-white/80 backdrop-blur-xl transition-all hover:-translate-y-0.5 hover:border-indigo-300/90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500 focus-visible:ring-offset-2 focus-visible:ring-offset-white dark:border-slate-800/90 dark:bg-slate-900/55 dark:hover:border-indigo-400/50 dark:focus-visible:ring-offset-slate-950"
          >
            {post.img ? (
              <div className="relative h-44 overflow-hidden border-b border-slate-200/70 bg-slate-100 dark:border-slate-800/80 dark:bg-slate-950">
                <img
                  src={post.img}
                  alt={post.imgAlt ?? ""}
                  loading="lazy"
                  decoding="async"
                  className="h-full w-full object-cover transition-transform duration-500 motion-safe:group-hover:scale-105"
                  style={{
                    viewTransitionName: `blog-image-${post.slug.replaceAll("./", "")}`,
                  }}
                />
              </div>
            ) : (
              <div className="h-44 bg-gradient-to-br from-indigo-100 via-sky-50 to-slate-100 dark:from-indigo-950 dark:via-slate-900 dark:to-slate-950" />
            )}

            <div className="flex flex-1 flex-col p-6">
              {post.created ? (
                <time
                  dateTime={post.created}
                  className="font-mono text-xs text-indigo-600 dark:text-indigo-300"
                >
                  {post.displayDate}
                </time>
              ) : null}

              <h3
                className="mt-2 font-display text-xl font-bold tracking-tight text-slate-950 transition-colors group-hover:text-indigo-600 dark:text-white dark:group-hover:text-indigo-300"
                style={{
                  viewTransitionName: `blog-title-${post.slug.replaceAll("./", "")}`,
                }}
              >
                {post.title}
              </h3>

              {post.description ? (
                <p className="mt-3 flex-1 text-sm leading-relaxed text-slate-600 dark:text-slate-400">
                  {post.description}
                </p>
              ) : null}

              <span className="mt-5 inline-flex items-center gap-1.5 font-mono text-xs font-semibold text-indigo-600 dark:text-indigo-300">
                Read article
                <ArrowRight
                  aria-hidden="true"
                  className="h-3.5 w-3.5 transition-transform motion-safe:group-hover:translate-x-1"
                />
              </span>
            </div>
          </Link>
        ))}
      </div>

      <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
        <Link
          to="/blog"
          viewTransition
          className="inline-flex items-center gap-2 rounded-full border border-slate-300 bg-white/80 px-5 py-2.5 text-sm font-semibold text-slate-900 transition-colors hover:border-indigo-400 hover:text-indigo-600 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500 dark:border-slate-700 dark:bg-slate-900/80 dark:text-slate-100 dark:hover:border-indigo-400 dark:hover:text-indigo-300"
        >
          <span>Explore all articles</span>
          <ArrowRight aria-hidden="true" className="h-4 w-4" />
        </Link>
        <a
          href="/rss.xml"
          className="inline-flex items-center gap-1.5 rounded-full px-4 py-2.5 font-mono text-xs font-medium text-slate-600 transition-colors hover:bg-slate-100 hover:text-slate-950 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500 dark:text-slate-400 dark:hover:bg-slate-800/80 dark:hover:text-slate-100"
        >
          <Rss aria-hidden="true" className="h-3.5 w-3.5 text-amber-500" />
          <span>RSS feed</span>
        </a>
      </div>
    </ProfileSection>
  );
}
