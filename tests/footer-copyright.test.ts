import { describe, expect, it } from "vitest";
import { getMessages } from "../packages/tcs-shared/i18n";
import { locales } from "../packages/tcs-shared/locales";

describe("footer copyright catalog", () => {
  it("keeps Kavehrs.com spelling and localized conjunctions", () => {
    const expectedAnd: Record<string, string> = {
      fa: "و",
      en: "and",
      ar: "و",
      fr: "et",
      de: "und",
    };
    for (const locale of locales) {
      const t = getMessages(locale);
      expect(t.footer.kavehrsName).toBe("Kavehrs.com");
      expect(t.footer.kavehrsUrl).toBe("https://www.kavehrs.com");
      expect(t.footer.copyrightAnd).toBe(expectedAnd[locale]);
      expect(t.meta.motherName.length).toBeGreaterThan(0);
    }
    expect(getMessages("fa").meta.motherName).toBe("مدرسه کوهنوردی تهران");
  });
});
