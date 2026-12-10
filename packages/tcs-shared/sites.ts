import {
  defaultLocale,
  type Locale,
} from "./locales";

/** Peer sites in the Tehran Climbing School suite (URLs separate from UI copy). */
export const siteIds = ["mother", "alpine", "sport", "ski"] as const;
export type SiteId = (typeof siteIds)[number];

/** Route slugs known to exist on each peer (verified against main, 2026-12-10). */
export const siteRoutes = {
  mother: [
    "home",
    "about",
    "courses",
    "programs",
    "reports",
    "instructors",
    "news",
    "library",
    "contact",
  ],
  alpine: [
    "home",
    "about",
    "disciplines",
    "courses",
    "programs",
    "reports",
    "news",
    "archive",
    "contact",
    "account",
  ],
  sport: [
    "home",
    "about",
    "disciplines",
    "courses",
    "programs",
    "reports",
    "news",
    "contact",
  ],
  ski: [
    "home",
    "about",
    "disciplines",
    "courses",
    "programs",
    "reports",
    "news",
    "contact",
  ],
} as const;

export type PeerRoute = (typeof siteRoutes)[SiteId][number];

export const siteOrigins: Record<SiteId, string> = {
  mother: "https://climbingschool.ir",
  alpine: "https://logbook.rocks",
  sport: "https://sportclimbing.ir",
  ski: "https://skibergsteigen.ir",
};

export function peerHasRoute(site: SiteId, route: string): boolean {
  return (siteRoutes[site] as readonly string[]).includes(route);
}

/**
 * Deep link to a peer page in the same language.
 * Falls back to that site's language home when the route is missing.
 */
export function peerPath(
  site: SiteId,
  locale: Locale,
  route: string = "home",
): string {
  const origin = siteOrigins[site].replace(/\/$/, "");
  const resolved = peerHasRoute(site, route) ? route : "home";
  const segment = resolved === "home" ? "" : resolved;
  if (locale === defaultLocale) {
    return segment ? `${origin}/${segment}/` : `${origin}/`;
  }
  return segment ? `${origin}/${locale}/${segment}/` : `${origin}/${locale}/`;
}

/** All cross-site URLs this sport site may emit (for tests). */
export function expectedCrossSiteUrls(locale: Locale): string[] {
  const links: string[] = [];
  for (const route of [
    "home",
    "about",
    "courses",
    "programs",
    "library",
    "contact",
    "instructors",
  ] as const) {
    links.push(peerPath("mother", locale, route));
  }
  links.push(peerPath("alpine", locale, "home"));
  links.push(peerPath("alpine", locale, "disciplines"));
  links.push(peerPath("ski", locale, "home"));
  links.push(peerPath("ski", locale, "disciplines"));
  return links;
}
