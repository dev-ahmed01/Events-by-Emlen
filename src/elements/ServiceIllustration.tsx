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
  {/* Reference composition: the meeting room recedes from the outer LEFT edge.
      Use architectural perspective, never the front-facing trapezoid table. */}
  <g strokeWidth="1.65">
   <path d="M4 53L150 114v169M39 83l111 47M39 83v181M76 100v157M7 282h510"/>
   <path d="M150 114h82" opacity=".55"/>
   <path d="M117 131v105" opacity=".5"/>
  </g>
  {/* Circular ceiling pendant with a tiny, restrained red reflected line. */}
  <path d="M253 36v59" strokeWidth="1.45"/>
  <ellipse cx="253" cy="105" rx="65" ry="14"/>
  <ellipse cx="253" cy="111" rx="65" ry="14"/>
  <ellipse cx="253" cy="108" rx="43" ry="8"/>
  <path d="M221 113h64" stroke={RED} strokeWidth="1.5" opacity=".55"/>
  {/* Architectural potted plant, intentionally outside the copy area. */}
  <path d="M30 282h58l-8-28H38zM59 254V159"/>
  <path d="M59 226q-28-24-27-48 27 8 27 48M59 213q32-25 29-51-30 9-29 51M59 200q-22-25-17-48 23 11 17 48M59 192q21-31 17-55-23 17-17 55M59 244q-37-18-38-45 33 7 38 45M59 240q35-21 39-46-35 9-39 46"/>
  <path d="M59 225q-18-12-37-13M59 219q24-13 34-23M59 202q-13-15-17-31" strokeWidth="1.3"/>
  {/* Four clearly delineated conference chairs around a rectangular table. */}
  {[214,328].map(x => <g key={x}>
   <path d={`M${x-15} 219v-38q0-15 15-15t15 15v38`}/>
   <path d={`M${x-20} 219h40M${x-20} 227h40M${x-15} 227v13M${x+15} 227v13`}/>
  </g>)}
  <path d="M194 220h155l-8 13H201zM215 233v38M330 233v38M215 267h115"/>
  {[192,351].map(x => <g key={x}>
   <path d={`M${x-15} 246v-25q0-13 15-13t15 13v25M${x-18} 245h36`}/>
   <path d={`M${x} 246v22M${x} 268l-18 9M${x} 268l18 9M${x} 268v10`}/>
   <circle cx={x-18} cy="278" r="2"/><circle cx={x+18} cy="278" r="2"/>
  </g>)}
  {/* Small red flower vase: the only warm detail on the left. */}
  <path d="M264 206h11l-2 14h-7zM269 206v-17"/>
  <path d="M269 193l-8-8M270 197l9-10" stroke={RED} strokeWidth="1.3"/>
  <circle cx="261" cy="184" r="3" stroke={RED}/>
  <circle cx="269" cy="187" r="3" stroke={RED}/>
  <circle cx="280" cy="184" r="3" stroke={RED}/>
 </>;
}

/** Reference auditorium: suspended canopy, screen, lectern, six seated places. */
function presentationStage(): ReactNode {
 return <>
  <path d="M5 282h510"/>
  {/* Low-contrast slanted ceiling canopy in the upper right gutter. */}
  <path d="M176 85l294-69 30 14-292 79zM176 85v7l32 17"/>
  {[244,301,358,415].map(x=><ellipse key={x} cx={x} cy={85-(x-176)*.235} rx="2.9" ry="1.5"/>)}
  {/* Conference projection screen, thin architectural double outline. */}
  <path d="M236 115h214v119H236zM246 125h194v98H246z"/>
  <path d="M260 217h167M260 140h51M260 146h34" strokeWidth="1.2" opacity=".68"/>
  <path d="M285 217v-23h17v23M316 217v-36h17v36M347 217v-55h17v55M378 217v-40h17v40"
   stroke={RED} strokeWidth="1.6" opacity=".63"/>
  {/* Small speaker podium at screen's left with a gooseneck microphone. */}
  <path d="M84 281l10-54h35l10 54zM87 227h50M97 234h28"/>
  <path d="M113 226v-22q0-8 9-13l5-3" strokeWidth="1.4"/>
  <circle cx="129" cy="184" r="2.4" stroke={RED}/>
  {/* Exactly six identical audience chairs with even baseline and spacing. */}
  {[40,95,150,205,260,315].map(x=><g key={x}>
   <path d={`M${x-14} 282v-29q0-13 14-13t14 13v29`}/>
   <path d={`M${x-16} 262h32M${x-14} 271h28M${x-12} 271v11M${x+12} 271v11`}/>
  </g>)}
  {/* Side plant, contained at the outermost edge. */}
  <path d="M455 282h54l-6-25h-42zM482 256V170"/>
  <path d="M482 221q-26-20-29-45 25 5 29 45M482 213q25-23 27-48-29 6-27 48M482 199q-20-21-18-45 21 12 18 45M482 192q22-23 18-48-21 14-18 48M482 241q-32-17-32-38 29 8 32 38M482 235q31-19 34-37-32 7-34 37"/>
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
   viewBox={slug === "cxo-meetups" ? "0 0 520 300" : "0 0 410 240"} preserveAspectRatio={side === "left" ? "xMinYMax meet" : "xMaxYMax meet"} aria-hidden="true" focusable="false">
   <g {...base}>
    {slug !== "cxo-meetups" && <ArchitecturalSetting slug={slug} side={side}/>}
    {slug !== "cxo-meetups" && <path d="M5 217 H404" opacity=".35"/>}
    {scene(slug, side)}
   </g>
  </svg>
 );
}
