import { describe, expect, it } from "vitest";
import { readFileSync } from "node:fs";
import { FORMSUBMIT_AJAX_URL, FORMSUBMIT_TO } from "../src/lib/contact";
import { getMessages } from "../packages/tcs-shared/i18n";
import { locales } from "../packages/tcs-shared/locales";

describe("FormSubmit contact endpoint", () => {
  it("targets me@kavehrs.com over FormSubmit AJAX", () => {
    expect(FORMSUBMIT_TO).toBe("me@kavehrs.com");
    expect(FORMSUBMIT_AJAX_URL).toBe(
      "https://formsubmit.co/ajax/me@kavehrs.com",
    );
    const source = readFileSync("src/components/ContactForm.astro", "utf8");
    expect(source).toContain("FORMSUBMIT_AJAX_URL");
    expect(source).toContain("_honey");
    expect(source).toContain("data-loading");
    expect(source).toContain("data-retry");
    expect(source).toContain("AbortController");
    expect(source).not.toContain("left: -10000px");
  });
});

describe("contact copy", () => {
  it("has no form-status or coming-soon disclaimers", () => {
    const forbidden = [
      "سرویس واقعی",
      "live service",
      "service réel",
      "Live-Dienst",
      "خدمة حية",
      "Accepted locally",
      "ارسال واقعی هنوز فعال نیست",
      "به‌زودی",
      "coming soon",
      "we'll be back",
      "when confirmed",
      "تأیید اطلاعات",
      "lorsque les informations",
      "sobald die Angaben",
    ];
    for (const locale of locales) {
      const blob = JSON.stringify(getMessages(locale));
      for (const bad of forbidden) {
        expect(blob.includes(bad), `${locale}: ${bad}`).toBe(false);
      }
      expect(getMessages(locale).contact.lead).toBe("");
      expect(getMessages(locale).contact.loading.length).toBeGreaterThan(0);
      expect(getMessages(locale).contact.retry.length).toBeGreaterThan(0);
    }
  });
});
