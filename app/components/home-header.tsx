import { Volume2, VolumeX } from "lucide-react";
import { useRef, useState } from "react";
import { Link } from "react-router";
import { publicProfile } from "~/content/profile";

export function Campfire() {
  return (
    <svg
      aria-hidden="true"
      width="36"
      height="36"
      viewBox="0 0 18 18"
      shapeRendering="crispEdges"
    >
      <path
        fill="#fa633b"
        d="M4 13V8h1V6h1v2h1V5h1V3h1V1h1v2h1v2h1v3h1V6h1v3h1v4h-2v1H6v-1z"
      />
      <path fill="#ffab42" d="M6 12V9h2V7h1V5h1v3h1v2h1V9h1v4h-2v1H8v-1H6z" />
      <path fill="#fff3a6" d="M8 13v-2h1V9h1v2h1v3H8zM4 3h1v1H4zm9-2h1v1h-1z" />
      <path fill="#ad533f" d="M2 13h3v1h3v1h3v-1h3v-1h3v3h-4v1H6v-1H2z" />
      <path fill="#ffa458" d="M2 13h3v2H2zm12 0h3v2h-3zm-8 2h4v1H6z" />
    </svg>
  );
}

function Soundtrack() {
  const audio = useRef<HTMLAudioElement>(null);
  const [playing, setPlaying] = useState(false);
  const [error, setError] = useState(false);

  async function toggle() {
    const player = audio.current;
    if (!player) return;
    if (!player.paused) {
      player.pause();
      return;
    }
    setError(false);
    try {
      await player.play();
    } catch {
      setError(true);
    }
  }

  return (
    <div className="soundtrack">
      {/* oxlint-disable-next-line jsx-a11y/media-has-caption -- Instrumental music with no spoken content. */}
      <audio
        ref={audio}
        loop
        preload="none"
        src="/scenes/twilight.mp3"
        onPlay={() => setPlaying(true)}
        onPause={() => setPlaying(false)}
      />
      <button
        type="button"
        onClick={toggle}
        aria-pressed={playing}
        aria-label="Background music"
        title={playing ? "Pause music" : "Play music"}
      >
        {playing ? (
          <Volume2 aria-hidden size={19} />
        ) : (
          <VolumeX aria-hidden size={19} />
        )}
        <span>{playing ? "Sound on" : "Sound off"}</span>
      </button>
      {error && <output>Couldn’t play music. Try again.</output>}
    </div>
  );
}

export default function HomeHeader() {
  return (
    <header className="home-header home-width">
      <a
        className="home-brand"
        href="#home"
        aria-label={publicProfile.name + " home"}
      >
        <Campfire />
        <span>corwinm</span>
      </a>
      <nav aria-label="Main">
        <a href="#projects">Projects</a>
        <a href="#about">About</a>
        <a href="#experience">Experience</a>
        <Link to="/blog" viewTransition>
          Blog
        </Link>
      </nav>
      <Soundtrack />
    </header>
  );
}
