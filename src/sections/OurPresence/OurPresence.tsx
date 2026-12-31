import { WORLD_COUNTRIES } from "./worldPaths";

const PRESENCE = [
  {code:"GBR",name:"United Kingdom",longitude:-3,latitude:54.6,offsetX:-29,offsetY:-19},
  {code:"FRA",name:"France",longitude:2.1,latitude:46.6,offsetX:-31,offsetY:30},
  {code:"BEL",name:"Belgium",longitude:4.6,latitude:50.7,offsetX:29,offsetY:26},
  {code:"NLD",name:"Netherlands",longitude:5.3,latitude:52.2,offsetX:60,offsetY:-26},
  {code:"IND",name:"India",longitude:78.4,latitude:22.8,offsetX:0,offsetY:0},
  {code:"SAU",name:"Saudi Arabia",longitude:45,latitude:24.2,offsetX:0,offsetY:0},
  {code:"CAN",name:"Canada",longitude:-106,latitude:56.8,offsetX:0,offsetY:0},
] as const;
const CODES=new Set<string>(PRESENCE.map(p=>p.code));
const W=1080,H=520;
function project(longitude:number,latitude:number) {
 return {x:(longitude+180)/360*W,y:(83-latitude)/145*H};
}

export function OurPresence(){
 return (
  <section id="our-presence" aria-labelledby="presence-title" className="ee-presence-section bg-[#f7f6f4]">
    <div className="container-emlen flex w-full flex-col items-center">
      <div className="max-w-[1120px] text-center">
        <p className="t-eyebrow mb-2">Our Presence</p>
        <h2 id="presence-title" data-ebe="presence_heading" data-ebe-html className="t-h2 ee-presence-title">Across borders. <span className="text-red">Connected by purpose.</span></h2>
        <p className="t-lead mt-3">Present across seven countries in Europe, Asia and North America.</p>
      </div>
      <div className="ee-presence-map relative mt-2 w-full max-w-[1320px]">
        <svg aria-hidden="true" className="block h-full w-full" viewBox="0 0 1080 520" preserveAspectRatio="xMidYMid meet">
          {[180,360,540,720,900].map(x=><line key={`lon-${x}`} x1={x} y1="0" x2={x} y2={H} stroke="#e7e2dd" strokeWidth=".8" strokeDasharray="4 7"/>)}
          {[104,208,312,416].map(y=><line key={`lat-${y}`} x1="0" y1={y} x2={W} y2={y} stroke="#e7e2dd" strokeWidth=".8" strokeDasharray="4 7"/>)}
          {WORLD_COUNTRIES.map(country=><path key={country.code+country.name} d={country.d}
            fill={CODES.has(country.code)?"#ed2024":"#e2dcd6"}
            stroke={CODES.has(country.code)?"#f7f6f4":"#f1ede9"}
            strokeWidth={CODES.has(country.code)?1.6:.95} strokeLinejoin="round"/>)}
          {PRESENCE.map(place=>{
            const p=project(place.longitude,place.latitude);
            if(!place.offsetX&&!place.offsetY)return null;
            return <line key={`leader-${place.code}`} x1={p.x} y1={p.y} x2={p.x+place.offsetX} y2={p.y+place.offsetY} stroke="#c8373b" strokeWidth="1.7" strokeDasharray="4 4"/>;
          })}
          {PRESENCE.map(place=>{
            const p=project(place.longitude,place.latitude);
            return <g key={place.code} transform={`translate(${p.x+place.offsetX} ${p.y+place.offsetY})`}>
              <path d="M0 2.5C-7 2.5 -12.5 8 -12.5 15c0 8.5 12.5 18.5 12.5 18.5s12.5 -10 12.5 -18.5C12.5 8 7 2.5 0 2.5Z" transform="translate(0 -33)" fill="#ed2024" stroke="#fff" strokeWidth="2"/>
              <circle cx="0" cy="-18" r="4.6" fill="#fff"/><circle cx="0" cy="-18" r="2.2" fill="#161616"/>
            </g>;
          })}
        </svg>
      </div>
      <ul className="ee-presence-countries" aria-label="Countries where we operate">
        {PRESENCE.map(place=><li key={place.code}><span aria-hidden="true" className="h-2 w-2 shrink-0 rounded-full bg-red"/>{place.name}</li>)}
      </ul>
    </div>
  </section>
 );
}
