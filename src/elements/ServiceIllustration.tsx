import type { ReactNode } from "react";

/**
 * Original WE-style line-art vignettes — a furnished "scene" per service,
 * with a distinct composition on the left and right of the hero so the two
 * sides read as one setting rather than a mirrored motif.
 */
const RED = "#ed2024";

/** A seated guest: head, shoulders and a hint of a chair back behind them. */
function guest(x: number, y: number, near: boolean): ReactNode {
 const r = near ? 9 : 8;
 return (
  <g key={`${x}-${y}`}>
   {near ? (
    <path d={`M${x - 17} ${y + 30} v-20 q0 -13 17 -13 q17 0 17 13 v20`} opacity=".5" />
   ) : (
    <path d={`M${x - 12} ${y + 1} q12 -17 24 0`} opacity=".45" />
   )}
   <circle cx={x} cy={y} r={r} />
   <path d={`M${x - 15} ${y + 27} q15 ${near ? -23 : -22} 30 0`} />
   {!near && <path d={`M${x - 4} ${y + 14} l4 6 l4 -6`} opacity=".7" />}
  </g>
 );
}

/** A plate with a thin inner rim. */
function plate(x: number, y: number, w: number): ReactNode {
 return (
  <g key={`p${x}-${y}`}>
   <ellipse cx={x} cy={y} rx={w} ry={w * 0.3} />
   <ellipse cx={x} cy={y} rx={w * 0.52} ry={w * 0.16} opacity=".45" />
  </g>
 );
}

/** A dressed round banquet table with centrepiece, settings and guests. */
function banquetTable(cx: number): ReactNode {
 return (
  <>
   {/* ring chandelier with a warm red glow */}
   <path d={`M${cx} 22 v6`} />
   <path d={`M${cx} 28 L${cx - 23} 52 M${cx} 28 L${cx + 23} 52 M${cx} 28 L${cx} 53`} opacity=".8" />
   <ellipse cx={cx} cy="56" rx="27" ry="6.5" />
   <ellipse cx={cx} cy="56" rx="18" ry="3.8" stroke={RED} />
   {/* far guests, facing in */}
   {guest(cx - 48, 108, false)}
   {guest(cx, 100, false)}
   {guest(cx + 48, 108, false)}
   {/* table: cloth skirt, top rim and setting guide */}
   <path d={`M${cx - 95} 150 C${cx - 80} 191 ${cx - 40} 201 ${cx} 201 C${cx + 40} 201 ${cx + 80} 191 ${cx + 95} 150`} />
   <path d={`M${cx - 58} 171 v26 M${cx - 22} 179 v22 M${cx + 22} 179 v22 M${cx + 58} 171 v26`} opacity=".4" />
   <ellipse cx={cx} cy="150" rx="95" ry="29" />
   <ellipse cx={cx} cy="149" rx="73" ry="19" opacity=".4" />
   {/* place settings */}
   {plate(cx - 44, 137, 10)}
   {plate(cx, 133, 10)}
   {plate(cx + 44, 137, 10)}
   {plate(cx - 30, 166, 11)}
   {plate(cx + 30, 166, 11)}
   {/* two wine glasses */}
   <path d={`M${cx - 58} 136 q4 -8 8 0 v-1 l-4 7 -4 -7z`} opacity=".8" />
   <path d={`M${cx + 54} 136 q4 -8 8 0 v-1 l-4 7 -4 -7z`} opacity=".8" />
   {/* floral centrepiece in red */}
   <path d={`M${cx - 6} 150 l1.5 -12 h9 l1.5 12`} />
   <path d={`M${cx} 138 v-7 M${cx - 5} 140 l-5 -5 M${cx + 5} 140 l5 -5`} opacity=".7" />
   <circle cx={cx} cy="129" r="3" stroke={RED} />
   <circle cx={cx - 7} cy="133" r="2.4" stroke={RED} />
   <circle cx={cx + 7} cy="133" r="2.4" stroke={RED} />
   <circle cx={cx} cy="124" r="2.2" stroke={RED} />
   {/* near guests, backs to us */}
   {guest(cx - 32, 187, true)}
   {guest(cx + 32, 187, true)}
  </>
 );
}

function scene(slug: string, side: "left" | "right"): ReactNode {
 const L = side === "left";
 switch (slug) {
  case "cxo-meetups":
   // A refined round banquet table — dressed with a cloth, place settings,
   // a floral centrepiece and seated guests — one setting on each side.
   return banquetTable(L ? 158 : 252);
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
 const base = { fill: "none", stroke: "#a99e95", strokeWidth: 1.7, strokeLinecap: "round" as const, strokeLinejoin: "round" as const };
 return (
  <svg className={side === "left" ? "ee-service-art ee-service-art-left" : "ee-service-art ee-service-art-right"}
   viewBox="0 0 410 240" aria-hidden="true" focusable="false">
   <g {...base}>
    <path d="M5 217 H404" opacity=".5"/>
    {scene(slug, side)}
   </g>
  </svg>
 );
}
