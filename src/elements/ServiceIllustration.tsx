import type { ReactNode } from "react";

/**
 * Original WE-style line-art vignettes — a furnished "scene" per service,
 * with a distinct composition on the left and right of the hero so the two
 * sides read as one setting rather than a mirrored motif.
 */
const RED = "#ed2024";

/** Shared end plants keep both halves of the room on the same floor. */
function roomPlant(x: number) {
 return <g transform={`translate(${x} 280)`}>
  <path d="M-14-46h28q9 31 0 45h-28q-9-14 0-45ZM0-46v-65"/>
  <path d="M0-100q-18-36 0-63 18 27 0 63ZM0-81q-27-15-35-47 29 8 35 47ZM0-80q5-34 36-49-6 29-36 49ZM0-58q-29-10-35-33 27 5 35 33ZM0-58q11-27 35-33-6 22-35 33Z"/>
 </g>;
}

function swivelChair(x: number, mirror: boolean) {
 return <g transform={`translate(${x} 280) scale(${mirror ? -1 : 1} 1)`}>
  <path d="M-23-69q0-2 4-2 7 0 9 7l8 31h26q5 0 5 6t-6 5h-29q-8 0-10-10Z"/>
  <path d="M-7-45h21q5 0 5 5v7M3-22v13m-16 5 16-5 17 5M3-9v5"/>
  {[-13,3,20].map(dx=><ellipse key={dx} cx={dx} cy="-2" rx="3" ry="1.6"/>)}
 </g>;
}

function boardroomMeeting(): ReactNode {
 return <g strokeWidth="1.2">
  <path d="M14 9 175 74M14 18l158 62M6 43l154 51v163l-88 12M60 61v126M105 76v188" opacity=".72"/>
  {roomPlant(42)}
  <path d="M192 47v59"/><ellipse cx="192" cy="45" rx="3" ry="1.3"/>
  <ellipse cx="192" cy="118" rx="59" ry="12"/>
  <ellipse cx="192" cy="120" rx="56" ry="9" stroke={RED}/>
  <path d="M133 118v4c0 16 118 16 118 0v-4"/>
  {/* Far seats, bevelled tabletop and central pedestal. */}
  <path d="M193 228l-4-14q-1-5 4-5h19q4 0 5 4l2 14M277 227l2-14q1-4 5-4h19q5 0 4 5l-4 14"/>
  <path d="M134 230q112-7 233 0v5H134ZM235 236l-5 43h40l-6-43"/>
  <path d="M244 200h13q-7 5-1 17l-1 9h-10l-1-9q6-12 0-17ZM250 200v-19m-1 19-10-15m13 15 10-13"/>
  <g stroke={RED}>
   {[[239,184],[245,180],[251,177],[257,181],[263,185],[241,190],[256,188]].map(([x,y])=>
    <circle key={x} cx={x} cy={y} r="2.7"/>)}
  </g>
  {swivelChair(139,false)}{swivelChair(363,true)}
  <g fill="#fffaf7">
   {swivelChair(182,false)}{swivelChair(320,true)}
  </g>
 </g>;
}

function presentationStage(): ReactNode {
 return <g strokeWidth="1.2">
  {/* Recessed lights in a perspective ceiling panel. */}
  <path d="M186 79 376 28l67 15v13l-214 44-43-10Zm0 11 190-49 67 15M376 28v13"/>
  {[[241,88],[297,76],[365,60]].map(([x,y])=><ellipse key={x} cx={x} cy={y} rx="4" ry="1.6"/>)}
  <path d="M417 68v48M235 119l185-55" opacity=".6"/>
  <path d="M230 119l141-20v105H230ZM234 123l133-18v95H234Z"/>
  <path d="M247 180v-32m0 32h104M253 153h21m-21 5h15m-15 6h20" opacity=".55"/>
  {[13,22,32,46].map((h,i)=><rect key={h} x={285+i*17} y={180-h} width="10" height={h}
   fill={RED} fillOpacity={.35+i*.16} stroke={RED}/>)}
  <path d="M128 174h31l16 3v5l-16-3h-31ZM133 179v48m25-48v47m13-44v49M150 174q0-10 11-15"/>
  <ellipse cx="164" cy="157" rx="3.8" ry="1.7" transform="rotate(-35 164 157)"/>
  {[26,78,130,182,234,286,338].map(x=><g key={x} transform={`translate(${x} 280)`}>
   <path d="M0 0v-36q0-21 22-21t22 21V0M3 0v-31q0-12 11-12h16q11 0 11 12V0M3-20h38M3-17h38"/>
  </g>)}
  {roomPlant(418)}
 </g>;
}

