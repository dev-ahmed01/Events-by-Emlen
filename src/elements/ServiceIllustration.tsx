/** Subtle, original line-art motifs, one relevant illustration per service. */
export function ServiceIllustration({slug,side}:{slug:string;side:"left"|"right"}) {
 const base={fill:"none",stroke:"#a99e95",strokeWidth:1.7,strokeLinecap:"round" as const,strokeLinejoin:"round" as const};
 return (
 <svg className={side==="left"?"ee-service-art ee-service-art-left":"ee-service-art ee-service-art-right"}
  viewBox="0 0 410 240" aria-hidden="true" focusable="false">
  <g {...base}>
   <path d="M5 217 H404" opacity=".55"/>
   {slug==="cxo-meetups" && <>
    <ellipse cx="195" cy="166" rx="134" ry="30"/><path d="M69 166v18m252-18v18M112 193v18m166-18v18"/>
    {[80,155,230,305].map((x,i)=><g key={x}><circle cx={x} cy={i%2?90:97} r="16"/><path d={`M${x-24} 137 q24 -37 48 0 v13`}/></g>)}
    <path stroke="#ed2024" d="M179 161h35m-17-13v27"/>
   </>}
   {slug==="business-networking" && <>
    {[82,161,242,325].map((x,i)=><g key={x}><circle cx={x} cy={i%2?105:90} r="19"/><path d={`M${x-34} 178 q34 -57 68 0`}/></g>)}
    <path stroke="#ed2024" strokeDasharray="5 7" d="M82 82q40-60 79 0t81-5q38-55 83 0"/>
    <circle cx="200" cy="51" r="7" stroke="#ed2024"/>
   </>}
   {slug==="business-launch" && <>
    <path d="M83 185V46h245v139M70 185h270M104 68h203v83H104zM173 185v25h64v-25"/>
    <path stroke="#ed2024" d="M158 105l30-21 39 21-39 22-30-22zM188 127v19"/>
    <path d="M50 30l11 13M348 38l-14 13M345 96l19-2M50 92l-19-5"/>
   </>}
   {slug==="international-tours-delegations" && <>
    <circle cx="204" cy="129" r="92"/><ellipse cx="204" cy="129" rx="43" ry="92"/>
    <path d="M115 129h178M130 85h148M130 173h148"/>
    <path stroke="#ed2024" strokeDasharray="6 6" d="M65 50q110-70 258 28"/>
    <path stroke="#ed2024" d="m314 65 15 15-19 3M204 35v-17"/>
   </>}
   {slug==="award-shows" && <>
    <path d="M147 55h120v65q-4 47-60 55-58-9-60-55V55zM147 71H98v20q1 35 54 39M267 71h49v20q-1 35-54 39M207 176v27m-42 0h84v15h-84z"/>
    <path stroke="#ed2024" d="m207 75 10 19 21 3-15 15 4 22-20-10-20 10 4-22-15-15 21-3z"/>
    <path d="M85 41l10 15m226-13-13 15M60 108l18 7m256-7 18-6"/>
   </>}
   {slug==="venue-hotel-booking" && <>
    <path d="M95 209V66l109-38 108 38v143M86 209h237M119 86h170v122H119z"/>
    {[136,177,218,259].map(x=><g key={x}><rect x={x} y="105" width="22" height="30" rx="2"/><rect x={x} y="153" width="22" height="30" rx="2"/></g>)}
    <path stroke="#ed2024" d="M183 209v-31h46v31M193 52h27"/>
   </>}
  </g>
 </svg>
 );
}
