import { type ReactNode } from "react";

export default function PageBanner({
  scene,
  children,
  className = "",
}: {
  scene: "seattle" | "rainier" | "coast";
  children: ReactNode;
  className?: string;
}) {
  return (
    <header className={`page-banner ${className}`}>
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
