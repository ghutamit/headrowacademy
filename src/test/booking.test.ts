import { describe, expect, it } from "vitest";
import { bookingCourses } from "@/data/booking";

describe("Three course booking options", () => {
  it("offers BOPT at £1,495", () => { expect(bookingCourses.find(c => c.id === "bopt")?.fee).toBe(1495); });
  it("offers IMPLANT IGNITE at £7,795", () => { expect(bookingCourses.find(c => c.id === "implant-ignite")?.fee).toBe(7795); });
  it("names the included implants as a prominent inclusion in the IMPLANT IGNITE booking package", () => { expect(bookingCourses.find(c => c.id === "implant-ignite")?.inclusions).toContain("10 Leader Medica implants"); });
  it("names the included surgical kit as a prominent inclusion in the IMPLANT IGNITE booking package", () => { expect(bookingCourses.find(c => c.id === "implant-ignite")?.inclusions).toContain("Leader Medica FIVE standard surgical kit"); });
  it("keeps implant inclusions out of the BOPT and GUIDED UNLOCKED booking boxes", () => {
    expect(bookingCourses.find(c => c.id === "bopt")?.inclusions).toEqual([]);
    expect(bookingCourses.find(c => c.id === "guided-unlocked")?.inclusions).toEqual([]);
  });
  it("shows every booking box running at the Headrow Academy address", () => {
    const academy = "Headrow Academy, Unit 6, Cross York Street Studios, Cross York Street, Leeds LS2 7BL";
    expect(bookingCourses.map(c => c.venue)).toEqual([academy, academy, academy]);
  });
  it("shows the guided course date as TBC in its booking box", () => { expect(bookingCourses.find(c => c.id === "guided-unlocked")?.when).toBe("TBC"); });
  it("shows the confirmed implant and BOPT dates in their booking boxes", () => {
    expect(bookingCourses.find(c => c.id === "implant-ignite")?.when).toBe("Wednesday 27 and Thursday 28 January 2027");
    expect(bookingCourses.find(c => c.id === "bopt")?.when).toBe("Thursday 4 February 2027");
  });
});