/** Separate architectural vignettes, not a continuous room backdrop.
 * WE uses discrete drawings left and right of the headline. These subtle
 * finishing details keep the business-event artwork in the outer gutters.
 */
function ArchitecturalSetting({ slug, side }: { slug: string; side: "left" | "right" }): ReactNode {
 const left = side === "left";
 const ceremonial = slug === "award-shows" || slug === "business-launch";
 const cxo = slug === "cxo-meetups";
 return <>
  <g opacity=".68">
   <path d={left ? "M14 225H404" : "M5 225H398"} strokeWidth="1.5"/>
   {left ? <>
     <path d="M25 225h48l-5-15H30zM49 210v-78"/>
     <path d="M49 193q-24-15-29-40 24 4 29 40 M49 183q24-16 29-40-27 5-29 40 M49 166q-15-16-12-36 17 11 12 36"/>
     <path d="M49 155q16-15 12-35-16 12-12 35 M49 176q-21-9-23-31 19 4 23 31 M49 171q22-11 25-33-23 5-25 33"/>
     <path d="M49 190q-28-10-32-28 28 1 32 28 M49 187q28-11 32-29-29 2-32 29"/>
    </>:<>
     <path d="M349 225h46l-4-13h-38zM372 211v-80"/>
     <path d="M372 196q-24-15-28-34 20 2 28 34 M372 185q24-16 26-37-25 6-26 37 M372 167q-13-15-9-36 14 12 9 36"/>
     <path d="M372 157q13-14 9-33-14 11 -9 33 M372 178q-21-10-23-29 18 3 23 29"/>
     <path d="M372 192q-27-10-31-28 27 1 31 28 M372 189q27-11 31-29-28 2-31 29"/>
    </>}
   {!cxo && <path d={ceremonial ? (left ? "M90 76v41m-18 13q18-25 36 0" : "M295 65v47m-18 11q18-25 36 0") :
    (left ? "M124 36v55 M102 105q22-25 44 0" : "M292 35v56 M270 105q22-25 44 0")}/>}
  </g>
  {!cxo && <path d={left ? "M108 107h32" : "M276 107h32"} stroke="#ffb900" strokeWidth="2.2" opacity=".75"/>}
 </>;
}

