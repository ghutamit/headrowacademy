import { describe, expect, it } from "vitest";
import { programme, programmeBlocks, teachingDays } from "@/data/programme";
import { faculty } from "@/data/academy";
import { sourceDocuments } from "@/data/documents";

describe("Approved Implant Startup programme", () => {
  it("includes eight teaching days", () => { expect(programme.contactDays).toBe(8); expect(teachingDays.map(d => d.day)).toEqual([1,2,3,4,5,6,7,8]); });
  it("has four two-day blocks", () => { expect(programme.blocks).toBe(4); expect(programme.daysPerBlock).toBe(2); expect(programmeBlocks.map(b => b.days.map(d => d.day))).toEqual([[1,2],[3,4],[5,6],[7,8]]); });
  it("includes mentorship", () => { expect(programme.mentorshipIncluded).toBe(true); });
  it("includes a surgical kit", () => { expect(programme.surgicalKitIncluded).toBe(true); });
  it("includes ten implants as specified in Aman’s November brief", () => { expect(programme.implantsIncluded).toBe(10); });
  it("costs £7,795", () => { expect(programme.fee).toBe(7795); });
  it("includes hands-on training without an additional fee", () => { expect(programme.trainingAdditionalFee).toBe(0); });
  it("includes mentorship without an additional fee", () => { expect(programme.mentorshipAdditionalFee).toBe(0); });
  it("is not accredited", () => { expect(programme.accredited).toBe(false); });
  it("retains all seven supplied tutor records", () => { expect(faculty).toHaveLength(7); });
  it("retains the complete manufacturer PDFs", () => { expect([sourceDocuments.bopt.pages,sourceDocuments.il.pages,sourceDocuments.five.pages,sourceDocuments.mito.pages]).toEqual([8,100,24,44]); });
});
