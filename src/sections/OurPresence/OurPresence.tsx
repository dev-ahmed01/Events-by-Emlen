"use client";

import { useState } from "react";
import { SectionHeading } from "@/elements/SectionHeading";
import { WORLD_COUNTRIES } from "./worldPaths";

/**
 * Coordinates mark representative points within countries, NOT offices.
 * Western European pin heads are intentionally spread apart with thin guide
 * lines so Belgium and the Netherlands remain visible at world-map scale.
 */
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
const OPERATING_CODES = new Set<string>(PRESENCE.map((place) => place.code));

function project(longitude: number, latitude: number) {
  return {
    x: ((longitude + 180) / 360) * MAP_WIDTH,
    y: ((83 - latitude) / 145) * MAP_HEIGHT,
  };
}

function MapPin({ selected }: { selected: boolean }) {
  return (
    <svg aria-hidden="true" viewBox="0 0 40 52" className="h-[43px] w-[36px] drop-shadow-[0_5px_6px_rgba(107,18,18,0.25)]" fill="none">
      <path
        d="M20 2C9.5 2 1 10.5 1 21c0 12.8 19 28 19 28s19-15.2 19-28C39 10.5 30.5 2 20 2Z"
        fill="#ed2024"
        stroke="#fff"
        strokeWidth={selected ? "2.6" : "2"}
      />
      <circle cx="20" cy="20" r="7" fill="#fff" />
      <circle cx="20" cy="20" r="3.4" fill={selected ? "#161616" : "#ed2024"} />
    </svg>
  );
}

