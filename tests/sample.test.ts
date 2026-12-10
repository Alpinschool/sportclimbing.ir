import { describe, expect, it } from "vitest";
import {
  sampleCourses,
  sampleEvents,
  sampleNews,
  samplePrograms,
  sampleReports,
} from "../src/data/sample";

describe("sample content markers", () => {
  it("marks every course as sample", () => {
    expect(sampleCourses.length).toBeGreaterThan(0);
    for (const course of sampleCourses) {
      expect(course.sample).toBe(true);
      expect(course.titles.en.toLowerCase()).toMatch(/sample|exemple|beispiel|نموذج|نمونه/);
    }
  });

  it("marks programs, events, reports, and news as sample", () => {
    for (const item of [
      ...samplePrograms,
      ...sampleEvents,
      ...sampleReports,
      ...sampleNews,
    ]) {
      expect(item.sample).toBe(true);
    }
  });
});
