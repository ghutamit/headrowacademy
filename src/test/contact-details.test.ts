import { describe, expect, it } from "vitest";
import { site } from "@/data/site";
import { resources } from "@/data/resources";

describe("Academy contact details", () => {
  it("uses the confirmed Academy email address", () => {
    expect(site.email).toBe("info@headrowacademy.uk");
  });
  it("uses the live headrowacademy.uk web address for links and search listings", () => {
    expect(site.url).toBe("https://headrowacademy.uk");
  });
  it("shows no fill-in brackets in resource video lengths", () => {
    for (const r of resources) expect(r.duration ?? "").not.toMatch(/\[/);
  });
});

describe("Footer partner links", () => {
  it("has no HEADROW Dental link and no links that go nowhere", () => {
    expect(site.related.some((r) => r.label === "HEADROW Dental")).toBe(false);
    for (const r of site.related) expect(r.href).not.toBe("#");
  });
});