export function OurPresence() {
  const [selected, setSelected] = useState<string>("GBR");
  const activePlace = PRESENCE.find((place) => place.code === selected) ?? PRESENCE[0];

  return (
    <section id="our-presence" aria-labelledby="presence-title" className="bg-[#f7f6f4] py-20 sm:py-28">
      <div className="container-emlen">
        <div id="presence-title">
          <SectionHeading
            eyebrow="Our Presence"
            title={<>Across borders. <span className="text-red">Connected by purpose.</span></>}
            lead="Our presence spans seven countries across Europe, Asia and North America."
            align="center"
          />
        </div>

        <div className="mt-10 overflow-hidden rounded-[28px] border border-[#e9e4df] bg-white shadow-[0_20px_60px_rgba(30,26,24,0.055)] sm:mt-12 sm:rounded-[32px]">
          <div className="flex flex-wrap items-center justify-between gap-2 px-5 pt-6 sm:px-9 sm:pt-8">
            <span className="text-[11px] font-semibold uppercase tracking-[0.18em] text-[#857d78]">
              WHERE WE OPERATE
            </span>
            <span className="inline-flex items-center gap-2 rounded-full border border-[#f4d4d4] bg-[#fff7f6] px-4 py-2 text-[12px] font-semibold text-[#8b2224]" aria-live="polite" aria-atomic="true">
              <span className="h-2 w-2 rounded-full bg-[#ed2024]" aria-hidden="true" />
              {activePlace.name}
            </span>
          </div>
          <p className="px-5 pt-3 text-[12px] text-[#77716d] sm:px-9">Select a red pin or a country below to explore our presence.</p>

          <div className="mt-4 overflow-x-auto overscroll-x-contain pb-2 [scrollbar-width:thin]" tabIndex={0} aria-label="Scrollable world map of countries where Events by Emlen operates">
            <div className="relative mx-auto aspect-[1080/520] min-w-[760px] max-w-[1080px]">
              <svg
                aria-hidden="true"
                className="absolute inset-0 block h-full w-full"
                viewBox="0 0 1080 520"
                preserveAspectRatio="xMidYMid meet"
              >
                <defs>
                  <radialGradient id="presence-ocean" cx="55%" cy="42%" r="68%">
                    <stop offset="0%" stopColor="#fff" />
                    <stop offset="100%" stopColor="#f7f4f1" />
                  </radialGradient>
                </defs>
                <rect width="1080" height="520" fill="url(#presence-ocean)" />
                {[180, 360, 540, 720, 900].map((x) => (
                  <line key={`lon-${x}`} x1={x} y1={0} x2={x} y2={520} stroke="#eae5e1" strokeWidth="0.8" strokeDasharray="4 7" />
                ))}
                {[104, 208, 312, 416].map((y) => (
                  <line key={`lat-${y}`} x1={0} y1={y} x2={1080} y2={y} stroke="#eae5e1" strokeWidth="0.8" strokeDasharray="4 7" />
                ))}
                {WORLD_COUNTRIES.map((country) => {
                  const operating = OPERATING_CODES.has(country.code);
                  return (
                    <path
                      key={country.code + country.name}
                      d={country.d}
                      fill={operating ? (country.code === selected ? "#d91b20" : "#ed2024") : "#e2dcd6"}
                      stroke={operating ? "#fff" : "#faf8f6"}
                      strokeWidth={operating ? 1.6 : 0.95}
                      strokeLinejoin="round"
                      className="transition-colors duration-300"
                    />
                  );
                })}
                {PRESENCE.map((place) => {
                  const actual = project(place.longitude, place.latitude);
                  const displayX = actual.x + place.offsetX;
                  const displayY = actual.y + place.offsetY;
                  if (!place.offsetX && !place.offsetY) return null;
                  return (
                    <line
                      key={`line-${place.code}`}
                      x1={actual.x}
                      y1={actual.y}
                      x2={displayX}
                      y2={displayY}
                      stroke="#cb4545"
                      strokeWidth="1.6"
                      strokeDasharray="3 3"
                      strokeLinecap="round"
                    />
                  );
                })}
              </svg>

              {PRESENCE.map((place) => {
                const actual = project(place.longitude, place.latitude);
                const x = actual.x + place.offsetX;
                const y = actual.y + place.offsetY;
                const isSelected = selected === place.code;
                return (
                  <button
                    key={place.code}
                    type="button"
                    aria-label={`Show presence in ${place.name}`}
                    aria-pressed={isSelected}
                    title={place.name}
                    onClick={() => setSelected(place.code)}
                    className="group absolute z-10 flex h-[48px] w-[44px] -translate-x-1/2 -translate-y-full items-center justify-center rounded-xl outline-offset-2 transition-transform duration-300 hover:scale-110 focus-visible:outline-2 focus-visible:outline-[#ed2024]"
                    style={{ left: `${(x / MAP_WIDTH) * 100}%`, top: `${(y / MAP_HEIGHT) * 100}%` }}
                  >
                    <span className="sr-only">{place.name}</span>
                    <MapPin selected={isSelected} />
                  </button>
                );
              })}
            </div>
          </div>

          <div className="border-t border-[#eee9e5] bg-[#fdfcfa] px-5 py-5 sm:px-9 sm:py-7">
            <div className="flex flex-wrap items-center justify-center gap-2 sm:gap-3" aria-label="Our operating countries">
              {PRESENCE.map((place) => {
                const active = place.code === selected;
                return (
                  <button
                    key={place.code}
                    type="button"
                    onClick={() => setSelected(place.code)}
                    aria-pressed={active}
                    className={`inline-flex min-h-11 items-center gap-2.5 rounded-full border px-4 py-2.5 text-[12px] font-medium transition-[background-color,color,border-color,box-shadow] duration-300 sm:text-[13px] ${active ? "border-[#ed2024] bg-[#ed2024] text-white shadow-[0_6px_16px_rgba(237,32,36,0.16)]" : "border-[#e7e1dc] bg-white text-[#413b38] hover:border-[#ed2024]/40 hover:bg-[#fff4f2]"}`}
                  >
                    <span aria-hidden="true" className={`h-2 w-2 shrink-0 rounded-full ${active ? "bg-white" : "bg-[#ed2024]"}`} />
                    {place.name}
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