function scene(slug: string, side: "left" | "right"): ReactNode {
 const L = side === "left";
 switch (slug) {
  case "cxo-meetups":
   // Subtle boardroom and presentation room, retaining the two-sided layout.
   return L ? boardroomMeeting() : presentationStage();
  case "business-networking":
   return L ? (
    <>
     {[70, 120, 240].map((x, i) => (
      <g key={x}><circle cx={x} cy={i === 1 ? 92 : 102} r={16}/><path d={`M${x - 28} 172q28-48 56 0`}/></g>
     ))}
     <path stroke={RED} strokeDasharray="4 7" d="M70 86q25-30 50 6t120-6"/>
     <circle cx="312" cy="150" r="7" stroke={RED}/>
    </>
   ) : (
    <>
     <path d="M150 208v-34h60v34"/><path d="M142 174h76"/>
     <path d="M150 174v-10a30 30 0 0 1 60 0v10"/>
     <path stroke={RED} d="M165 158h10v7a5 5 0 0 1-10 0z"/><path d="M190 158h10v7a5 5 0 0 1-10 0z"/>
     <circle cx="300" cy="120" r="15"/><path d="M276 182q24-42 48 0"/>
     <path stroke={RED} d="M300 135v20"/><rect x="292" y="150" width="16" height="12" rx="2" stroke={RED}/>
    </>
   );
  case "business-launch":
   return L ? (
    <>
     <path d="M78 190V54h250v136M64 190h278"/>
     <path d="M104 74h198v84H104z"/>
     <path stroke={RED} d="M150 134l34-40 34 40"/><path stroke={RED} d="M184 94v-18"/>
     <path d="M184 190v22h54v-22"/>
     <path stroke={RED} d="M60 40l10 12m292-6-12 12"/>
    </>
   ) : (
    <>
     <path d="M150 208v-70h54v70M140 208h74"/>
     <path d="M177 138v-16"/><path stroke={RED} d="M160 122h34l-9-16h-16z"/>
     <path d="M278 208v-30h40v30M268 208h60"/>
     <path stroke={RED} d="M298 178l12-22 12 22z"/>
     <path stroke={RED} d="M250 70l6 6m70-6-6 6M288 48v10"/>
    </>
   );
  case "international-tours-delegations":
   return L ? (
    <>
     <circle cx="150" cy="132" r="86"/><ellipse cx="150" cy="132" rx="40" ry="86"/>
     <path d="M64 132h172M78 92h144M78 172h144"/>
     <path stroke={RED} strokeDasharray="6 6" d="M70 70q100-56 180 18"/>
     <path stroke={RED} d="m242 78 14 12-17 4"/>
    </>
   ) : (
    <>
     <rect x="150" y="150" width="56" height="54" rx="6"/><path d="M168 150v-14h20v14"/>
     <path d="M150 170h56"/><path stroke={RED} d="M178 150v54"/>
     <path d="M262 204V128l34-16 34 16v76M252 204h92"/>
     <path d="M282 204v-40h28v40"/>
     <path stroke={RED} d="M296 112v-18"/><circle cx="296" cy="92" r="4" stroke={RED}/>
    </>
   );
  case "award-shows":
   return L ? (
    <>
     <path d="M118 70h64v34q-2 26-32 31-30-5-32-31V70z"/>
     <path d="M118 80H92v12q1 20 28 23M182 80h26v12q-1 20-28 23"/>
     <path d="M140 136h20v18m-30 0h40v12h-40z"/>
     <path stroke={RED} d="m150 78 7 14 15 2-11 11 3 16-14-8-14 8 3-16-11-11 15-2z"/>
    </>
   ) : (
    <>
     <path d="M150 208l20-70h120l-18 70z" stroke={RED}/>
     <path d="M168 150h104M160 178h118"/>
     <path d="M312 208v-66h36v66M304 208h52"/>
     <path d="M322 142v-16"/>
     <path stroke={RED} d="m330 112 4 9 10 1-7 7 2 10-9-5-9 5 2-10-7-7 10-1z"/>
    </>
   );
  case "venue-hotel-booking":
  default:
   return L ? (
    <>
     <path d="M86 206V72l104-36 104 36v134M76 206h228"/>
     <path d="M112 92h156v96H112z"/>
     {[128, 166, 204, 242].map((x) => (
      <g key={x}><rect x={x} y="108" width="20" height="26" rx="2"/><rect x={x} y="150" width="20" height="26" rx="2"/></g>
     ))}
     <path stroke={RED} d="M170 206v-28h40v28M180 58h20"/>
    </>
   ) : (
    <>
     <path d="M150 206v-40h88v40M140 206h108"/>
     <path d="M150 166v-20h88v20"/><path d="M150 176h88"/>
     <path stroke={RED} d="M240 150a8 8 0 0 1 16 0v8h-16z"/>
     <path d="M300 206v-30h44v30M292 206h60"/>
     <path d="M304 176v-20h36v20"/>
     <path stroke={RED} d="M322 150v-12"/><circle cx="322" cy="134" r="5" stroke={RED}/><path stroke={RED} d="M322 139v8"/>
    </>
   );
 }
}

export function ServiceIllustration({ slug, side }: { slug: string; side: "left" | "right" }) {
 const base = { fill: "none", stroke: "#191919", strokeWidth: 1.85, strokeLinecap: "round" as const, strokeLinejoin: "round" as const };
 return (
  <svg className={side === "left" ? "ee-service-art ee-service-art-left" : "ee-service-art ee-service-art-right"}
   viewBox={slug === "cxo-meetups" ? "0 0 450 280" : "0 0 410 240"} preserveAspectRatio={side === "left" ? "xMinYMax meet" : "xMaxYMax meet"} aria-hidden="true" focusable="false">
   <g {...base}>
    {slug !== "cxo-meetups" && <ArchitecturalSetting slug={slug} side={side}/>}
    {slug !== "cxo-meetups" && <path d="M5 217 H404" opacity=".35"/>}
    {scene(slug, side)}
   </g>
  </svg>
 );
}
