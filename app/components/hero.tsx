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

const scenes = [
  {
    id: "sounder",
    name: "Sounder North",
    alt: "Puget Sound at sunset from the window of the Sounder train between Everett and Seattle.",
  },
  {
    id: "bellingham",
    name: "Bellingham Bay",
    alt: "The boardwalk at Taylor Dock stretching out over Bellingham Bay at dusk.",
  },
  {
    id: "camano",
    name: "Camano Island",
    alt: "A red rowboat and driftwood on the shore of Camano Island.",
  },
  {
    id: "highway20",
    name: "Highway 20",
    alt: "A tent and campfire beside a lake off Highway 20 in the North Cascades.",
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
      {publicProfile.city}, WA{" "}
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
        <div className="sparkles" aria-hidden="true">
          <i />
          <i />
          <i />
          <i />
          <i />
        </div>
        {scene.id === "highway20" && (
          <div className="firelight" aria-hidden="true">
            <i />
            <i />
            <i />
          </div>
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
        <fieldset aria-label="Choose a landscape" className="scenes">
          <button
            type="button"
            aria-label="Previous scene"
            onClick={() => step(-1)}
          >
            <ChevronLeft aria-hidden size={18} />
          </button>
          <span aria-live="polite" aria-atomic="true">
            {scene.name}
            <span className="scene-progress" aria-hidden="true">
              {scenes.map(({ id }) => (
                <i
                  key={id}
                  className={scene.id === id ? "current" : undefined}
                />
              ))}
            </span>
          </span>
          <button type="button" aria-label="Next scene" onClick={() => step(1)}>
            <ChevronRight aria-hidden size={18} />
          </button>
        </fieldset>
      </div>
    </section>
  );
}
