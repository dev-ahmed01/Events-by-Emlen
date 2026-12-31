import type { ReactNode } from "react";

/**
 * Original WE-style line-art vignettes — a furnished "scene" per service,
 * with a distinct composition on the left and right of the hero so the two
 * sides read as one setting rather than a mirrored motif.
 */
const RED = "#ed2024";

/** Delicate boardroom vignette, like the WE furnished office outline. */
function boardroomMeeting(): ReactNode {
 return <>
  <path d="M185 34V74 M153 86Q153 75 185 75Q217 75 217 86Z"/>
  <ellipse cx="185" cy="86" rx="31" ry="5" stroke={RED} opacity=".58"/>
  <path d="M90 169Q184 150 287 169L303 189H73Z"/>
  <path d="M88 184V218 M289 184V218 M102 218H280"/>
  {[113,152,222,264].map(x=><g key={x}>
    <path d={"M"+(x-17)+" 162v-23q0-10 17-10q17 0 17 10v23"}/>
    <path d={"M"+(x-14)+" 161v13M"+(x+14)+" 161v13"}/>
  </g>)}
  <path d="M183 169L179 155H194L190 169 M186 155V142"/>
  <path d="M186 147q-14-8-12-16M186 145q13-8 10-16" stroke={RED}/>
 </>;
}

/** CXO speaker room with a projection screen, lectern and neat audience rows. */
function presentationStage(): ReactNode {
 return <>
  <path d="M87 65H307V161H87Z M99 76H295V150H99Z" opacity=".65"/>
  <path d="M150 139V119H165V139 M182 139V100H197V139 M214 139V88H229V139" stroke={RED} opacity=".7"/>
  <path d="M140 139H239" opacity=".55"/>
  <path d="M47 173H94M57 173L61 213H81L85 173"/>
  <path d="M73 171v-19q0-10 8-10"/>
  <circle cx="84" cy="142" r="2.5" stroke={RED}/>
  {[136,175,214,253,292,331].map(x=><g key={x}>
    <path d={"M"+(x-14)+" 208v-30q0-8 14-8q14 0 14 8v30"}/>
    <path d={"M"+(x-17)+" 192h34 M"+(x-12)+" 208v12 M"+(x+12)+" 208v12"}/>
  </g>)}
  <path d="M26 221H373" opacity=".48"/>
 </>;
}

/** Draw the room itself, not merely an isolated event icon:
 * architectural window frames, panelled walls, lighting and furniture details.
 * The fine 1.85px WE-style outlines remain native vector paths at every size.
 */
function ArchitecturalSetting({slug,side}:{slug:string;side:"left"|"right"}):ReactNode {
 const left=side==="left";
 const isStage=slug==="award-shows"||slug==="business-launch";
 const isTravel=slug==="international-tours-delegations";
 return <g>
  <g opacity=".52" strokeWidth="1.45">
   {isStage?<>
    <path d="M16 209V38H394V209 M40 38V209 M372 38V209 M40 62H372"/>
    <path d="M52 79L73 126M350 79L330 126 M52 197L66 141M357 197L343 141" />
    <path d="M43 215H378" />
   </>:isTravel?<>
    <path d="M8 211V37H397V211 M14 64H391M150 64V211 M269 64V211"/>
    <path d="M17 208L122 70 M272 208L367 70" opacity=".6"/>
    <path d="M8 221H397"/>
   </>:<>
    <path d="M12 215V39H395V215 M12 39H395 M37 39V214 M187 39V214 M215 39V214 M370 39V214"/>
    <path d="M37 87H187 M215 87H370 M37 138H187 M215 138H370"/>
    <path d="M8 215H401" />
   </>}
  </g>
  <g opacity=".75">
   <path d="M352 213H388L383 229H357Z M370 212V139"/>
   <path d="M370 201Q388 185 397 173Q380 170 370 201 M370 193Q351 181 343 166Q359 170 370 193 M370 179Q382 164 382 147Q367 153 370 179 M370 164Q358 145 361 132Q373 141 370 164"/>
   <path d="M370 169L390 176 M370 192L351 172" opacity=".55"/>
  </g>
  {left?
   <g opacity=".65">
    <path d="M20 212H64V185Q62 174 53 174H33Q24 174 20 185Z M20 199H64 M26 212V222 M59 212V222"/>
    <path d="M32 174V163M53 174V163 M24 164H63" />
   </g>:
   <g opacity=".66">
    <path d="M49 213H94V193Q94 180 84 180H59Q49 180 49 193Z M49 203H94 M55 213V224M87 213V224"/>
    <path d="M57 180V168M86 180V168 M51 168H95" />
   </g>}
  <path stroke="#ffb900" strokeWidth="2.2" d={left?"M114 39V88M103 91H125":"M284 39V80M273 83H295"}/>
  <g opacity=".66">
   <path d={left?"M114 39V79 M95 93Q95 81 114 81Q133 81 133 93Z":"M284 39V71 M265 84Q265 72 284 72Q303 72 303 84Z"}/>
  </g>
 </g>;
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
 const base = { fill: "none", stroke: "#65605d", strokeWidth: 1.85, strokeLinecap: "round" as const, strokeLinejoin: "round" as const };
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
