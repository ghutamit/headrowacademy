import { boptCourse, boptDates } from "./courses";
import { programme } from "./programme";
import { guidedCourse } from "./guided";

export const bookingCourses = [
  { id: "implant-ignite", priceId: "implant_ignite_full", title: programme.title, fee: programme.fee, when: programme.blockOne, venue: programme.venue, features: [programme.valueHeadline, `${programme.contactDays} in-person teaching days`, "Leading implant tutor mentorship included"], inclusions: programme.inclusions, to: "/implant-ignite" as const, bookable: true },
  { id: "bopt", priceId: "bopt_masterclass_full", title: boptCourse.title, fee: boptCourse.fee, when: boptDates[0]?.label ?? "TBC", venue: boptCourse.venue, features: boptCourse.features, inclusions: [] as string[], to: "/bopt" as const, bookable: true },
  { id: "guided-unlocked", priceId: "guided_unlocked_full", title: guidedCourse.title, fee: guidedCourse.fee, when: guidedCourse.dates, venue: guidedCourse.venue, features: guidedCourse.features, inclusions: [] as string[], to: "/guided-unlocked" as const, bookable: false },
];

export type BookingCourseId = "implant-ignite" | "bopt" | "guided-unlocked";

export const bookingPaymentPolicy = { vatExempt: true, instalmentCount: 3, instalmentSurcharge: 0.5, instalmentsEnabled: false };

export function instalmentQuote(fee: number) {
  const totalPence = Math.round(fee * 100 * (1 + bookingPaymentPolicy.instalmentSurcharge));
  return { totalPence, paymentPence: totalPence / bookingPaymentPolicy.instalmentCount };
}