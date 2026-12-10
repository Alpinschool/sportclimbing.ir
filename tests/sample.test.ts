import { describe, expect, it } from "vitest";
import {
  sampleCourses,
  sampleEvents,
  sampleNews,
  samplePrograms,
  sampleReports,
  sampleInstructors,
} from "../src/data/sample";

describe("content lists", () => {
  it("keeps course/program/event/report/news/instructor lists empty until confirmed", () => {
    expect(sampleCourses).toEqual([]);
    expect(samplePrograms).toEqual([]);
    expect(sampleEvents).toEqual([]);
    expect(sampleReports).toEqual([]);
    expect(sampleNews).toEqual([]);
    expect(sampleInstructors).toEqual([]);
  });
});
