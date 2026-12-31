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
  expect(art).toContain("boardroomMeeting()");
  expect(art).toContain("presentationStage()");
  expect(art).not.toContain("M12 215V39H395V215");
  expect(art).toContain('stroke: "#191919"');
  // Refined CXO scene: ring pendant + its own overhead light (no cone pendant for CXO).
  // Approved CXO composition: architectural perspective, ring pendant,
  // four meeting chairs, screen with chart, lectern and six audience seats.
  expect(art).toContain('<ellipse cx="253" cy="105"');
  expect(art).toContain('M4 53L150 114v169');
  expect(art).toContain('M176 85l294-69');
  expect(art).toContain('[40,95,150,205,260,315]');
  expect(art).toContain('viewBox={slug === "cxo-meetups" ? "0 0 520 300"');
  expect(css).toContain('.ee-service-detail-hero[data-service="cxo-meetups"] .ee-service-art{');
  expect(css).toContain('max-height:none;');
  expect(css).toContain('opacity:.27;');
  expect(art).toContain('const cxo = slug === "cxo-meetups"');
  expect(css).toContain(".ee-service-art-right{right:-20px;transform:none;");
  expect(css).toContain("max-height:320px;opacity:.36;");
  expect(css).toContain("mask-image:linear-gradient(to right,#000 0%,#000 70%,transparent 100%)");
  expect(css).toContain("mask-image:linear-gradient(to left,#000 0%,#000 70%,transparent 100%)");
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


describe("Understated WE-style service hero illustrations", () => {
 it("keeps outlines behind copy at every viewport width", () => {
  expect(css).toContain("bottom:250px;width:clamp(385px,40vw,600px)");
  expect(css).toContain("bottom:210px;opacity:.28;");
  expect(css).toContain("bottom:166px;width:280px;opacity:.16;");
  expect(hero).toContain('className="ee-home-hero ee-service-detail-hero');
  expect(hero).toContain('<ServiceIllustration slug={service.slug} side="left"/>');
  expect(hero).toContain('<ServiceIllustration slug={service.slug} side="right"/>');
 });
 it("renders a distinct, understated room for each of the six services", () => {
  for(const service of SERVICES) expect(art).toContain('case "'+service.slug+'"');
  expect(art).toContain("boardroomMeeting()");
  expect(art).toContain("presentationStage()");
  expect(art).toContain('<ArchitecturalSetting slug={slug} side={side}/>');
 });
});
