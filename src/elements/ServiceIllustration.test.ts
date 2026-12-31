import { describe, expect, it } from "vitest";
import { readFileSync } from "node:fs";
import { join } from "node:path";
import { SERVICES } from "../content/services";

const read=(path:string)=>readFileSync(join(process.cwd(),path),"utf8");
const art=read("src/elements/ServiceIllustration.tsx");
const hero=read("src/sections/ServiceDetail/ServiceDetailHero.tsx");
const css=read("src/app/globals.css");

describe("Architectural illustrations for all Events services",()=>{
 it("supports every canonical service and gives each a two-sided illustration",()=>{
  for(const s of SERVICES)expect(art).toContain('case "'+s.slug+'"');
  expect(art).toContain('<ArchitecturalSetting slug={slug} side={side}/>');
  expect(art).toContain("executiveLounge()");
  expect(css).toContain(".ee-service-art-right{right:-45px;transform:none;}");
  expect(css).toContain("opacity:.71");
 });
 it("uses a plain eyebrow and drops the CXO description from the detail hero",()=>{
  expect(hero).toContain('<p className="ee-service-eyebrow">{service.name}</p>');
  expect(hero).not.toContain("service.heroSubheading");
  expect(css).toContain(".ee-service-eyebrow::before{display:none;content:none;}");
  expect(css).toContain("padding:0;background:none;border:0;border-radius:0;");
 });
 it("keeps the original enquiry actions and highlight component",()=>{
  expect(hero).toContain('<HeroHighlights capabilities={visual.highlights}/>');
  expect(hero).toContain('href="#enquiry"');
  expect(hero).toContain('href="#lead-magnet"');
 });
});
