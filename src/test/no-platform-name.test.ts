import { describe, expect, it } from "vitest";
import { readFileSync } from "node:fs";
import { site } from "@/data/site";

const read = (name: string) => readFileSync(`src/content/legal/${name}.md`, "utf8");

describe("Visitor-facing wording", () => {
  it("Privacy Policy does not name the website platform", () => {
    expect(read("privacy")).not.toMatch(/lovable/i);
  });
  it("Cookie Policy does not name the website platform", () => {
    expect(read("cookies")).not.toMatch(/lovable/i);
  });
  it("Privacy and Cookie Policies name Headrow Academy as collecting analytics for its own use", () => {
    for (const doc of ["privacy", "cookies"]) {
      expect(read(doc)).toContain("Headrow Academy collects this information for its own use");
    }
  });
});

describe("Footer social links", () => {
  it("shows no social media links for now", () => {
    expect("social" in site).toBe(false);
  });
});
