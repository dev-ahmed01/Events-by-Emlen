import { readFileSync } from "node:fs";
import { join } from "node:path";
import { describe, expect, it } from "vitest";

const source = (path: string) => readFileSync(join(process.cwd(), path), "utf8");
const css = source("src/app/globals.css");

describe("home visual regression contracts", () => {
  it("keeps client logos as unboxed links", () => {
    const client = source("src/sections/ClientMarquee/ClientMarquee.tsx");
    expect(client).toContain('className="ee-client-logo-link');
    expect(css).toMatch(/\.ee-client-logo-link\s*\{[^}]*background:transparent!important/);
    expect(client).not.toContain("shadow-card transition-transform");
  });

  it("stops the home hero image immediately after the highlights", () => {
    const hero = source("src/sections/Hero/HomeHero.tsx");
    expect(hero).toContain("gap-8 pb-0 pt-[185px]");
    expect(hero).toContain("sm:pb-0");
    expect(css).toContain(".ee-home-hero:not(.ee-service-detail-hero) .ee-hero-highlights");
  });

  it("uses an identical glass overlay height for each top-row solution", () => {
    const solutions = source("src/sections/Solutions/Solutions.tsx");
    expect(solutions).toContain("ee-solutions-top-row");
    expect(css).toContain("#solutions .ee-solutions-top-row .ee-service-glass");
    expect(css).toContain("height:282px;");
    expect(css).toContain("max-height:282px;");
  });

  it("renders the Benefits block as clean WE-style two-column cards", () => {
    const why = source("src/sections/WhyDifferent/WhyDifferent.tsx");
    expect(why).toContain('className="ee-bn-grid"');
    expect(why).toContain('className="ee-bn-card"');
    expect(why).toContain('className="ee-bn-ico"');
    expect(why).toContain('className="ee-bn-ct"');
    // the WE cards are static: no scroll flip, no sticky-stack, no hero backdrop
    expect(why).not.toContain("ee-bn-flip");
    expect(why).not.toContain("ee-bn-heroline");
    expect(why).not.toContain("ee-why-rotation");
    expect(why).not.toContain("IntersectionObserver");
    expect(css).toContain(".ee-bn-grid{display:grid;");
    expect(css).toContain(".ee-bn-ico{");
    expect(css).not.toContain("@keyframes ee-bn-flipup");
  });
});
