import { describe, expect, it } from "vitest";
import { render } from "@react-email/render";
import * as React from "react";
import { bookingAgreement } from "@/data/booking-terms";
import { template } from "@/lib/email-templates/booking-welcome";
import { legalPages } from "@/data/legal";

describe("Booking agreement", () => {
  it("uses the Academy's exact agreement wording", () => {
    expect(bookingAgreement.agree).toBe("I have read and agree to Headrow Academy's Course Booking Terms & Conditions and Course Cancellation & Transfer Policy.");
    expect(bookingAgreement.refund).toContain("one complimentary transfer to the next available date of the same course");
    expect(bookingAgreement.refund).toContain("at least 14 calendar days' written notice");
  });

  it("is included in the booking welcome email with links to both policies", async () => {
    const html = await render(React.createElement(template.component, template.previewData));
    expect(html).toContain("ordinarily non-refundable, subject to my statutory rights");
    expect(html).toContain("https://headrowacademy.uk/legal/terms");
    expect(html).toContain("https://headrowacademy.uk/legal/cancellation");
  });

  it("links to legal pages that hold the supplied policies, not placeholders", () => {
    for (const slug of ["terms", "cancellation", "privacy", "cookies", "website-terms", "clinical-disclaimer"]) {
      const page = legalPages.find((p) => p.slug === slug);
      expect(page?.source).toMatch(/Last updated: 18 November 2026/);
      expect(page?.source).not.toMatch(/\[Final legal wording/);
    }
  });
});
