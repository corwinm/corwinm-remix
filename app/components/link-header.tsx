import { type ReactNode } from "react";

export default function LinkHeader({
  id,
  children,
}: {
  id: string;
  children: ReactNode;
}) {
  return (
    <h2 id={id}>
      <a
        className="focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-orange-300 focus-visible:ring-offset-slate-950"
        href={`#${id}`}
      >
        {children}
      </a>
    </h2>
  );
}
