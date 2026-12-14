import { cleanup, render, screen, waitFor } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { QueryClient } from "@tanstack/react-query";
import { RouterProvider, createRouter, createMemoryHistory } from "@tanstack/react-router";
import { routeTree } from "@/routeTree.gen";
import { site, titanUrl } from "@/data/site";

const TITAN = "https://www.titanimplants.co.uk/";

async function renderAt(path: string) {
  const router = createRouter({
    routeTree,
    history: createMemoryHistory({ initialEntries: [path] }),
    context: { queryClient: new QueryClient() },
  });
  await router.load();
  render(<RouterProvider router={router} />);
  await waitFor(() => expect(screen.getAllByText(/HEADROW Academy/).length).toBeGreaterThan(0));
}

/** Every rendered Titan link must leave the site safely. */
function expectSafeExternal(links: HTMLElement[]) {
  expect(links.length).toBeGreaterThan(0);
  for (const link of links) {
    expect(link).toHaveAttribute("href", TITAN);
    expect(link).toHaveAttribute("target", "_blank");
    expect(link.getAttribute("rel")).toContain("noopener");
    expect(link.getAttribute("rel")).toContain("noreferrer");
  }
}

describe("Titan Implants link", () => {
  it("is held in site data as the real manufacturer address, not a placeholder", () => {
    expect(titanUrl).toBe(TITAN);
    expect(site.related.find((r) => r.label === "Titan Implants")?.href).toBe(TITAN);
  });

  it("links from the footer partner list on every page", async () => {
    await renderAt("/");
    expectSafeExternal(screen.getAllByRole("link", { name: /^titan implants/i }));
  });

  it("links from the resource hub's Explore Titan Implants action", async () => {
    await renderAt("/resources");
    expectSafeExternal(screen.getAllByRole("link", { name: /^explore titan implants/i }));
  });

  it("links from the About page's Titan Implants card", async () => {
    await renderAt("/about");
    expectSafeExternal(screen.getAllByRole("link", { name: /^titan implants/i }));
  });

  it("links from the implant course's included-kit section", async () => {
    await renderAt("/implant-ignite");
    expectSafeExternal(screen.getAllByRole("link", { name: /^explore titan implants/i }));
  });

  it("links from each system resource centre's catalogue section", async () => {
    for (const system of ["il", "five", "mito"] as const) {
      await renderAt(`/resources/${system}`);
      expectSafeExternal(screen.getAllByRole("link", { name: /^explore titan implants/i }));
      cleanup();
    }
  });

  it("links from the BOPT instruments reference section", async () => {
    await renderAt("/bopt");
    expectSafeExternal(screen.getAllByRole("link", { name: /^explore titan implants/i }));
  });
});
