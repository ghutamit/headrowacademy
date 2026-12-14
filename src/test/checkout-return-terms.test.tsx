import { describe, expect, it, vi } from "vitest";
import { render, screen, waitFor, within } from "@testing-library/react";
import { createMemoryHistory, createRouter, RouterProvider } from "@tanstack/react-router";
import { QueryClient } from "@tanstack/react-query";

vi.mock("@/lib/payments.functions", () => ({
  createCourseCheckout: vi.fn(),
  checkCoursePayment: vi.fn().mockResolvedValue({ status: "confirmed", course: "IMPLANT IGNITE", reference: "HA-TEST" }),
}));
vi.mock("@/lib/stripe", () => ({ getStripe: vi.fn(), getStripeEnvironment: () => "sandbox", isTestMode: () => false }));

describe("Booking confirmation page", () => {
  it("shows the booking terms once payment is confirmed", async () => {
    const { routeTree } = await import("@/routeTree.gen");
    const router = createRouter({ routeTree, history: createMemoryHistory({ initialEntries: ["/checkout/return?session_id=cs_test_1"] }), context: { queryClient: new QueryClient() } });
    await router.load();
    render(<RouterProvider router={router} />);
    await waitFor(() => expect(screen.getByText("Your booking is confirmed.")).toBeInTheDocument());
    const terms = screen.getByRole("region", { name: "Your booking terms" });
    expect(terms).toHaveTextContent("ordinarily non-refundable, subject to my statutory rights");
    expect(within(terms).getByRole("link", { name: "Course Booking Terms & Conditions" })).toHaveAttribute("href", "/legal/terms");
    expect(within(terms).getByRole("link", { name: "Course Cancellation & Transfer Policy" })).toHaveAttribute("href", "/legal/cancellation");
  });
});
