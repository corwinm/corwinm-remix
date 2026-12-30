import {
  faBluesky,
  faGithub,
  faLinkedin,
} from "@fortawesome/free-brands-svg-icons";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  ArrowDown,
  ArrowUpRight,
  ChevronLeft,
  ChevronRight,
  MapPin,
} from "lucide-react";
import { useEffect, useState } from "react";
import { publicProfile } from "~/content/profile";
import { heroHeadingLines } from "./hero-content";
import ShoreWater from "./shore-water";

const scenes = [
  {
    id: "office",
    alt: "A bearded man works on a laptop beside a red coffee mug as rain falls outside his office window.",
  },
  {
    id: "train",
    alt: "Through a rain-streaked train window, a ferry crosses the sound at sunset.",
  },
  {
    id: "shore",
    alt: "A bearded man sits on a driftwood log, looking out across the sunlit water.",
  },
  {
    id: "camp",
    alt: "A bearded man sits in a folding chair by a campfire beside a mountain lake.",
  },
];

const localTime = new Intl.DateTimeFormat("en-US", {
  hour: "numeric",
  minute: "2-digit",
  timeZone: "America/Los_Angeles",
  timeZoneName: "short",
});

function Location() {
  const [time, setTime] = useState("");
  useEffect(() => {
    const update = () => setTime(localTime.format(new Date()));
    update();
    const timer = window.setInterval(update, 10000);
    return () => window.clearInterval(timer);
  }, []);
  return (
    <p className="home-location">
      <MapPin size={16} aria-hidden />
      Pacific Northwest
      {time && (
        <>
          <span aria-hidden>/</span>
          {time}
        </>
      )}
    </p>
  );
}

export default function Hero() {
  const [index, setIndex] = useState(0);
  const scene = scenes[index];
  function step(direction: number) {
    setIndex((i) => (i + direction + scenes.length) % scenes.length);
  }
  return (
    <section className="home-hero" aria-labelledby="hero-title">
      <div className="landscape" data-scene={scene.id}>
        <img
          src={`/scenes/${scene.id}.webp`}
          alt={scene.alt}
          fetchPriority="high"
        />
        {scene.id === "office" && (
          <div className="window-rain" aria-hidden="true" />
        )}
        {scene.id === "train" && (
          <div className="window-rain" aria-hidden="true">
            <i />
            <i />
            <i />
            <i />
            <i />
            <i />
          </div>
        )}
        {scene.id === "shore" && <ShoreWater />}
        {scene.id === "camp" && (
          <>
            <div className="sparkles" aria-hidden="true">
              <i />
              <i />
              <i />
              <i />
              <i />
            </div>
            <div className="firelight" aria-hidden="true">
              <i />
              <i />
              <i />
            </div>
          </>
        )}
      </div>
      <div className="home-intro site-width">
        <Location />
        <h1 id="hero-title">
          <span data-motion-entrance="">{publicProfile.name}</span>
          <span aria-hidden="true" className="cursor-block" />
        </h1>
        <p className="roles">{heroHeadingLines.join(" ")}</p>
        <div className="home-actions">
          <a href="#projects" className="pixel-button">
            View projects <ArrowDown aria-hidden size={19} />
          </a>
          <a href="#contact" className="pixel-button secondary">
            Get in touch <ArrowUpRight aria-hidden size={19} />
          </a>
        </div>
      </div>
      <div className="hero-bottom site-width">
        <div className="home-social">
          <a href={publicProfile.links.github} aria-label="GitHub">
            <FontAwesomeIcon icon={faGithub} />
          </a>
          <a href={publicProfile.links.linkedin} aria-label="LinkedIn">
            <FontAwesomeIcon icon={faLinkedin} />
          </a>
          <a href={publicProfile.links.bluesky} aria-label="Bluesky">
            <FontAwesomeIcon icon={faBluesky} />
          </a>
        </div>
        <fieldset aria-label="Choose a scene" className="scenes">
          <button
            type="button"
            aria-label="Previous scene"
            onClick={() => step(-1)}
          >
            <ChevronLeft aria-hidden size={18} />
          </button>
          {scenes.map(({ id }, i) => (
            <button
              key={id}
              type="button"
              className="scene-marker"
              aria-label={`Scene ${i + 1} of ${scenes.length}`}
              aria-pressed={index === i}
              onClick={() => setIndex(i)}
            />
          ))}
          <span className="sr-only" aria-live="polite" aria-atomic="true">
            {scene.alt}
          </span>
          <button type="button" aria-label="Next scene" onClick={() => step(1)}>
            <ChevronRight aria-hidden size={18} />
          </button>
        </fieldset>
      </div>
    </section>
  );
}
