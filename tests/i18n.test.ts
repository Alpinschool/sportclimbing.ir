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
      expect(messages.disciplines.rock.title.length).toBeGreaterThan(0);
      expect((messages as { sample?: unknown }).sample).toBeUndefined();
    }
  });

  it("uses unit-translations.md names and fields verbatim", () => {
    expect(getMessages("fa").meta.siteName).toBe("واحد سنگ‌نوردی و صعود ورزشی");
    expect(getMessages("en").meta.siteName).toBe(
      "Rock climbing and sport climbing unit",
    );
    expect(getMessages("ar").meta.siteName).toBe(
      "وحدة تسلق الصخور والتسلق الرياضي",
    );
    expect(getMessages("fr").meta.siteName).toBe(
      "unité d’escalade et d’escalade sportive",
    );
    expect(getMessages("de").meta.siteName).toBe(
      "Einheit für Felsklettern und Sportklettern",
    );
    expect(getMessages("fa").disciplines.rock.title).toBe("سنگ‌نوردی");
    expect(getMessages("fa").disciplines.wall.title).toBe("دیواره‌نوردی");
    expect(getMessages("fa").disciplines.sport.title).toBe("صعودهای ورزشی");
    expect(getMessages("en").disciplines.wall.title).toBe("wall climbing");
    expect(getMessages("en").disciplines.sport.title).toBe("sport climbs");
    expect(getMessages("ar").disciplines.wall.title).toBe("تسلق الجدران");
    expect(getMessages("fr").disciplines.wall.title).toBe("escalade de paroi");
    expect(getMessages("de").disciplines.wall.title).toBe("Wandklettern");
    expect(getMessages("fa").cross.alpineHomeLink).toBe("واحد آلپاین");
    expect(getMessages("fa").cross.skiHomeLink).toBe("واحد اسکی کوهستان");
    expect(getMessages("en").cross.skiHomeLink).toBe("Mountain skiing unit");
    expect(getMessages("de").cross.skiHomeLink).toBe("Bergski-Einheit");
  });

  it("rejects prior wrong unit labels and sample disclaimers in catalogs", () => {
    const forbidden = [
      "بخش صعودهای ورزشی",
      "Sport climbing section",
      "قسم التسلق الرياضي",
      "Fachbereich Sportklettern",
      "Section d’escalade sportive",
      "Sport climbing section",
      "Sport climbing unit",
      "Sportkletter-Einheit",
      "دیواره،",
      "دیواره و",
      "indoor climbing",
      "اسکی‌تورینگ",
      "ski touring",
      "Ski mountaineering unit",
      "داده نمونه",
      "Sample data",
      "بيانات نموذجية",
      "Données exemples",
      "Beispieldaten",
      "قابل جایگزینی",
      "replaceable",
      "قابل للاستبدال",
      "remplaçable",
      "austauschbar",
      "illustrative",
      "placeholderContact",
      "placeholderEmail",
      "(sample)",
      "(نمونه)",
      "(نموذج)",
      "(exemple)",
      "(Beispiel)",
      "مربیان نمونه",
      "Sample instructors",
      "مدربون نموذجيون",
    ];
    for (const locale of locales) {
      const messages = getMessages(locale);
      const blob = JSON.stringify(messages);
      expect(messages.meta.siteName).not.toBe("بخش صعودهای ورزشی");
      expect(messages.meta.siteName).not.toBe("قسم التسلق الرياضي");
      expect(messages.meta.siteName).not.toBe("Fachbereich Sportklettern");
      expect(messages.meta.siteName).not.toBe("Section d’escalade sportive");
      expect(messages.meta.siteName).not.toBe("واحد سنگ‌نوردی ورزشی");
      for (const bad of forbidden) {
        expect(blob.includes(bad), `${locale} still has: ${bad}`).toBe(false);
      }
    }
  });
});
