import { describe, expect, it } from "vitest";
import { guidedCourse, guidedMedia } from "@/data/guided";
import { bookingCourses } from "@/data/booking";
import { boptDates } from "@/data/courses";
import { programme } from "@/data/programme";
import { site } from "@/data/site";
import { verifiedCourse } from "@/lib/bookings.server";

describe("November three-course brief", () => {
  it("orders Implant, BOPT and Guided at the confirmed fees", () => {
    expect(bookingCourses.map(c => [c.id, c.fee])).toEqual([["implant-ignite", 7795], ["bopt", 1495], ["guided-unlocked", 1495]]);
  });
  it("delivers Guided Unlocked in one day", () => expect(guidedCourse.durationDays).toBe(1));
  it("includes a guided kit for each delegate", () => {
    expect(guidedCourse.kitIncluded).toBe(true);
    expect(guidedCourse.kit).toBe("Leader Medica FIVE guided surgery kit included for each delegate");
  });
  it("never substitutes the supplied conventional kit for the guided kit", () => {
    expect(guidedCourse.guidedKitImage).toBeNull();
    expect(guidedMedia.conventionalKit.src).not.toBe(guidedMedia.guide.src);
  });
  it("accepts a verified £1,495 Guided payment", () => {
    expect(verifiedCourse({ metadata: { courseId: "guided-unlocked" }, mode: "payment", currency: "gbp", amount_total: 149500 }).id).toBe("guided-unlocked");
  });
  it("rejects the wrong Guided payment amount", () => {
    expect(() => verifiedCourse({ metadata: { courseId: "guided-unlocked" }, mode: "payment", currency: "gbp", amount_total: 99500 })).toThrow("Payment does not match");
  });
  it("uses the updated Implant first-block dates", () => {
    expect(programme.dates).toBe("Wednesday 27 and Thursday 28 January 2027");
  });
  it("sets BOPT to 4 February 2027", () => expect(boptDates[0]?.date).toBe("2027-02-04"));
  it("counts down to the Implant start date", () => expect(site.campaign.launchDate.slice(0, 10)).toBe("2027-01-27"));
  it("shows Guided Unlocked dates as TBC", () => expect(guidedCourse.dates).toBe("TBC"));
  it("runs every course at the Headrow Academy address", () => {
    const academy = "Headrow Academy, Unit 6, Cross York Street Studios, Cross York Street, Leeds LS2 7BL";
    expect([programme.venue, guidedCourse.venue, boptDates[0]?.venue]).toEqual([academy, academy, academy]);
  });
});