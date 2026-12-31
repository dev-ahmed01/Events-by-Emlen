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

  it("renders Benefits as cards that flip as they stack one on top of another", () => {
    const why = source("src/sections/WhyDifferent/WhyDifferent.tsx");
    expect(why).toContain('className="ee-bn-stack"');
    expect(why).toContain("ee-bn-card");
    expect(why).toContain('style={{ "--i": i } as CSSProperties}');
    // Keep the sticky layout stable; spin only its inner face once using
    // IntersectionObserver (no scroll handler and no 78-degree tilt).
    expect(why).not.toContain('addEventListener("scroll"');
    expect(why).not.toContain("ee-bn-pin");
    expect(css).toContain(".ee-bn-stack{display:flex;flex-direction:column;");
    expect(css).toContain(".ee-bn-card{position:sticky;top:calc(98px + var(--i,0)*58px)");
    expect(css).toContain(".ee-bn-card{position:static;height:auto;}");
    expect(why).toContain("IntersectionObserver");
    expect(why).toContain('card.classList.add("has-spun")');
    expect(why).toContain("observer.unobserve(card)");
    expect(css).toContain("@keyframes ee-bn-full-flip");
    expect(css).toContain("transform:rotateX(360deg)");
    expect(css).not.toContain("transform:rotateX(78deg)");
  });
});
