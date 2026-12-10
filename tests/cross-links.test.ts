import { describe, expect, it } from "vitest";
import { locales } from "../packages/tcs-shared/locales";
import {
  expectedCrossSiteUrls,
  peerHasRoute,
  peerPath,
  siteOrigins,
  siteRoutes,
} from "../packages/tcs-shared/sites";

describe("peer site config", () => {
  it("lists only known mother routes (no disciplines)", () => {
    expect(peerHasRoute("mother", "library")).toBe(true);
    expect(peerHasRoute("mother", "about")).toBe(true);
    expect(peerHasRoute("mother", "disciplines")).toBe(false);
  });

  it("lists alpine and ski discipline routes", () => {
    expect(peerHasRoute("alpine", "disciplines")).toBe(true);
    expect(peerHasRoute("ski", "disciplines")).toBe(true);
    expect(peerHasRoute("alpine", "archive")).toBe(true);
  });
});

describe("peerPath deep links", () => {
  it("keeps language prefixes and falls back missing routes to home", () => {
    expect(peerPath("mother", "fa", "about")).toBe(
      "https://climbingschool.ir/about/",
    );
    expect(peerPath("mother", "en", "library")).toBe(
      "https://climbingschool.ir/en/library/",
    );
    expect(peerPath("alpine", "ar", "disciplines")).toBe(
      "https://logbook.rocks/ar/disciplines/",
    );
    expect(peerPath("mother", "de", "disciplines")).toBe(
      "https://climbingschool.ir/de/",
    );
  });

  it("emits only URLs whose route exists on the destination (or home fallback)", () => {
    for (const locale of locales) {
      for (const url of expectedCrossSiteUrls(locale)) {
        expect(url.startsWith("http")).toBe(true);
        const host = Object.values(siteOrigins).find((origin) =>
          url.startsWith(origin),
        );
        expect(host).toBeTruthy();
        const path = url.slice(host!.length);
        const parts = path.split("/").filter(Boolean);
        const maybeLocale = parts[0];
        const route =
          maybeLocale && (locales as readonly string[]).includes(maybeLocale)
            ? parts[1] ?? "home"
            : parts[0] ?? "home";
        const siteId = (Object.entries(siteOrigins).find(
          ([, origin]) => origin === host,
        ) ?? [])[0] as keyof typeof siteRoutes;
        if (route !== "home") {
          expect(peerHasRoute(siteId, route)).toBe(true);
        }
      }
    }
  });
});
