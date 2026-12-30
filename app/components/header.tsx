import { Volume2, VolumeX } from "lucide-react";
import { useRef, useState } from "react";
import { Link, NavLink, useLocation } from "react-router";
import { publicProfile } from "~/content/profile";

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

export default function Header() {
  const home = useLocation().pathname === "/";
  return (
    <header className="site-header site-width">
      <Link
        className="site-brand"
        to={home ? "#home" : "/"}
        aria-label={publicProfile.name + " home"}
      >
        <img src="/campfire.svg" width={36} height={36} alt="" />
        {publicProfile.name}
      </Link>
      <nav aria-label="Main">
        <Link to="/#projects">Projects</Link>
        <Link to="/#about">About</Link>
        <Link to="/#experience">Experience</Link>
        <NavLink to="/blog" viewTransition>
          Blog
        </NavLink>
      </nav>
      <Soundtrack />
    </header>
  );
}
