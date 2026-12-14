/**
 * Booking agreement shown before payment, on the confirmation page and in the welcome email.
 * Wording supplied by the Academy (18 November 2026); keep it verbatim.
 */
export const bookingAgreement = {
  agree:
    "I have read and agree to Headrow Academy's Course Booking Terms & Conditions and Course Cancellation & Transfer Policy.",
  refund:
    "I understand that confirmed course bookings are ordinarily non-refundable, subject to my statutory rights. I may request one complimentary transfer to the next available date of the same course by giving at least 14 calendar days' written notice, subject to availability and written confirmation.",
  termsLabel: "Course Booking Terms & Conditions",
  termsPath: "/legal/terms",
  cancellationLabel: "Course Cancellation & Transfer Policy",
  cancellationPath: "/legal/cancellation",
} as const;
