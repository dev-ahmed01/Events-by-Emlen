"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { Logo } from "@/elements/Logo";
import { Button } from "@/elements/Button";
import { Chevron } from "@/elements/icons";
import { SERVICES } from "@/content/services";
import { cn } from "@/lib/utils";

type ServiceGroup = "signature" | "global" | "support";
const CATEGORIES = [
  { key:"signature", label:"Signature Events", caption:"Executive, networking and launch events" },
  { key:"global", label:"Global & Flagship", caption:"International programmes and award shows" },
  { key:"support", label:"Logistics", caption:"Venues, hotels and practical arrangements" },
] as const satisfies ReadonlyArray<{key:ServiceGroup;label:string;caption:string}>;

function MenuServiceLink({slug,label,onNavigate}:{slug:string;label:string;onNavigate:()=>void}) {
  return (
    <Link href={`/services/${slug}/`} onClick={onNavigate}
      className="ee-mega-service-link block min-h-[44px] border-b border-[#ece7e2] py-3 text-[13.5px] font-medium leading-[1.4] text-ink transition-colors last:border-none hover:text-red focus-visible:text-red">
      {label}
    </Link>
  );
}

export function Navbar() {
  const [scrolled,setScrolled]=useState(false);
  const [megaOpen,setMegaOpen]=useState(false);
  const [activeGroup,setActiveGroup]=useState<ServiceGroup>("signature");
  const [mobileOpen,setMobileOpen]=useState(false);
  const [mobileServices,setMobileServices]=useState(false);
  const megaRef=useRef<HTMLLIElement>(null);
  const closeTimer=useRef<ReturnType<typeof setTimeout>|null>(null);
  const closeMega=()=>setMegaOpen(false);

  useEffect(()=>{
    const onScroll=()=>setScrolled(window.scrollY>24);
    onScroll();window.addEventListener("scroll",onScroll,{passive:true});
    return ()=>window.removeEventListener("scroll",onScroll);
  },[]);
  useEffect(()=>{
    const onKey=(e:KeyboardEvent)=>{
      if(e.key==="Escape"){setMegaOpen(false);setMobileOpen(false);}
    };
    document.addEventListener("keydown",onKey);
    return ()=>document.removeEventListener("keydown",onKey);
  },[]);
  useEffect(()=>{
    document.body.style.overflow=mobileOpen?"hidden":"";
    return ()=>{document.body.style.overflow="";};
  },[mobileOpen]);
  useEffect(()=>()=>{if(closeTimer.current)clearTimeout(closeTimer.current);},[]);

  const openMega=()=>{
    if(closeTimer.current)clearTimeout(closeTimer.current);
    setMegaOpen(true);
  };
  const scheduleClose=()=>{
    if(closeTimer.current)clearTimeout(closeTimer.current);
    closeTimer.current=setTimeout(closeMega,130);
  };
  const selected=CATEGORIES.find(c=>c.key===activeGroup)??CATEGORIES[0];
  const selectedServices=SERVICES.filter(service=>service.menuGroup===activeGroup);
  const closeMobile=()=>{
    setMobileOpen(false);
    setMobileServices(false);
  };

  return (
    <header className="fixed inset-x-0 top-0 z-50">
      <div className="mx-auto w-[calc(100%-24px)] max-w-[1410px] pt-3 sm:w-[calc(100%-36px)] sm:pt-4">
        <nav aria-label="Primary"
          className={cn("nav-glass relative flex min-h-[72px] items-center justify-between gap-4 rounded-full py-2 pl-4 pr-2 transition-[background-color,box-shadow,border-color] duration-300 sm:min-h-[76px] sm:pl-7 sm:pr-3",scrolled?"nav-glass-solid shadow-float":"shadow-card")}>
          <Logo/>
          <ul className="hidden items-center gap-1 lg:flex">
            <li>
              <Link href="/about/" className="rounded-full px-4 py-2.5 text-[14px] font-medium text-ink/85 transition-colors hover:bg-white/60 hover:text-red">About Us</Link>
            </li>
            <li ref={megaRef} className="relative" onMouseEnter={openMega} onMouseLeave={scheduleClose}
              onFocus={openMega} onBlur={e=>{if(!e.currentTarget.contains(e.relatedTarget as Node))closeMega();}}>
              <button type="button" aria-haspopup="true" aria-expanded={megaOpen}
                aria-controls="events-services-mega"
                onClick={()=>setMegaOpen(value=>!value)}
                className={cn("flex min-h-11 items-center gap-2 rounded-full px-4 py-2 text-[14px] font-medium transition-colors",megaOpen?"text-red":"text-ink/85 hover:text-red")}>
                Our Services <span aria-hidden="true" className={cn("ee-nav-caret",megaOpen&&"is-open")}/>
              </button>
              <div id="events-services-mega" className={cn(
                  "ee-mega-panel absolute left-1/2 top-full z-50 w-[min(97vw,1400px)] -translate-x-1/2 pt-2 transition-[opacity,transform,visibility] duration-200",
                  megaOpen?"visible translate-y-0 opacity-100":"invisible -translate-y-1 opacity-0"
                )}>
                <div className="ee-mega-grid grid rounded-[30px] border border-white/95 bg-[rgba(255,254,252,.96)] p-[clamp(20px,2.25vw,32px)] shadow-[0_24px_62px_rgba(47,29,21,.14)] backdrop-blur-[30px]">
                  <div className="min-w-0 pr-4">
                    <h2 className="font-[family-name:var(--font-heading)] text-[18px] font-bold tracking-[-.035em] text-ink">Our Services</h2>
                    <p className="mt-4 max-w-[200px] text-[13.5px] leading-[1.75] text-mute">Corporate event solutions built around your business objectives.</p>
                    <Link href="/services/" onClick={closeMega} className="ee-mega-overview mt-6 inline-flex min-h-11 items-center gap-3 rounded-[13px] border border-[#e5ded8] bg-white px-4 py-2 text-[12.5px] font-semibold text-ink hover:border-red hover:text-red">
                      Explore all services <Chevron className="h-4 w-4"/>
                    </Link>
                  </div>
                  <div className="min-w-0 border-l border-[#e7e1dc] px-3">
                    <p className="mb-3 text-[11px] font-semibold uppercase tracking-[.12em] text-mute">Categories</p>
                    <div className="grid gap-1">
                      {CATEGORIES.map(category=><button key={category.key} type="button"
                        aria-pressed={activeGroup===category.key}
                        onMouseEnter={()=>setActiveGroup(category.key)}
                        onFocus={()=>setActiveGroup(category.key)}
                        onClick={()=>setActiveGroup(category.key)}
                        className={cn("ee-mega-category min-h-[54px] w-full rounded-[12px] px-3 py-3 text-left text-[14px] font-medium leading-snug transition-colors",activeGroup===category.key?"bg-[#fdf0ef] text-red":"text-ink hover:bg-[#fbf5f1] hover:text-red")}>
                        {category.label}
                      </button>)}
                    </div>
                  </div>
                  <div className="min-w-0 border-l border-[#e7e1dc] px-4">
                    <p id="events-service-list-title" className="mb-2 text-[12px] font-semibold text-ink">{selected.label}</p>
                    <div aria-labelledby="events-service-list-title" className="grid">
                      {selectedServices.map(service=><MenuServiceLink key={service.slug} slug={service.slug} label={service.menuLabel} onNavigate={closeMega}/>)}
                    </div>
                    <p className="mt-3 text-[11.5px] leading-[1.5] text-mute">{selected.caption}</p>
                  </div>
                  <div className="min-w-0">
                    <div className="ee-mega-offer flex h-full min-h-[206px] flex-col rounded-[20px] p-4">
                      <p className="text-[12px] font-semibold text-ink">Planning an event?</p>
                      <p className="mt-3 font-[family-name:var(--font-heading)] text-[clamp(21px,2.15vw,30px)] font-extrabold leading-[1.05] tracking-[-.045em] text-ink">One team.<br/>Every detail.</p>
                      <p className="mt-2 text-[12px] leading-[1.6] text-[#50473c]">Tell us your brief and we'll help you shape it.</p>
                      <Link href="/contact/" onClick={closeMega}
                        className="mt-auto flex min-h-11 items-center justify-between gap-2 rounded-[12px] bg-ink px-3 text-[12px] font-semibold text-white transition-colors hover:bg-red">
                        Talk with us <Chevron className="h-4 w-4"/>
                      </Link>
                    </div>
                  </div>
                  <div className="min-w-0">
                    <Link href="/services/award-shows/" onClick={closeMega}
                      className="ee-mega-feature group relative flex h-full min-h-[206px] flex-col justify-between overflow-hidden rounded-[20px] border border-[#f0e7dc] p-4 text-white"
                      style={{backgroundImage:"linear-gradient(180deg,rgba(18,14,16,.2),rgba(18,14,16,.8)),url('/images/services/award-shows.jpg')",backgroundSize:"cover",backgroundPosition:"center"}}>
                      <span className="text-[11px] font-semibold uppercase tracking-[.1em] text-white/85">Featured service</span>
                      <span className="block">
                        <strong className="block font-[family-name:var(--font-heading)] text-[21px] font-bold leading-tight text-white">Award Shows</strong>
                        <span className="mt-3 flex min-h-10 items-center justify-between rounded-[10px] bg-ink px-3 text-[12px] font-semibold text-white transition-colors group-hover:bg-red">
                          Explore service <Chevron className="h-4 w-4"/>
                        </span>
                      </span>
                    </Link>
                  </div>
                </div>
              </div>
            </li>
          </ul>
          <div className="flex items-center gap-2">
            <Link href="/upcoming-events/"
              className="hidden min-h-[44px] items-center rounded-full border border-white/75 bg-white/40 px-5 py-2 text-[13.5px] font-semibold text-ink/85 backdrop-blur-lg transition-colors hover:bg-white/70 lg:inline-flex">Upcoming Events</Link>
            <Button href="/contact/" withArrow className="hidden h-[44px] rounded-full px-5 sm:inline-flex">Discuss Your Event</Button>
            <button type="button" aria-label={mobileOpen?"Close navigation":"Open navigation"} aria-expanded={mobileOpen}
              onClick={()=>setMobileOpen(value=>!value)}
              className="inline-flex h-11 w-11 items-center justify-center rounded-xl border border-line text-ink lg:hidden">
              <span className="relative block h-3.5 w-5">
                <span className={cn("absolute left-0 h-[2px] w-5 bg-ink transition-all",mobileOpen?"top-1.5 rotate-45":"top-0")}/>
                <span className={cn("absolute left-0 top-1.5 h-[2px] w-5 bg-ink transition-all",mobileOpen&&"opacity-0")}/>
                <span className={cn("absolute left-0 h-[2px] w-5 bg-ink transition-all",mobileOpen?"top-1.5 -rotate-45":"top-3")}/>
              </span>
            </button>
          </div>
        </nav>
      </div>
      <div aria-hidden="true" className={cn("fixed inset-0 z-40 bg-ink/30 backdrop-blur-sm transition-opacity lg:hidden",mobileOpen?"visible opacity-100":"invisible opacity-0")} onClick={closeMobile}/>
      <div className={cn("fixed inset-x-3 top-[80px] z-40 overflow-hidden rounded-[24px] border border-line bg-white shadow-float transition-all lg:hidden",mobileOpen?"visible translate-y-0 opacity-100":"invisible -translate-y-2 opacity-0")}>
        <nav aria-label="Mobile" className="max-h-[78svh] overflow-y-auto p-4">
          <Link href="/about/" onClick={closeMobile} className="block rounded-xl px-3 py-3 text-[15px] font-medium text-ink">About Us</Link>
          <button type="button" aria-expanded={mobileServices} onClick={()=>setMobileServices(value=>!value)}
            className="flex w-full items-center justify-between rounded-xl px-3 py-3 text-[15px] font-medium text-ink">
            Our Services <span aria-hidden="true" className={cn("ee-nav-caret",mobileServices&&"is-open")}/>
          </button>
          {mobileServices&&<div className="mb-1 ml-2 border-l border-line pl-2">
            <Link href="/services/" onClick={closeMobile} className="block rounded-lg px-3 py-2 text-[14px] font-semibold text-red">Explore all services</Link>
            {CATEGORIES.map(category=><div key={category.key}>
              <button type="button" onClick={()=>setActiveGroup(category.key)}
                aria-expanded={activeGroup===category.key}
                className={cn("block w-full rounded-lg px-3 py-2 text-left text-[14px] font-semibold",activeGroup===category.key?"bg-[#fff2ef] text-red":"text-ink")}>{category.label}</button>
              {activeGroup===category.key&&SERVICES.filter(s=>s.menuGroup===category.key).map(s=><Link key={s.slug} href={`/services/${s.slug}/`} onClick={closeMobile}
                  className="block rounded-lg py-2 pl-6 pr-3 text-[13.5px] text-slate hover:text-red">{s.menuLabel}</Link>)}
            </div>)}
          </div>}
          <Link href="/upcoming-events/" onClick={closeMobile} className="block rounded-xl px-3 py-3 text-[15px] font-medium text-ink">Upcoming Events</Link>
          <Link href="/contact/" onClick={closeMobile} className="block rounded-xl px-3 py-3 text-[15px] font-medium text-ink">Contact</Link>
          <Button href="/contact/" className="mt-3 w-full">Discuss Your Event</Button>
        </nav>
      </div>
    </header>
  );
}
