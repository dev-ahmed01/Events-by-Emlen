import { describe, expect, it } from "vitest";
import { SERVICES } from "../../content/services";
import { SERVICE_VISUALS } from "./function";

describe("service-detail visual/content parity", () => {
 it("covers every canonical service, without inventing a seventh service", () => {
  expect(Object.keys(SERVICE_VISUALS).sort()).toEqual(SERVICES.map(s=>s.slug).sort());
 });
 for (const service of SERVICES) {
  it(`${service.slug}: renders a full WE highlight row and seven format cards`, () => {
   const visual=SERVICE_VISUALS[service.slug];
   expect(visual).toBeTruthy();
   expect(visual.background).toContain("linear-gradient");
   expect(visual.lead.length).toBeGreaterThan(8);
   expect(visual.accent.length).toBeGreaterThan(8);
   expect(visual.highlights).toHaveLength(4);
   expect(visual.eventTypes).toHaveLength(7);
   expect(new Set(visual.eventTypes).size).toBe(7);
   for(const highlight of visual.highlights){
    expect(highlight.title.length).toBeGreaterThan(5);
    expect(highlight.body.length).toBeGreaterThan(12);
   }
  });
 }
});
