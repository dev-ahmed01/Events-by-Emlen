import { describe, expect, it } from "vitest";
import { readFileSync } from "node:fs";
import { join } from "node:path";

const read = (path: string) => readFileSync(join(process.cwd(), path), "utf8");
const component = read("src/sections/WhyDifferent/WhyDifferent.tsx");
const styles = read("src/app/globals.css");
const serviceTemplate = read("src/templates/ServiceDetailTemplate.tsx");

describe("Why Choose Us: one 360-degree hero-line flip", () => {
  it("retains the existing WE-style sticky stack structure and its content", () => {
    expect(component).toContain('className="ee-bn-stack"');
    expect(component).toContain('className="ee-bn-strip"');
    expect(component).toContain('className="ee-bn-body"');
    expect(component).toContain('className="ee-bn-points"');
    expect(component).toContain('className="ee-bn-photo"');
    expect(component).toContain("BENEFITS.map((benefit, i)");
    expect(styles).toContain("position:sticky;top:calc(98px + var(--i,0)*58px)");
  });

  it("spins the inner surface exactly once without rotating the sticky wrapper", () => {
    expect(component).toContain('"use client"');
    expect(component).toContain("IntersectionObserver");
    expect(component).toContain('card.classList.add("has-spun")');
    expect(component).toContain("observer.unobserve(card)");
    expect(component).toContain("observer.disconnect()");
    expect(styles).toContain(".ee-bn-card.has-spun .ee-bn-surface");
    expect(styles).toContain("@keyframes ee-bn-full-flip");
    expect(styles).toContain("transform:rotateX(180deg)");
    expect(styles).toContain("transform:rotateX(360deg)");
    expect(styles).not.toContain("transform:rotateX(78deg)");
    expect(styles).toContain("backface-visibility:hidden");
  });

  it("reveals the same service hero illustrations behind the rotating face", () => {
    expect(component).toContain('className="ee-bn-underlay"');
    expect(component).toContain('<ServiceIllustration slug={serviceSlug} side="left" />');
    expect(component).toContain('<ServiceIllustration slug={serviceSlug} side="right" />');
    expect(serviceTemplate).toContain('<WhyDifferent eyebrow="Why Choose Us" serviceSlug={service.slug}/>');
    expect(styles).toContain(".ee-bn-underlay .ee-service-art");
    expect(styles).toContain("background:transparent;");
  });

  it("keeps reduced-motion users on the static accessible card layout", () => {
    expect(component).toContain('prefers-reduced-motion: reduce');
    expect(styles).toContain(".ee-bn-surface,.ee-bn-card.has-spun .ee-bn-surface {animation:none;transform:none;}");
  });
});
