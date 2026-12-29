import { type ReactNode } from "react";

export type ArticleScene = "storm" | "workbench" | "mailbox";

export default function PageBanner({
  scene,
  children,
  className = "",
}: {
  scene: "bookshop" | "bridge" | "gifts" | "lost" | "outage" | ArticleScene;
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
      <div className="site-width">
        <div className="banner-copy">{children}</div>
      </div>
    </header>
  );
}
