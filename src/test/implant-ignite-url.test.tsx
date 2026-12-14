import { describe, expect, it } from "vitest";
import { QueryClient } from "@tanstack/react-query";
import { createRouter, createMemoryHistory } from "@tanstack/react-router";
import { routeTree } from "@/routeTree.gen";

function routerAt(path: string) {
  return createRouter({
    routeTree,
    history: createMemoryHistory({ initialEntries: [path] }),
    context: { queryClient: new QueryClient() },
  });
}

describe("Implant course address", () => {
  it("serves the course at /implant-ignite", async () => {
    const router = routerAt("/implant-ignite");
    await router.load();
    expect(router.state.location.pathname).toBe("/implant-ignite");
    expect(router.state.matches.some(m => m.routeId === "/implant-ignite")).toBe(true);
  });

  it("permanently redirects the retired /implant-startup address to the course", async () => {
    const router = routerAt("/implant-startup");
    await router.load();
    expect(router.state.location.pathname).toBe("/implant-ignite");
  });

  it("keeps the retired /level-7 address pointing at the same course", async () => {
    const router = routerAt("/level-7");
    await router.load();
    expect(router.state.location.pathname).toBe("/implant-ignite");
  });
});
