"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { Logo } from "@/elements/Logo";
import { Button } from "@/elements/Button";
import { Chevron } from "@/elements/icons";
import { SERVICES } from "@/content/services";
import { cn } from "@/lib/utils";

const signature = SERVICES.filter((s) => s.menuGroup === "signature");
const global = SERVICES.filter((s) => s.menuGroup === "global");
const support = SERVICES.filter((s) => s.menuGroup === "support");

function MenuLink({ slug, label }: { slug: string; label: string }) {
  return (
    <Link
      href={`/services/${slug}/`}
      className="group flex min-h-11 items-center justify-between gap-2 border-b border-[#eee8e1] py-3 text-[14px] font-medium leading-snug text-[#262323] transition-[color,padding] duration-200 hover:pl-1 hover:text-red last:border-0"
    >
      <span>{label}</span>
      <Chevron className="h-3.5 w-3.5 shrink-0 text-[#8b8580] transition-transform group-hover:translate-x-1 group-hover:text-red" />
    </Link>
  );
}

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [megaOpen, setMegaOpen] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [mobileServices, setMobileServices] = useState(false);
  const megaRef = useRef<HTMLLIElement>(null);
  const closeTimer = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setMegaOpen(false);
        setMobileOpen(false);
      }
    };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, []);

  useEffect(() => {
    document.body.style.overflow = mobileOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [mobileOpen]);

  const openMega = () => {
    if (closeTimer.current) clearTimeout(closeTimer.current);
    setMegaOpen(true);
  };
  const scheduleClose = () => {
    if (closeTimer.current) clearTimeout(closeTimer.current);
    closeTimer.current = setTimeout(() => setMegaOpen(false), 120);
  };

  return (
    <header className="fixed inset-x-0 top-0 z-50">
      <div className="mx-auto w-[calc(100%-24px)] max-w-[1410px] pt-3 sm:w-[calc(100%-36px)] sm:pt-4">
        <nav
          aria-label="Primary"
          className={cn(
            "nav-glass relative flex min-h-[72px] items-center justify-between gap-4 rounded-full py-2 pl-4 pr-2 transition-[background-color,box-shadow,border-color] duration-300 sm:min-h-[76px] sm:pl-7 sm:pr-3",
            scrolled ? "nav-glass-solid shadow-float" : "shadow-card"
          )}
        >
          <Logo />

          {/* Desktop nav */}
          <ul className="hidden items-center gap-1 lg:flex">
            <li>
              <Link href="/about/" className="rounded-full px-4 py-2.5 text-[14px] font-medium text-ink/85 transition-[background-color,color,transform] duration-250 hover:-translate-y-0.5 hover:bg-white/60 hover:text-red">
                About Us
              </Link>
            </li>
            <li
              ref={megaRef}
              className="relative"
              onMouseEnter={openMega}
              onMouseLeave={scheduleClose}
              onFocus={openMega}
              onBlur={(e) => {
                if (!e.currentTarget.contains(e.relatedTarget as Node)) setMegaOpen(false);
              }}
            >
              <button
                type="button"
                aria-expanded={megaOpen}
                aria-haspopup="true"
                onClick={() => setMegaOpen((v) => !v)}
                className="flex items-center gap-2 rounded-full px-4 py-2.5 text-[14px] font-medium text-ink/85 transition-[background-color,color,transform] duration-250 hover:-translate-y-0.5 hover:bg-white/60 hover:text-red"
              >
                Our Services
                <span className={cn("transition-transform duration-300", megaOpen && "rotate-180")}>▾</span>
              </button>

              {/* Mega panel — kept inside the hoverable <li>, no gap */}
              <div
                className={cn(
                  "absolute left-1/2 top-full z-50 w-[min(92vw,1140px)] -translate-x-1/2 pt-2 transition-[opacity,transform,visibility] duration-250",
                  megaOpen ? "visible opacity-100 translate-y-0" : "invisible opacity-0 -translate-y-1"
                )}
              >
                <div className="grid grid-cols-[1.04fr_.87fr_.87fr_1.2fr] gap-0 rounded-[28px] border border-white bg-[linear-gradient(145deg,rgba(255,255,255,.985),rgba(255,253,249,.97))] p-[clamp(20px,2.4vw,34px)] shadow-[0_22px_65px_rgba(46,30,24,.16)] backdrop-blur-[28px]">
                  <div className="min-w-0 pr-6 pt-2">
                    <h2 className="font-[family-name:var(--font-heading)] text-[21px] font-semibold leading-[1.2] tracking-[-.035em] text-ink">Our Services</h2>
                    <p className="mt-4 max-w-[240px] text-[13px] leading-[1.7] text-mute">
                      Corporate event solutions built around your business objectives.
                    </p>
                    <Link href="/services/" onClick={()=>setMegaOpen(false)} className="group mt-6 inline-flex min-h-11 items-center gap-2 text-[13px] font-semibold text-red hover:text-red-dark">
                      Explore All Services <Chevron className="h-3.5 w-3.5 transition-transform group-hover:translate-x-1" />
                    </Link>
                  </div>
                  <div className="min-w-0 border-l border-[#eae5df] px-5 pt-2">
                    <h3 className="mb-3 font-[family-name:var(--font-heading)] text-[19px] font-semibold leading-tight tracking-[-.035em] text-ink">Signature Events</h3>
                    {signature.map((s) => <MenuLink key={s.slug} slug={s.slug} label={s.menuLabel} />)}
                  </div>
                  <div className="min-w-0 border-l border-[#eae5df] px-5 pt-2">
                    <h3 className="mb-3 font-[family-name:var(--font-heading)] text-[19px] font-semibold leading-tight tracking-[-.035em] text-ink">Global &amp; Flagship</h3>
                    {global.map((s) => <MenuLink key={s.slug} slug={s.slug} label={s.menuLabel} />)}
                  </div>
                  <div className="flex min-w-0 flex-col border-l border-[#eae5df] pl-5 pt-2">
                    <h3 className="mb-3 font-[family-name:var(--font-heading)] text-[19px] font-semibold leading-tight tracking-[-.035em] text-ink">Logistics</h3>
                    {support.map((s) => <MenuLink key={s.slug} slug={s.slug} label={s.menuLabel} />)}
                    <div className="group relative mt-5 overflow-hidden rounded-[22px] border border-white/85 bg-[linear-gradient(145deg,#fff2e7,#ffdab5)] p-5 shadow-[0_12px_28px_rgba(105,58,29,.10)]">
                      <span className="absolute -right-8 -top-8 h-28 w-28 rounded-full bg-white/40 blur-xl" aria-hidden="true"/>
                      <p className="relative font-[family-name:var(--font-heading)] text-[19px] font-bold tracking-[-.03em] text-ink">Have an event in mind?</p>
                      <p className="relative mt-2 text-[12px] leading-relaxed text-[#64544c]">Tell us what you're planning and we'll help shape the brief.</p>
                      <Link href="/contact/" onClick={()=>setMegaOpen(false)} className="relative mt-5 flex min-h-11 items-center justify-between gap-3 rounded-[12px] bg-ink px-4 text-[13px] font-semibold text-white transition-colors hover:bg-red">
                        Discuss Your Event <Chevron className="h-4 w-4" />
                      </Link>
                    </div>
                  </div>
                </div>
              </div>
            </li>
          </ul>

          <div className="flex items-center gap-2">
            <Link href="/upcoming-events/" className="hidden min-h-[44px] items-center rounded-full border border-white/75 bg-white/25 px-5 py-2 text-[13.5px] font-semibold text-ink/85 shadow-[inset_0_1px_0_rgba(255,255,255,0.65)] backdrop-blur-lg transition-[background-color,border-color,transform] hover:-translate-y-0.5 hover:border-red/20 hover:bg-white/55 lg:inline-flex">
              Upcoming Events
            </Link>
            <Button href="/contact/" withArrow className="hidden h-[44px] rounded-full px-5 sm:inline-flex">
              Discuss Your Event
            </Button>
            <button
              type="button"
              className="inline-flex h-11 w-11 items-center justify-center rounded-xl border border-line text-ink lg:hidden"
              aria-label={mobileOpen ? "Close navigation" : "Open navigation"}
              aria-expanded={mobileOpen}
              onClick={() => setMobileOpen((v) => !v)}
            >
              <span className="relative block h-3.5 w-5">
                <span className={cn("absolute left-0 h-[2px] w-5 bg-ink transition-all", mobileOpen ? "top-1.5 rotate-45" : "top-0")} />
                <span className={cn("absolute left-0 top-1.5 h-[2px] w-5 bg-ink transition-all", mobileOpen && "opacity-0")} />
                <span className={cn("absolute left-0 h-[2px] w-5 bg-ink transition-all", mobileOpen ? "top-1.5 -rotate-45" : "top-3")} />
              </span>
            </button>
          </div>
        </nav>
      </div>

      {/* Mobile drawer */}
      <div
        className={cn(
          "fixed inset-0 top-0 z-40 bg-ink/30 backdrop-blur-sm transition-opacity lg:hidden",
          mobileOpen ? "visible opacity-100" : "invisible opacity-0"
        )}
        onClick={() => setMobileOpen(false)}
      />
      <div
        className={cn(
          "fixed inset-x-3 top-[76px] z-40 overflow-hidden rounded-[24px] border border-line bg-white shadow-float transition-all lg:hidden",
          mobileOpen ? "visible translate-y-0 opacity-100" : "invisible -translate-y-2 opacity-0"
        )}
      >
        <nav aria-label="Mobile" className="max-h-[75vh] overflow-y-auto p-4">
          <Link href="/about/" onClick={() => setMobileOpen(false)} className="block rounded-xl px-3 py-3 text-[15px] font-medium text-ink">About Us</Link>
          <button
            type="button"
            onClick={() => setMobileServices((v) => !v)}
            aria-expanded={mobileServices}
            className="flex w-full items-center justify-between rounded-xl px-3 py-3 text-[15px] font-medium text-ink"
          >
            Our Services <span className={cn("transition-transform", mobileServices && "rotate-180")}>▾</span>
          </button>
          {mobileServices && (
            <div className="mb-1 ml-2 border-l border-line pl-2">
              <Link href="/services/" onClick={() => setMobileOpen(false)} className="block rounded-lg px-3 py-2 text-[14px] font-semibold text-red">All Services</Link>
              {SERVICES.map((s) => (
                <Link key={s.slug} href={`/services/${s.slug}/`} onClick={() => setMobileOpen(false)} className="block rounded-lg px-3 py-2 text-[14px] text-slate">
                  {s.menuLabel}
                </Link>
              ))}
            </div>
          )}
          <Link href="/upcoming-events/" onClick={() => setMobileOpen(false)} className="block rounded-xl px-3 py-3 text-[15px] font-medium text-ink">Upcoming Events</Link>
          <Link href="/contact/" onClick={() => setMobileOpen(false)} className="block rounded-xl px-3 py-3 text-[15px] font-medium text-ink">Contact</Link>
          <Button href="/contact/" className="mt-3 w-full">Discuss Your Event</Button>
        </nav>
      </div>
    </header>
  );
}
