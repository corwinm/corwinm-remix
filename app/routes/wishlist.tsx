import { faAmazon } from "@fortawesome/free-brands-svg-icons";
import { faHome, faShare } from "@fortawesome/free-solid-svg-icons";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { useSyncExternalStore } from "react";
import { motion, useReducedMotion } from "motion/react";
import { type MetaFunction } from "react-router";
import { ProfileLink } from "~/components/profile-link";
import ProfileSection from "~/components/profile-section";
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

export const loader = async () => {
  return {
    title: "Wishlists",
    path: "/wishlist",
  };
};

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
    <div className="lg:w-[56rem]">
      <ProfileSection>
        <div className="text-center mb-8">
          <h1 className="sr-only">Family wishlists</h1>
          <p className="text-stone-600 dark:text-stone-400">
            Browse gift ideas for the whole family
          </p>
        </div>

        <div className="md:grid md:grid-cols-3 md:gap-6 mt-4">
          {wishLists.map(({ name, links }, index) => (
            <motion.div
              key={name}
              data-motion-entrance=""
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={
                shouldReduceMotion
                  ? { duration: 0 }
                  : { duration: 0.5, delay: index * 0.1 }
              }
              className="mb-4 md:mb-0 bg-stone-100 dark:bg-stone-900 rounded-lg shadow-md p-6
                hover:shadow-xl motion-safe:hover:scale-102 hover:bg-stone-50 dark:hover:bg-stone-600
                motion-safe:transition-all motion-safe:duration-200"
            >
              <div className="flex justify-between items-center mb-4">
                <h2 className="text-2xl font-bold text-center">{name}</h2>
                {canShare && (
                  <motion.button
                    aria-label={`Share ${name}’s wishlist`}
                    onClick={() => share(name)}
                    whileHover={shouldReduceMotion ? undefined : { scale: 1.1 }}
                    whileTap={shouldReduceMotion ? undefined : { scale: 0.9 }}
                    className="text-stone-600 dark:text-stone-400 hover:text-stone-800 dark:hover:text-stone-200"
                    title="Share wishlist"
                  >
                    <FontAwesomeIcon icon={faShare} />
                  </motion.button>
                )}
              </div>

              <div className="text-sm text-stone-500 dark:text-stone-400 mb-4">
                {links.length} {links.length === 1 ? "list" : "lists"} available
              </div>

              <ul className="space-y-3">
                {links.map(({ label, icon, href }) => (
                  <motion.li
                    key={label}
                    whileHover={
                      shouldReduceMotion ? undefined : { scale: 1.02 }
                    }
                  >
                    <ProfileLink href={href}>
                      <div
                        className="flex items-center gap-3 p-3 rounded-md hover:bg-stone-200
                        dark:hover:bg-stone-700 transition-colors"
                      >
                        <div
                          className="w-8 h-8 flex items-center justify-center
                          bg-stone-200 dark:bg-stone-700 rounded-full"
                        >
                          <FontAwesomeIcon icon={icon} className="w-4 h-4" />
                        </div>
                        <span className="font-medium">{label}</span>
                      </div>
                    </ProfileLink>
                  </motion.li>
                ))}
              </ul>
            </motion.div>
          ))}
        </div>
      </ProfileSection>
    </div>
  );
}
