import { Children, isValidElement, type ReactNode } from "react";
import { Link } from "react-router";
import { ArrowLeft } from "lucide-react";
import PageBanner from "./page-banner";
import {
  formatDisplayDate,
  type BlogArticleImage,
  type BlogFrontmatter,
} from "~/content/blog";
import { buildMeta, type MetaDescriptor } from "~/lib/seo";

type BlogArticleFrontmatter = BlogFrontmatter & { image: BlogArticleImage };

type BuildBlogArticleMetaOptions = {
  origin?: string;
  pathname: string;
  frontmatter: BlogArticleFrontmatter;
};

type BlogArticleProps = {
  slug: string;
  frontmatter: BlogArticleFrontmatter;
  showDescription?: boolean;
  showCover?: boolean;
  children: ReactNode;
};

function getMetaTitle(frontmatter: BlogFrontmatter) {
  return frontmatter.meta.find((item) => item.title)?.title;
}

function getMetaContent(frontmatter: BlogFrontmatter, name: string) {
  return frontmatter.meta.find((item) => item.name === name)?.content;
}

export function buildBlogArticleMeta({
  origin,
  pathname,
  frontmatter,
}: BuildBlogArticleMetaOptions): MetaDescriptor[] {
  const { image } = frontmatter;

  return buildMeta({
    origin,
    pathname,
    title: getMetaTitle(frontmatter),
    description: getMetaContent(frontmatter, "description"),
    image: getMetaContent(frontmatter, "og:image"),
    imageAlt: image.alt,
    imageWidth: image.width,
    imageHeight: image.height,
    imageType: image.socialType,
    type: "article",
    publishedTime: frontmatter.created,
  });
}

export function BlogArticle({
  slug,
  frontmatter,
  showDescription = false,
  showCover = true,
  children,
}: BlogArticleProps) {
  const title = getMetaTitle(frontmatter);
  const description = getMetaContent(frontmatter, "description");
  const { image } = frontmatter;

  // MDX section headings already contain self-links. Reuse them so the
  // outline and the article always agree, including without JavaScript.
  const sections = Children.map(children, (child) =>
    isValidElement<{ children: ReactNode; id?: string }>(child) &&
    child.type === "h2" &&
    child.props.id ? (
      <li>{child.props.children}</li>
    ) : null,
  );

  return (
    <article>
      <PageBanner scene="seattle" className="article-banner">
        <div className="page-label">
          <Link to="/blog" viewTransition>
            <ArrowLeft aria-hidden size={16} /> Back to Blog
          </Link>
          {frontmatter.created && (
            <time dateTime={frontmatter.created}>
              {formatDisplayDate(frontmatter.created)}
            </time>
          )}
        </div>
        <h1 style={{ viewTransitionName: `blog-title-${slug}` }}>{title}</h1>
        {showDescription && description && <p>{description}</p>}
      </PageBanner>
      <div className="reading-layout site-width">
        <div className="prose">
          {showCover && (
            <img
              src={image.src}
              alt={image.alt}
              title={image.title}
              width={image.width}
              height={image.height}
              style={{ viewTransitionName: `blog-image-${slug}` }}
            />
          )}
          {children}
        </div>
        {sections && sections.length > 0 && (
          <nav aria-label="On this page" className="article-outline">
            <p>On this page</p>
            <ol>{sections}</ol>
          </nav>
        )}
      </div>
    </article>
  );
}
