import { type ReactNode } from "react";

export type ArticleScene = "storm" | "workbench" | "mailbox";

export default function PageBanner({
  scene,
  effects,
  children,
  className = "",
}: {
  scene:
    | "bookshop"
    | "architecture"
    | "gifts"
    | "lost"
    | "outage"
    | ArticleScene;
  effects?: ReactNode;
  children: ReactNode;
  className?: string;
}) {
  return (
    <header data-scene={scene} className={`page-banner ${className}`}>
      <img
        className="banner-art"
        alt=""
        src={`/scenes/${scene}.webp`}
        fetchPriority="high"
      />
      {effects && (
        <div className="banner-effects" aria-hidden="true">
          {effects}
        </div>
      )}
      <div className="site-width">
        <div className="banner-copy">{children}</div>
      </div>
    </header>
  );
}
