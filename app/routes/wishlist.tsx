import { ArrowUpRight } from "lucide-react";
import PageBanner from "~/components/page-banner";
import { faAmazon } from "@fortawesome/free-brands-svg-icons";
import { faHome, faShare } from "@fortawesome/free-solid-svg-icons";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { useSyncExternalStore } from "react";
import { motion, useReducedMotion } from "motion/react";
import { type MetaFunction } from "react-router";
import { ProfileLink } from "~/components/profile-link";
import { buildMeta, getOriginFromMatches } from "~/lib/seo";

export function headers() {
  return {
    "Cache-Control":
      "s-maxage=2592000, stale-while-revalidate=86400, stale-if-error=604800",
  };
}

export const meta: MetaFunction = ({ matches }) => [
  ...buildMeta({
    origin: getOriginFromMatches(matches),
    pathname: "/wishlist",
    title: "Wishlists - Corwin W. Marsh",
    description: "Corwin Marsh's family wishlists.",
    noIndex: true,
  }),
];

const wishLists = [
  {
    name: "Corwin",
    links: [
      {
        label: "Amazon",
        icon: faAmazon,
        href: "https://www.amazon.com/hz/wishlist/ls/8LUIV79W3JTK",
      },
      {
        label: "Home Depot",
        icon: faHome,
        href: "https://www.homedepot.com/list/view/details/shared/ce78b3a0-0459-11ec-8f0b-87c07d1a232d",
      },
    ],
  },
  {
    name: "Carly",
    links: [
      {
        label: "Amazon",
        icon: faAmazon,
        href: "https://www.amazon.com/hz/wishlist/ls/1JB8BVVZ4X45M",
      },
    ],
  },
  {
    name: "Mayme",
    links: [
      {
        label: "Amazon",
        icon: faAmazon,
        href: "https://www.amazon.com/hz/wishlist/ls/23YHQCRCT7HYY",
      },
    ],
  },
];

const share = async (name: string) => {
  if (navigator.share) {
    try {
      await navigator.share({
        title: `${name}'s Wishlist`,
        text: `Check out ${name}'s wishlist!`,
        url: window.location.href,
      });
    } catch (error) {
      if (!(error instanceof DOMException && error.name === "AbortError"))
        console.error("Error sharing:", error);
    }
  }
};

const subscribe = () => () => {};

export default function Wishlist() {
  const shouldReduceMotion = useReducedMotion();
  const canShare = useSyncExternalStore(
    subscribe,
    () => typeof navigator.share === "function",
    () => false,
  );
  return (
    <>
      <PageBanner scene="coast">
        <h1>Family wishlists</h1>
        <p>Browse gift ideas for the whole family.</p>
      </PageBanner>
      <div className="wish-grid site-width">
        {wishLists.map(({ name, links }, index) => (
          <motion.section
            key={name}
            data-motion-entrance=""
            initial={{ y: 10 }}
            animate={{ y: 0 }}
            transition={
              shouldReduceMotion
                ? { duration: 0 }
                : { duration: 0.25, delay: index * 0.08 }
            }
          >
            <div className="wish-heading">
              <svg
                aria-hidden="true"
                width="44"
                height="44"
                viewBox="0 0 22 22"
                shapeRendering="crispEdges"
              >
                <path fill="currentColor" d="M2 7h18v4h-1v9H3v-9H2z" />
                <path
                  fill="#050c20"
                  opacity=".3"
                  d="M3 11h16v2H3zm0 7h16v2H3z"
                />
                <path
                  fill="#ffd372"
                  d="M9 7h4v13H9zM4 3h5v2H6v2H4zm5 2h4v2H9zm4-2h5v4h-2V5h-3z"
                />
                <path fill="#fff0ab" d="M9 7h4v4H9zM6 2h3v1H6zm7 0h3v1h-3z" />
              </svg>
              <h2>{name}</h2>
              {canShare && (
                <button
                  type="button"
                  aria-label={`Share ${name}’s wishlist`}
                  onClick={() => share(name)}
                  title="Share wishlist"
                >
                  <FontAwesomeIcon icon={faShare} />
                </button>
              )}
            </div>
            {links.map(({ label, icon, href }) => (
              <ProfileLink href={href} key={label}>
                <FontAwesomeIcon icon={icon} aria-hidden="true" />
                {label}
                <span className="sr-only"> for {name}</span>
                <ArrowUpRight size={16} aria-hidden />
              </ProfileLink>
            ))}
          </motion.section>
        ))}
      </div>
    </>
  );
}
