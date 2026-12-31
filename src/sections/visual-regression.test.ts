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

  it("renders Benefits as a pinned, scroll-driven 3D flip sequence (like WE)", () => {
    const why = source("src/sections/WhyDifferent/WhyDifferent.tsx");
    expect(why).toContain('className="ee-bn-track"');
    expect(why).toContain('className="ee-bn-pin"');
    expect(why).toContain('className="ee-bn-stage"');
    expect(why).toContain("ee-bn-card");
    expect(why).toContain("rotateX(");
    expect(why).toContain('addEventListener("scroll"');
    expect(why).not.toContain("ee-why-rotation");
    expect(css).toContain(".ee-bn-track{position:relative;");
    expect(css).toContain(".ee-bn-pin{position:sticky;");
    expect(css).toContain(".ee-bn-stage{position:relative;");
    expect(css).toContain(".ee-bn-stage{position:relative;height:min(50vh,420px);perspective:2200px;");
    expect(css).toContain(".ee-bn-back{display:flex;");
    expect(why).toContain("benefitStackFrames(position,n)");
    expect(why).toContain("pose.layer");
    expect(why).toContain("pose.z");
    expect(css).toContain(".ee-bn-card{position:absolute;inset:0;height:100%");
    expect(why).toContain('className="ee-bn-face ee-bn-front"');
    expect(why).toContain('className="ee-bn-face ee-bn-back"');
    expect(css).toContain("@media(max-width:900px), (max-height:479px)");
  });
});
