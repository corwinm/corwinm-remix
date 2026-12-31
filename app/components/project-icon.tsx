// The icons share a 24-pixel grid so their edges line up at 2x and 3x.
const artwork: Record<string, React.ReactNode> = {
  "oil.code": (
    <>
      <path fill="#d37a4e" d="M2 6h8v2h11v12H2z" />
      <path fill="#ffbb66" d="M2 4h7v2h2v2h10v10H2z" />
      <path fill="#fff1c5" d="M5 7h14v5H5z" />
      <path fill="#f79645" d="M4 10h19v3h-1v4h-1v2H2v-2h1v-4h1z" />
      <path fill="#ffd179" d="M4 10h19v2H4z" />
      <path
        fill="#ffeaba"
        d="M11 13h4v1h-4zm-2 1h4v1H9zm2 1h4v1h-4zm-2 1h4v1H9z"
      />
    </>
  ),
  Arashi: (
    <>
      <path fill="#706ac1" d="M2 9h3V7h3V4h8v2h2v3h3v2h2v4h-2v1H3v-2H1v-4h1z" />
      <path fill="#aea6ff" d="M2 9h3V6h3V4h8v2h2v3h3v4H2z" />
      <path fill="#e0daff" d="M8 4h8v2H8zm-3 2h3v2H5zM2 9h3v1H2z" />
      <path
        fill="#ffcf68"
        d="M11 11h6v1h-2v2h-2v1h3v1h-2v2h-2v2h-2v2H8v-2h1v-3H7v-2h2v-2h2z"
      />
    </>
  ),
  "coding-agents-tmux": (
    <>
      <path fill="#4698a9" d="M1 5h22v14H1zM3 19h18v2H3z" />
      <path fill="#95e6cb" d="M3 3h18v2h2v12h-2v2H3v-2H1V5h2z" />
      <path fill="#132845" d="M3 6h18v11H3z" />
      <path fill="#72e9bc" d="M5 8h2v2h2v3H7v2H5v-2h2v-3H5zm6 5h6v2h-6z" />
    </>
  ),
  "pi-extensions": (
    <>
      <path fill="#ca5770" d="M3 5h6V3h6v2h4v5h3v6h-3v5H3z" />
      <path
        fill="#ff8c93"
        d="M3 5h6V2h5v3h4v5h4v4h-4v5h-5v-3H8v3H3v-5h3v-4H3z"
      />
      <path fill="#ffd1ae" d="M3 5h6v2H3zm6-3h5v2H9zm5 3h4v2h-4zm4 5h4v1h-4z" />
    </>
  ),
};
export default function ProjectIcon({ title }: { title: string }) {
  if (!artwork[title]) return null;
  return (
    <svg
      width="48"
      height="48"
      viewBox="0 0 24 24"
      shapeRendering="crispEdges"
      aria-hidden="true"
    >
      {artwork[title]}
    </svg>
  );
}
