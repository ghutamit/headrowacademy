import { describe, expect, it } from "vitest";
import { boptCourse, boptDates, statusLabel } from "@/data/courses";
import { guidedCourse } from "@/data/guided";
import { news } from "@/data/news";

describe("Course availability status", () => {
  it("shows BOPT MASTERCLASS as booking open", () => {
    expect(boptCourse.status).toBe("booking-open");
    expect(boptCourse.waitlist).toBe(false);
  });
  it("shows the confirmed BOPT date as booking open", () => {
    expect(boptDates[0]?.status).toBe("booking-open");
  });
  it("keeps the opening-soon wording on Guided Unlocked only", () => {
    expect(guidedCourse.status).toBe("coming-soon");
    expect(statusLabel[guidedCourse.status]).toBe("Coming Soon");
    expect(boptCourse.status).not.toBe("registration-soon");
  });
  it("states the confirmed BOPT date in the 2027 dates article", () => {
    const article = news.find(n => n.slug === "bopt-2027-dates");
    expect(article?.dateLabel).toBe("Thursday 4 February 2027");
    expect(article?.intro).toContain("Thursday 4 February 2027");
  });
});

import { bookingCourses } from "@/data/booking";
describe("guided unlocked booking", () => {
  it("is not bookable while only the live courses are", () => {
    expect(bookingCourses.find(c => c.id === "guided-unlocked")?.bookable).toBe(false);
    expect(bookingCourses.filter(c => c.bookable).map(c => c.id).sort()).toEqual(["bopt", "implant-ignite"]);
  });
});
