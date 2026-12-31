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

  it("stacks the Why Us cards and flips each a full vertical 360 on scroll", () => {
    const why = source("src/sections/WhyDifferent/WhyDifferent.tsx");
    expect(why).toContain('className="ee-bn-stack');
    expect(why).toContain('className="ee-bn-flip"');
    expect(why).toContain('className="ee-bn-heroline"');
    expect(why).toContain("stack.classList.add(\"ee-bn-js\")");
    expect(why).toContain("new IntersectionObserver");
    expect(why).not.toContain("ee-why-rotation");
    expect(css).toContain(".ee-bn-card{--ac:#ED2024;position:sticky;");
    expect(css).toContain("@keyframes ee-bn-flipup");
    expect(css).toContain("transform:rotateX(0deg) translateY(0)");
    expect(css).toContain(".ee-bn-heroline{position:sticky;");
    expect(css).toContain("@media(prefers-reduced-motion:reduce)");
  });
});
