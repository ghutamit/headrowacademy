import { cleanup, render, screen, waitFor, within } from "@testing-library/react";
import { afterEach, describe, expect, it, vi } from "vitest";
import { QueryClient } from "@tanstack/react-query";
import { RouterProvider, createMemoryHistory, createRouter } from "@tanstack/react-router";
import { routeTree } from "@/routeTree.gen";
import { site } from "@/data/site";

/** The Academy's own pages must never show a third-party platform's name to a visitor. */
async function renderBook() {
  const router = createRouter({
    routeTree,
    history: createMemoryHistory({ initialEntries: ["/book"] }),
    context: { queryClient: new QueryClient() },
  });
  await router.load();
  render(<RouterProvider router={router} />);
  await waitFor(() => expect(screen.getByRole("heading", { name: /book your place/i })).toBeTruthy());
}

const NOTICE = /payments aren.t available/i;

function paymentNotice() {
  return screen.getAllByRole("status").find((n) => NOTICE.test(n.textContent ?? ""));
}

describe("booking page payment notice", () => {
  afterEach(() => {
    cleanup();
    vi.unstubAllEnvs();
  });

  it("names no platform and no preview when a card cannot be taken", async () => {
    vi.stubEnv("VITE_PAYMENTS_CLIENT_TOKEN", "pk_test_local");
    await renderBook();
    const notice = paymentNotice();
    expect(notice?.textContent).toBeTruthy();
    expect(notice?.textContent).not.toMatch(/lovable/i);
    expect(notice?.textContent).not.toMatch(/preview/i);
    expect(screen.queryByText(/test mode/i)).toBeNull();
  });

  it("still gives the visitor a way to book while payments are down", async () => {
    vi.stubEnv("VITE_PAYMENTS_CLIENT_TOKEN", "pk_test_local");
    await renderBook();
    const notice = paymentNotice()!;
    expect(within(notice).getByRole("link", { name: /contact us/i })).toHaveAttribute("href", "/contact");
    expect(within(notice).getByRole("link", { name: site.phone })).toHaveAttribute("href", "tel:+447548315529");
  });

  it("says nothing once live payments are configured", async () => {
    vi.stubEnv("VITE_PAYMENTS_CLIENT_TOKEN", "pk_live_local");
    await renderBook();
    expect(screen.queryByText(NOTICE)).toBeNull();
  });
});
