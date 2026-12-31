import type { ReactNode } from "react";

/**
 * Original WE-style line-art vignettes — a furnished "scene" per service,
 * with a distinct composition on the left and right of the hero so the two
 * sides read as one setting rather than a mirrored motif.
 */
const RED = "#ed2024";

/** Refined executive boardroom: ring pendant, conference table, office chairs. */
function boardroomMeeting(): ReactNode {
 return <>
  {/* bold round pendant lamp on a cord — a thick ring with a little depth */}
  <path d="M176 26v16"/>
  <ellipse cx="176" cy="50" rx="47" ry="13"/>
  <ellipse cx="176" cy="55" rx="47" ry="13"/>
  <ellipse cx="176" cy="52" rx="26" ry="7"/>
  {/* conference table in perspective, with legs */}
  <path d="M104 126h144l24 42H80z"/>
  <path d="M104 126v3M248 126v3 M96 168v14M256 168v14 M120 168v11M232 168v11"/>
  {/* floral centrepiece on the table */}
  <path d="M171 148h10l-2 11h-6z"/>
  <path stroke="#ed2024" d="M176 148v-8 M172 146l-2-5 M180 146l2-5"/>
  <ellipse cx="176" cy="137" rx="3" ry="3" stroke="#ed2024"/>
  <ellipse cx="169" cy="140" rx="2.3" ry="2.3" stroke="#ed2024"/>
  <ellipse cx="183" cy="140" rx="2.3" ry="2.3" stroke="#ed2024"/>
  {/* two far office chairs — backs above the table edge */}
  <path d="M138 126v-14q0-11 13-11q13 0 13 11v14 M200 126v-14q0-11 13-11q13 0 13 11v14"/>
  {/* two near office chairs — curved back, pedestal and five-star castor base */}
  {[118,234].map(x=><g key={x}>
    <path d={`M${x-17} 190v-14q0-12 17-12q17 0 17 12v14z`}/>
    <path d={`M${x} 190v11`}/>
    <path d={`M${x} 201l-16 12M${x} 201l-6 13M${x} 201l6 13M${x} 201l16 12`}/>
    <ellipse cx={x-16} cy="214" rx="2" ry="2"/><ellipse cx={x-6} cy="215" rx="2" ry="2"/><ellipse cx={x+6} cy="215" rx="2" ry="2"/><ellipse cx={x+16} cy="214" rx="2" ry="2"/>
  </g>)}
 </>;
}

/** Companion presentation scene: framed bar-chart screen, lectern, guest chairs. */
function presentationStage(): ReactNode {
 return <>
  {/* suspended rectangular ceiling light panel, in perspective */}
  <path d="M312 20v10M360 20v10"/>
  <path d="M300 30h78l-12 16h-78z"/>
  {/* framed presentation screen */}
  <path d="M92 58h224v100H92z M104 69h200v78H104z"/>
  <path d="M116 149h176"/>
  {/* bar chart */}
  <path stroke="#ed2024" opacity=".72" d="M136 149v-30h20v30 M170 149v-48h20v48 M204 149v-62h20v62 M238 149v-40h20v40"/>
  {/* lectern with microphone */}
  <path d="M38 214l7-42h34l7 42z"/>
  <path d="M44 174h42"/>
  <path d="M63 170v-18"/>
  <ellipse cx="63" cy="147" rx="5" ry="5" stroke="#ed2024"/>
  {/* a tidy row of guest chairs — backrest, seat and legs */}
  {[116,160,204,248,292].map(x=><g key={x}>
   <path d={`M${x-9} 193v-23q0-3 3-3`}/>
   <path d={`M${x-11} 193h22 M${x-11} 198h22`}/>
   <path d={`M${x-9} 198v15 M${x+9} 198v15`}/>
  </g>)}
 </>;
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
   viewBox="0 0 410 240" preserveAspectRatio={side === "left" ? "xMinYMax meet" : "xMaxYMax meet"} aria-hidden="true" focusable="false">
   <g {...base}>
    <ArchitecturalSetting slug={slug} side={side}/>
    <path d="M5 217 H404" opacity=".35"/>
    {scene(slug, side)}
   </g>
  </svg>
 );
}
