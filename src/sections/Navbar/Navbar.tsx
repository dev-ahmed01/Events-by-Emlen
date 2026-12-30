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
      className="block rounded-xl px-3 py-2 text-[14px] text-slate transition-colors hover:bg-paper hover:text-ink"
    >
      {label}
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
      <div className="mx-auto w-[calc(100%-24px)] max-w-[1460px] pt-3 sm:w-[calc(100%-36px)] sm:pt-3">
        <nav
          aria-label="Primary"
          className={cn(
            "nav-glass relative flex min-h-[70px] items-center justify-between gap-4 rounded-full py-2 pl-4 pr-2 transition-[background-color,box-shadow,border-color] duration-300 sm:pl-7 sm:pr-3",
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
                  "absolute left-1/2 top-full z-50 w-[min(92vw,1150px)] -translate-x-1/2 pt-2 transition-[opacity,transform,visibility] duration-250",
                  megaOpen ? "visible opacity-100 translate-y-0" : "invisible opacity-0 -translate-y-1"
                )}
              >
                <div className="grid grid-cols-4 gap-5 rounded-[30px] border border-white/80 bg-white/95 p-7 shadow-[0_25px_70px_rgba(30,20,18,0.17)] backdrop-blur-2xl">
                  <div className="pr-2">
                    <p className="t-eyebrow mb-2">What We Do</p>
                    <p className="text-[13px] leading-relaxed text-mute">
                      Corporate event solutions built around your business objectives.
                    </p>
                    <Link href="/services/" className="group mt-4 inline-flex items-center gap-1.5 text-[13px] font-semibold text-red hover:text-red-dark">
                      Explore All Services <Chevron className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5" />
                    </Link>
                  </div>
                  <div>
                    <p className="mb-1.5 px-3 text-[11px] font-semibold uppercase tracking-wider text-mute-2">Signature Events</p>
                    {signature.map((s) => <MenuLink key={s.slug} slug={s.slug} label={s.menuLabel} />)}
                  </div>
                  <div>
                    <p className="mb-1.5 px-3 text-[11px] font-semibold uppercase tracking-wider text-mute-2">Global &amp; Flagship</p>
                    {global.map((s) => <MenuLink key={s.slug} slug={s.slug} label={s.menuLabel} />)}
                  </div>
                  <div className="flex flex-col">
                    <p className="mb-1.5 px-3 text-[11px] font-semibold uppercase tracking-wider text-mute-2">Logistics</p>
                    {support.map((s) => <MenuLink key={s.slug} slug={s.slug} label={s.menuLabel} />)}
                    <div className="mt-auto rounded-2xl bg-red-soft p-4">
                      <p className="text-[13px] font-semibold text-ink">Have an event in mind?</p>
                      <p className="mt-1 text-[12px] text-mute">Tell us what you&apos;re planning.</p>
                      <Link href="/contact/" className="group mt-2 inline-flex items-center gap-1.5 text-[13px] font-semibold text-red hover:text-red-dark">
                        Discuss Your Event <Chevron className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5" />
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
