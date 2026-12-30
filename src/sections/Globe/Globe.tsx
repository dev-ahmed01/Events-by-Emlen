"use client";

import { useEffect, useRef } from "react";

// --- Rough continent mask: union of ellipses in (lon,lat) space. Approximate,
// but reads clearly as Earth once the sphere is dotted and rotating.
type Ell = [lon: number, lat: number, aLon: number, aLat: number];
const LAND: Ell[] = [
  [-100, 60, 45, 18], [-98, 39, 28, 12], [-152, 64, 14, 8], [-95, 20, 14, 10], // N. America
  [-42, 72, 16, 10], // Greenland
  [-62, -8, 18, 18], [-66, -36, 10, 18], // S. America
  [-2, 54, 5, 6], [15, 52, 22, 11], [18, 64, 12, 10], // UK, Europe, Scandinavia
  [18, 18, 26, 16], [24, -12, 18, 22], // Africa
  [45, 28, 14, 12], // Middle East
  [95, 62, 66, 16], [75, 45, 30, 12], [108, 34, 22, 14], // Russia, C.Asia, China
  [78, 22, 12, 12], [105, 12, 12, 10], // India, SE Asia
  [134, -25, 20, 12], [118, -2, 16, 6], [138, 37, 6, 8], [172, -42, 5, 8], // Australia, Indonesia, Japan, NZ
];

const isLand = (lon: number, lat: number) =>
  LAND.some(([l0, b0, al, ab]) => {
    const dl = ((lon - l0 + 540) % 360) - 180;
    return (dl * dl) / (al * al) + ((lat - b0) * (lat - b0)) / (ab * ab) < 1;
  });

type V3 = { x: number; y: number; z: number };
const toVec = (latDeg: number, lonDeg: number): V3 => {
  const la = (latDeg * Math.PI) / 180;
  const lo = (lonDeg * Math.PI) / 180;
  return { x: Math.cos(la) * Math.cos(lo), y: Math.sin(la), z: Math.cos(la) * Math.sin(lo) };
};

// Hub cities [lat, lon] and the arcs between them.
const HUBS: Record<string, [number, number]> = {
  LON: [51.5, -0.1], NYC: [40.7, -74], DXB: [25.2, 55.3], SIN: [1.3, 103.8],
  HKG: [22.3, 114.2], SYD: [-33.9, 151.2], JNB: [-26.2, 28], GRU: [-23.5, -46.6], TYO: [35.7, 139.7],
};
const ARCS: [string, string][] = [
  ["LON", "NYC"], ["LON", "DXB"], ["DXB", "SIN"], ["NYC", "GRU"], ["SIN", "SYD"], ["LON", "JNB"], ["DXB", "HKG"], ["HKG", "TYO"],
];

