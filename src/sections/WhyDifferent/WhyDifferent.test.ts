import { describe, expect, it } from "vitest";
import { readFileSync } from "node:fs";
import { join } from "node:path";

const read = (p: string) => readFileSync(join(process.cwd(), p), "utf8");
const component = read("src/sections/WhyDifferent/WhyDifferent.tsx");
const styles = read("src/sections/WhyDifferent/whyDifferent.css");
const serviceTemplate = read("src/templates/ServiceDetailTemplate.tsx");

describe("Why Choose Us: WE managed-office pinned 360-degree cards", () => {
  it("preserves all existing content and photography", () => {
    expect(component).toContain("Events built around your goals");
    expect(component).toContain("One team, from idea to delivery");
    expect(component).toContain("Flexible support, at every stage");
    expect(component).toContain("Clarity from the first conversation");
    expect(component).toContain("/images/services/cxo-meetups.jpg");
    expect(component).toContain("/images/services/award-shows.jpg");
    expect(component).toContain("/images/services/business-networking.jpg");
    expect(component).toContain("/images/services/venue-hotel-booking.jpg");
    expect(component).toContain("benefit.points.map");
    expect(serviceTemplate).toContain("WhyDifferent");
  });
  it("uses WE's pinned scroll stack and smooth 360 rotation rather than entrance observers", () => {
    expect(component).toContain("sectionRef");
    expect(component).toContain("requestAnimationFrame");
    expect(component).toContain("smootherstep");
    expect(component).toContain("-360 * (1 - eased)");
    expect(component).toContain("stageH * 0.5 - rest");
    expect(styles).toContain("position:sticky;top:0;height:100vh");
    expect(styles).toContain("transform-style:preserve-3d");
    expect(component).not.toContain("IntersectionObserver");
  });
  it("shows the current benefit title on the real dark reverse face", () => {
    expect(component).toContain("ee-we-back");
    expect(component).toContain("{benefit.title}</span>");
    expect(styles).toContain("transform:rotateX(180deg)");
    expect(styles).toContain("backface-visibility:hidden");
  });
  it("has a static readable fallback for mobile and reduced motion", () => {
    expect(styles).toContain("prefers-reduced-motion:reduce");
    expect(styles).toContain(".ee-we-back{display:none}");
    expect(component).toContain("prefers-reduced-motion: no-preference");
  });
});
