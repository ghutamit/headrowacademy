import { afterEach, describe, expect, it, vi } from "vitest";
import { needsAnswer, readChoice, saveChoices } from "@/lib/consent";

const DAY = 86_400_000;

describe("Cookie and privacy notice refresh", () => {
  afterEach(() => { vi.useRealTimers(); localStorage.clear(); });

  it("asks again 7 days after a visitor answers", async () => {
    vi.stubGlobal("fetch", vi.fn().mockRejectedValue(new Error("offline")));
    vi.useFakeTimers({ toFake: ["Date"] });
    vi.setSystemTime(new Date("2026-11-18T12:00:00Z"));
    saveChoices({ analytics: "granted" });
    expect(await needsAnswer(["analytics"])).toBe(false);
    vi.setSystemTime(new Date(Date.parse("2026-11-18T12:00:00Z") + 6 * DAY));
    expect(await needsAnswer(["analytics"])).toBe(false);
    vi.setSystemTime(new Date(Date.parse("2026-11-18T12:00:00Z") + 7 * DAY));
    expect(await needsAnswer(["analytics"])).toBe(true);
    // An expired acceptance no longer turns analytics on.
    expect(readChoice("analytics")).toBeNull();
  });
});
