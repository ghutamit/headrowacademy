import { describe, expect, it } from "vitest";
import { boptCourse } from "@/data/courses";
import { bookingCourses } from "@/data/booking";

describe("Confirmed BOPT course fee", () => {
  it("costs £1,495", () => {
    expect(boptCourse.fee).toBe(1495);
  });
  it("is offered at £1,495 on the booking page", () => {
    expect(bookingCourses.find(c => c.id === "bopt")?.fee).toBe(1495);
  });
  it("stays positioned as natural-tooth preparation, not implant training", () => {
    expect(boptCourse.description).toMatch(/vertical natural-tooth preparation/);
    const copy = `${boptCourse.description} ${boptCourse.features.join(" ")} ${boptCourse.audience.join(" ")}`;
    expect(copy).not.toMatch(/implant/i);
  });
});