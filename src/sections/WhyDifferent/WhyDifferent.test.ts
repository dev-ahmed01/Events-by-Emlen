import { readFileSync } from "node:fs";
import { join } from "node:path";
import { describe, expect, it } from "vitest";

const component=readFileSync(join(process.cwd(),"src/sections/WhyDifferent/WhyDifferent.tsx"),"utf8");
const css=readFileSync(join(process.cwd(),"src/app/globals.css"),"utf8");

describe("360-degree Why Us card rotation",()=>{
  it("rotates through a complete 360 on each interaction",()=>{
    expect(css).toContain("animation:ee-why-full-spin 1.15s linear both;");
    expect(css).toContain("100%{transform:rotateY(360deg)}");
    expect(component).toContain('event.animationName !== "ee-why-full-spin"');
  });
  it("renders the opposite side at the midpoint and after completion",()=>{
    expect(component).toContain('stage="start"');
    expect(component).toContain('stage="middle"');
    expect(component).toContain('stage="finish"');
    expect(component).toContain("setShowBack(value => !value)");
    expect(css).toContain("transform:rotateY(180deg)!important");
  });
  it("supports pointer/touch/keyboard and respects reduced motion",()=>{
    expect(component).toContain("onPointerEnter={onEnter}");
    expect(component).toContain("onPointerLeave={onLeave}");
    expect(component).toContain("event.detail === 0");
    expect(component).toContain("prefers-reduced-motion: reduce");
    expect(component).not.toContain("halfTurns * 180");
  });
  it("uses local image backgrounds without broken image icons",()=>{
    expect(component).toContain("backgroundImage:");
    expect(css).toContain("background-size:cover;background-position:center;");
  });
});
