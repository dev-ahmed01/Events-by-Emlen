/** Pure visual state: one settled card plus at most one card spinning above it. */
export type CardPose={visible:boolean;rotation:number;y:number;z:number;scale:number;opacity:number;layer:number;interactive:boolean};
const clamp=(v:number,a:number,b:number)=>Math.min(b,Math.max(a,v));
const ease=(t:number)=>{const x=clamp(t,0,1);return x*x*x*(x*(x*6-15)+10);};
/** The next card performs one 360° spin per scroll step, directly OVER the current card. */
export function benefitStackFrames(progress:number,count:number):CardPose[]{
 if(count<1)return [];
 const p=clamp(Number.isFinite(progress)?progress:0,0,count-1);
 const base=Math.floor(p),part=p-base,e=ease(part),lift=Math.sin(Math.PI*e);
 return Array.from({length:count},(_,i)=>{
  if(i===base)return {visible:true,rotation:0,y:0,z:0,scale:1,opacity:1,layer:1,interactive:part===0};
  if(i===base+1 && part>0 && part<1)return {
   visible:true,rotation:-360*(1-e),y:32*(1-e),z:64+48*lift,
   scale:1+.025*lift,opacity:clamp(part/.09,0,1),layer:10,interactive:false,
  };
  return {visible:false,rotation:0,y:0,z:0,scale:1,opacity:0,layer:0,interactive:false};
 });
}