export function Globe({ className }: { className?: string }) {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);

    // Dot cloud (land only)
    const N = 4200;
    const golden = Math.PI * (3 - Math.sqrt(5));
    const dots: V3[] = [];
    for (let i = 0; i < N; i++) {
      const y = 1 - (i / (N - 1)) * 2;
      const r = Math.sqrt(1 - y * y);
      const t = i * golden;
      const x = Math.cos(t) * r;
      const z = Math.sin(t) * r;
      const lat = (Math.asin(y) * 180) / Math.PI;
      const lon = (Math.atan2(z, x) * 180) / Math.PI;
      if (isLand(lon, lat)) dots.push({ x, y, z });
    }

    const hubVecs = Object.fromEntries(Object.entries(HUBS).map(([k, [la, lo]]) => [k, toVec(la, lo)]));
    const slerp = (a: V3, b: V3, t: number): V3 => {
      const d = Math.max(-1, Math.min(1, a.x * b.x + a.y * b.y + a.z * b.z));
      const o = Math.acos(d);
      const so = Math.sin(o) || 1e-6;
      const s0 = Math.sin((1 - t) * o) / so;
      const s1 = Math.sin(t * o) / so;
      const x = a.x * s0 + b.x * s1, y = a.y * s0 + b.y * s1, z = a.z * s0 + b.z * s1;
      const m = Math.hypot(x, y, z) || 1;
      return { x: x / m, y: y / m, z: z / m };
    };

    let w = 0, h = 0, R = 0, cx = 0, cy = 0;
    const resize = () => {
      const rect = canvas.getBoundingClientRect();
      w = Math.max(1, rect.width); h = Math.max(1, rect.height);
      canvas.width = Math.round(w * dpr); canvas.height = Math.round(h * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      R = Math.min(w, h) * 0.42; cx = w / 2; cy = h / 2;
    };
    resize();
    const ro = new ResizeObserver(resize);
    ro.observe(canvas);

    let raf = 0;
    let a = -0.4;
    let last = performance.now();

    const rotY = (v: V3, ang: number): V3 => ({
      x: v.x * Math.cos(ang) + v.z * Math.sin(ang),
      y: v.y,
      z: -v.x * Math.sin(ang) + v.z * Math.cos(ang),
    });

    const render = (now: number) => {
      const dt = Math.min(0.05, (now - last) / 1000);
      last = now;
      if (!reduce) a += dt * 0.18;

      ctx.clearRect(0, 0, w, h);

      // Atmosphere glow
      const glow = ctx.createRadialGradient(cx, cy, R * 0.6, cx, cy, R * 1.25);
      glow.addColorStop(0, "rgba(237,32,36,0.16)");
      glow.addColorStop(1, "rgba(237,32,36,0)");
      ctx.fillStyle = glow;
      ctx.beginPath(); ctx.arc(cx, cy, R * 1.25, 0, Math.PI * 2); ctx.fill();

      // Sphere base
      const base = ctx.createRadialGradient(cx - R * 0.3, cy - R * 0.3, R * 0.1, cx, cy, R);
      base.addColorStop(0, "rgba(40,36,36,0.55)");
      base.addColorStop(1, "rgba(12,11,11,0.9)");
      ctx.fillStyle = base;
      ctx.beginPath(); ctx.arc(cx, cy, R, 0, Math.PI * 2); ctx.fill();

      // Land dots
      for (const d of dots) {
        const p = rotY(d, a);
        if (p.z <= 0) continue;
        const sx = cx + p.x * R;
        const sy = cy - p.y * R;
        const depth = p.z; // 0..1
        const rad = 0.5 + depth * 1.3;
        ctx.globalAlpha = 0.25 + depth * 0.6;
        ctx.fillStyle = depth > 0.75 ? "#ff5a45" : "#f3ede8";
        ctx.beginPath(); ctx.arc(sx, sy, rad, 0, Math.PI * 2); ctx.fill();
      }
      ctx.globalAlpha = 1;

      // Arcs + travelling pulses
      const SEG = 48;
      for (let ai = 0; ai < ARCS.length; ai++) {
        const [k0, k1] = ARCS[ai];
        const v0 = hubVecs[k0], v1 = hubVecs[k1];
        ctx.beginPath();
        let started = false;
        for (let s = 0; s <= SEG; s++) {
          const t = s / SEG;
          const lift = 1 + Math.sin(t * Math.PI) * 0.22; // arc rises off the surface
          const base3 = slerp(v0, v1, t);
          const p = rotY({ x: base3.x * lift, y: base3.y * lift, z: base3.z * lift }, a);
          if (p.z <= 0.02) { started = false; continue; }
          const sx = cx + p.x * R, sy = cy - p.y * R;
          if (!started) { ctx.moveTo(sx, sy); started = true; } else ctx.lineTo(sx, sy);
        }
        ctx.strokeStyle = "rgba(237,32,36,0.45)";
        ctx.lineWidth = 1.1;
        ctx.stroke();

        // pulse
        const pt = ((now / 2600) + ai * 0.17) % 1;
        const lift = 1 + Math.sin(pt * Math.PI) * 0.22;
        const b3 = slerp(v0, v1, pt);
        const pp = rotY({ x: b3.x * lift, y: b3.y * lift, z: b3.z * lift }, a);
        if (pp.z > 0.02) {
          const sx = cx + pp.x * R, sy = cy - pp.y * R;
          ctx.globalAlpha = 0.9;
          ctx.fillStyle = "#ff6a52";
          ctx.beginPath(); ctx.arc(sx, sy, 2.2, 0, Math.PI * 2); ctx.fill();
          ctx.globalAlpha = 0.3;
          ctx.beginPath(); ctx.arc(sx, sy, 5, 0, Math.PI * 2); ctx.fill();
          ctx.globalAlpha = 1;
        }
      }

      // Hub markers
      for (const k of Object.keys(hubVecs)) {
        const p = rotY(hubVecs[k], a);
        if (p.z <= 0) continue;
        const sx = cx + p.x * R, sy = cy - p.y * R;
        ctx.fillStyle = "#ffffff";
        ctx.globalAlpha = 0.85 * p.z + 0.15;
        ctx.beginPath(); ctx.arc(sx, sy, 1.6, 0, Math.PI * 2); ctx.fill();
        ctx.globalAlpha = 1;
      }

      if (!reduce) raf = requestAnimationFrame(render);
    };

    raf = requestAnimationFrame(render);
    if (reduce) render(performance.now());

    return () => {
      cancelAnimationFrame(raf);
      ro.disconnect();
    };
  }, []);

  return <canvas ref={canvasRef} className={className} aria-hidden="true" />;
}
