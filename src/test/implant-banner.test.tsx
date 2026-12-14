import { render, screen, waitFor } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { QueryClient } from "@tanstack/react-query";
import { RouterProvider, createRouter, createMemoryHistory } from "@tanstack/react-router";
import { routeTree } from "@/routeTree.gen";
import { programme } from "@/data/programme";

async function renderAt(path: string) {
  const router = createRouter({
    routeTree,
    history: createMemoryHistory({ initialEntries: [path] }),
    context: { queryClient: new QueryClient() },
  });
  await router.load();
  render(<RouterProvider router={router} />);
  await waitFor(() => expect(screen.getAllByText(programme.feeNotice).length).toBeGreaterThan(0));
}

describe("Implant Startup booking banner", () => {
  it("shows the fee and a Book Now action on the course banner", async () => {
    await renderAt("/implant-ignite");
    expect(screen.getByText("Course fee")).toBeInTheDocument();
    expect(screen.getAllByText("£7,795").length).toBeGreaterThan(0);
    expect(screen.getAllByRole("link", { name: /book now/i }).every(l => l.getAttribute("href") === "/book")).toBe(true);
  });

  it("shows the fee and a Book Now action on the homepage banner", async () => {
    await renderAt("/");
    expect(screen.getAllByText("£7,795").length).toBeGreaterThan(0);
    expect(screen.getAllByRole("link", { name: /book now/i })[0]).toHaveAttribute("href", "/book");
  });

  it("names the included kit and first ten implants prominently on the course page", async () => {
    await renderAt("/implant-ignite");
    expect(screen.getByText("Your Surgical Kit & First 10 Implants Included.")).toBeInTheDocument();
    expect(screen.getAllByText("Leader Medica FIVE standard surgical kit").length).toBeGreaterThan(0);
    expect(screen.getAllByText("10 Leader Medica implants").length).toBeGreaterThan(0);
    expect(screen.getAllByText("Included").length).toBeGreaterThan(1);
  });

  it("names the included kit and first ten implants on the homepage course card", async () => {
    await renderAt("/");
    expect(screen.getAllByText("Leader Medica FIVE standard surgical kit").length).toBeGreaterThan(0);
    expect(screen.getAllByText("10 Leader Medica implants").length).toBeGreaterThan(0);
    expect(screen.getAllByText("Included").length).toBeGreaterThan(1);
  });
});
