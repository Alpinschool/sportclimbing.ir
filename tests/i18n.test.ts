import { describe, expect, it } from "vitest";
import {
  defaultLocale,
  localeMeta,
  localePath,
  locales,
  routeKeys,
  switchLocalePath,
} from "../packages/tcs-shared/locales";
import { getMessages } from "../packages/tcs-shared/i18n";

describe("locale routing", () => {
  it("keeps Persian at the domain root", () => {
    expect(defaultLocale).toBe("fa");
    expect(localePath("fa", "home")).toBe("/");
    expect(localePath("fa", "disciplines")).toBe("/disciplines/");
  });

  it("prefixes non-default locales", () => {
    expect(localePath("en", "home")).toBe("/en/");
    expect(localePath("ar", "contact")).toBe("/ar/contact/");
    expect(switchLocalePath("de", "programs")).toBe("/de/programs/");
  });

  it("marks fa/ar as RTL and others as LTR", () => {
    expect(localeMeta.fa.dir).toBe("rtl");
    expect(localeMeta.ar.dir).toBe("rtl");
    expect(localeMeta.en.dir).toBe("ltr");
    expect(localeMeta.fr.dir).toBe("ltr");
    expect(localeMeta.de.dir).toBe("ltr");
  });

  it("exposes unit route keys including disciplines", () => {
    expect(routeKeys).toContain("disciplines");
    expect(routeKeys).not.toContain("library");
  });
});

describe("translation catalogs", () => {
  it("exposes catalogs for every locale", () => {
    for (const locale of locales) {
      const messages = getMessages(locale);
      expect(messages.meta.siteName.length).toBeGreaterThan(0);
      expect(messages.meta.motherUrl).toBe("https://climbingschool.ir");
      expect(messages.nav.disciplines.length).toBeGreaterThan(0);
      expect(messages.sample.badge.length).toBeGreaterThan(0);
      expect(messages.disciplines.rock.title.length).toBeGreaterThan(0);
    }
  });

  it("uses brief-wording unit names and fields verbatim", () => {
    expect(getMessages("fa").meta.siteName).toBe("واحد سنگ‌نوردی ورزشی");
    expect(getMessages("en").meta.siteName).toBe("Sport climbing unit");
    expect(getMessages("ar").meta.siteName).toBe("وحدة التسلق الرياضي");
    expect(getMessages("fr").meta.siteName).toBe("unité d’escalade sportive");
    expect(getMessages("de").meta.siteName).toBe("Sportkletter-Einheit");
    expect(getMessages("fa").disciplines.rock.title).toBe("سنگ‌نوردی");
    expect(getMessages("fa").disciplines.wall.title).toBe("دیواره");
    expect(getMessages("fa").disciplines.sport.title).toBe("مسیرهای ورزشی");
    expect(getMessages("en").disciplines.rock.title).toBe("rock climbing");
    expect(getMessages("en").disciplines.wall.title).toBe("wall climbing");
    expect(getMessages("en").disciplines.sport.title).toBe("sport climbs");
    expect(getMessages("ar").disciplines.wall.title).toBe("التسلق على الجدار");
    expect(getMessages("fr").disciplines.sport.title).toBe("voies sportives");
    expect(getMessages("de").disciplines.sport.title).toBe("Sportrouten");
    expect(getMessages("en").cross.alpineHomeLink).toBe("Alpine unit");
    expect(getMessages("en").cross.skiHomeLink).toBe("Ski mountaineering unit");
    expect(getMessages("fa").meta.motherName).toBe("مدرسه کوهنوردی تهران");
    expect(getMessages("ar").meta.motherName).toBe("مدرسة طهران للجبال");
    expect(getMessages("fr").meta.motherName).toBe("École de montagne de Téhéran");
    expect(getMessages("de").meta.motherName).toBe("Teheraner Bergsteigerschule");
  });

  it("rejects invented glossary section labels and expanded ski fields", () => {
    for (const locale of locales) {
      const messages = getMessages(locale);
      expect(messages.meta.siteName).not.toMatch(
        /بخش|section|قسم|Section|Fachbereich/i,
      );
      expect(messages.cross.skiBridge).not.toMatch(
        /اسکی‌تورینگ|ski touring|ski de randonnée|Skitour/i,
      );
    }
  });
});
