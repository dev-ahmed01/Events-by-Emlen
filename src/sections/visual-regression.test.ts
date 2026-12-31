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

  it("allows each Why Us card to complete a 360 degree flip", () => {
    const why = source("src/sections/WhyDifferent/WhyDifferent.tsx");
    expect(why).toContain('stage="start"');
    expect(why).toContain('stage="middle"');
    expect(why).toContain('stage="finish"');
    expect(why).toContain("onPointerEnter={onEnter}");
    expect(why).toContain("onPointerLeave={onLeave}");
    expect(why).toContain("onClick={onActivate}");
    expect(why).toContain("aria-pressed={showBack}");
    expect(why).not.toContain("halfTurns * 180");
    expect(css).toContain("@keyframes ee-why-full-spin");
    expect(css).toContain("100%{transform:rotateY(360deg)}");
    expect(css).toContain("-webkit-backface-visibility:hidden");
    expect(css).toContain("@media(prefers-reduced-motion:reduce)");
  });
});
