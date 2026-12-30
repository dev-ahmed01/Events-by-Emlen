import { WORLD_COUNTRIES } from "./worldPaths";

/** Representative points within operating countries, NOT office locations. */
const PRESENCE = [
  { code: "GBR", name: "United Kingdom", longitude: -3, latitude: 54.6, offsetX: -29, offsetY: -19 },
  { code: "FRA", name: "France", longitude: 2.1, latitude: 46.6, offsetX: -31, offsetY: 30 },
  { code: "BEL", name: "Belgium", longitude: 4.6, latitude: 50.7, offsetX: 29, offsetY: 26 },
  { code: "NLD", name: "Netherlands", longitude: 5.3, latitude: 52.2, offsetX: 60, offsetY: -26 },
  { code: "IND", name: "India", longitude: 78.4, latitude: 22.8, offsetX: 0, offsetY: 0 },
  { code: "SAU", name: "Saudi Arabia", longitude: 45.0, latitude: 24.2, offsetX: 0, offsetY: 0 },
  { code: "CAN", name: "Canada", longitude: -106, latitude: 56.8, offsetX: 0, offsetY: 0 },
] as const;

const MAP_WIDTH = 1080;
const MAP_HEIGHT = 520;
const OPERATING_CODES = new Set<string>(PRESENCE.map((p) => p.code));

function project(longitude: number, latitude: number) {
  return { x: ((longitude + 180) / 360) * MAP_WIDTH, y: ((83 - latitude) / 145) * MAP_HEIGHT };
}

export function OurPresence() {
  return (
    <section id="our-presence" aria-labelledby="presence-title" className="flex min-h-[100svh] flex-col justify-center bg-[#f7f6f4] py-16">
      <div className="container-emlen">
        <div className="text-center">
          <p className="t-eyebrow mb-3">Our Presence</p>
          <h2 id="presence-title" className="t-h2">Across borders. <span className="text-red">Connected by purpose.</span></h2>
          <p className="t-lead mx-auto mt-4 max-w-xl">Our presence spans seven countries across Europe, Asia and North America.</p>
        </div>

        <div className="mt-10 overflow-x-auto overscroll-x-contain [scrollbar-width:thin]">
          <div className="relative mx-auto aspect-[1080/520] min-w-[700px] max-w-[1120px]">
            <svg aria-hidden="true" className="absolute inset-0 block h-full w-full" viewBox="0 0 1080 520" preserveAspectRatio="xMidYMid meet">
              {[180, 360, 540, 720, 900].map((x) => (
                <line key={`lon-${x}`} x1={x} y1={0} x2={x} y2={520} stroke="#e7e2dd" strokeWidth="0.8" strokeDasharray="4 7" />
              ))}
              {[104, 208, 312, 416].map((y) => (
                <line key={`lat-${y}`} x1={0} y1={y} x2={1080} y2={y} stroke="#e7e2dd" strokeWidth="0.8" strokeDasharray="4 7" />
              ))}
              {WORLD_COUNTRIES.map((country) => {
                const operating = OPERATING_CODES.has(country.code);
                return (
                  <path
                    key={country.code + country.name}
                    d={country.d}
                    fill={operating ? "#ed2024" : "#e2dcd6"}
                    stroke={operating ? "#f7f6f4" : "#f1ede9"}
                    strokeWidth={operating ? 1.6 : 0.95}
                    strokeLinejoin="round"
                  />
                );
              })}
              {PRESENCE.map((place) => {
                const actual = project(place.longitude, place.latitude);
                if (!place.offsetX && !place.offsetY) return null;
                return (
                  <line key={`line-${place.code}`} x1={actual.x} y1={actual.y} x2={actual.x + place.offsetX} y2={actual.y + place.offsetY} stroke="#cb4545" strokeWidth="1.6" strokeDasharray="3 3" strokeLinecap="round" />
                );
              })}
              {PRESENCE.map((place) => {
                const actual = project(place.longitude, place.latitude);
                const x = actual.x + place.offsetX;
                const y = actual.y + place.offsetY;
                return (
                  <g key={place.code} transform={`translate(${x} ${y})`}>
                    <path d="M0 2.5C-7 2.5 -12.5 8 -12.5 15c0 8.5 12.5 18.5 12.5 18.5s12.5 -10 12.5 -18.5C12.5 8 7 2.5 0 2.5Z" transform="translate(0 -33)" fill="#ed2024" stroke="#fff" strokeWidth="2" />
                    <circle cx="0" cy="-18" r="4.6" fill="#fff" />
                    <circle cx="0" cy="-18" r="2.2" fill="#161616" />
                  </g>
                );
              })}
            </svg>
          </div>
        </div>

        <p className="mt-8 text-center text-[13px] font-medium tracking-wide text-mute">
          {PRESENCE.map((p) => p.name).join("  ·  ")}
        </p>
      </div>
    </section>
  );
}
