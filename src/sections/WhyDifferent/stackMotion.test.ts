import {describe,expect,it} from "vitest";
import {benefitStackFrames} from "./stackMotion";
describe("Single 360 degree benefit overlay",()=>{
 it("shows one full card at each completed step",()=>{
  for(let i=0;i<4;i++){
   const p=benefitStackFrames(i,4);
   expect(p.filter(x=>x.visible)).toHaveLength(1);
   expect(p[i]).toMatchObject({rotation:0,visible:true,z:0,layer:1});
  }
 });
 it("incoming card is above its predecessor with no other visible cards",()=>{
  for(const step of [.1,.25,.5,.75,.95,1.4,2.6]){
   const p=benefitStackFrames(step,4);
   expect(p.filter(x=>x.visible)).toHaveLength(2);
   const top=p.find(x=>x.layer===10)!;
   const settled=p.find(x=>x.layer===1)!;
   expect(top.z).toBeGreaterThan(settled.z);
   expect(top.rotation).toBeGreaterThan(-360);
   expect(top.rotation).toBeLessThan(0);
  }
 });
 it("makes exactly one monotonically increasing full revolution",()=>{
  const angles=Array.from({length:99},(_,i)=>benefitStackFrames((i+1)/100,4)[1].rotation);
  expect(angles.every((deg,i)=>i===0||deg>angles[i-1])).toBe(true);
  expect(angles[0]).toBeGreaterThan(-360);
  expect(angles.at(-1)).toBeLessThan(0);
 });
 it("hides older cards after replacement",()=>{
  const frames=benefitStackFrames(2.4,4);
  expect(frames.slice(0,2).every(x=>!x.visible)).toBe(true);
  expect(frames.slice(2).every(x=>x.visible)).toBe(true);
 });
});
