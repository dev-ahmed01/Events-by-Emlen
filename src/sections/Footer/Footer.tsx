import Link from "next/link";
import { Logo } from "@/elements/Logo";
import { Button } from "@/elements/Button";
import { SERVICES } from "@/content/services";
import { SITE } from "@/content/site";
import { LEGAL_DOCUMENTS } from "@/content/legal";

const NAV = [
  {label:"Home",href:"/"},
  {label:"About Us",href:"/about/"},
  {label:"Our Services",href:"/services/"},
  {label:"Upcoming Events",href:"/upcoming-events/"},
  {label:"Contact",href:"/contact/"},
] as const;

const groups = [
  SERVICES.filter(service=>service.menuGroup==="signature"),
  SERVICES.filter(service=>service.menuGroup!=="signature"),
];

export function Footer() {
  return (
    <footer className="border-t border-[#f0ece8] bg-white text-ink" aria-label="Site footer">
      <div className="container-emlen pb-6 pt-[70px] sm:pt-[78px]">
        {/* WE layout: brand / two-column solutions / navigation / utilities. */}
        <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-[1.15fr_2.05fr_.8fr_1.12fr] lg:gap-x-[clamp(26px,3vw,46px)]">
          <div className="min-w-0">
            <Logo className="text-[26px]" />
            <p className="mt-5 max-w-[245px] text-[14px] leading-[1.75] text-mute">{SITE.footerTagline}</p>
            <Button href="/contact/" withArrow className="mt-6 min-h-11 rounded-[13px] px-5">Discuss Your Event</Button>
          </div>

          <nav className="min-w-0" aria-label="Event services">
            <h2 className="mb-5 font-[family-name:var(--font-body)] text-[16px] font-semibold text-ink">Our Services</h2>
            <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 sm:gap-6">
              {groups.map((group,index)=>(
                <div key={index}>
                  <h3 className="mb-3 text-[12px] font-bold text-red">{index===0?"Business Events":"Global & Logistics"}</h3>
                  <ul className="space-y-[11px]">
                    {group.map(service=>(
                      <li key={service.slug}><Link href={`/services/${service.slug}/`} className="text-[13px] leading-[1.65] text-slate transition-colors hover:text-red hover:underline hover:underline-offset-4">{service.menuLabel}</Link></li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </nav>

          <nav className="min-w-0" aria-label="Footer navigation">
            <h2 className="mb-5 font-[family-name:var(--font-body)] text-[16px] font-semibold text-ink">Navigate</h2>
            <ul className="space-y-[11px]">
              {NAV.map(link=><li key={link.href}><Link href={link.href} className="text-[13px] leading-[1.65] text-slate transition-colors hover:text-red hover:underline hover:underline-offset-4">{link.label}</Link></li>)}
            </ul>
          </nav>

          <div className="min-w-0 space-y-7">
            <nav aria-label="Legal policies">
              <h2 className="mb-5 font-[family-name:var(--font-body)] text-[16px] font-semibold text-ink">Legal</h2>
              <ul className="space-y-[11px]">
                <li><Link className="text-[13px] font-semibold text-red hover:underline" href="/legal/">Terms & Policies</Link></li>
                {LEGAL_DOCUMENTS.map(doc=>(
                  <li key={doc.slug}><Link href={`/legal/${doc.slug}/`} className="text-[13px] leading-[1.65] text-slate transition-colors hover:text-red hover:underline hover:underline-offset-4">{doc.title}</Link></li>
                ))}
              </ul>
            </nav>
            <div>
              <h2 className="mb-3 font-[family-name:var(--font-body)] text-[16px] font-semibold text-ink">Connect</h2>
              <ul className="space-y-[9px] text-[13px] leading-[1.65] text-slate">
                <li>{SITE.contactEmail ? <a className="break-all hover:text-red" href={`mailto:${SITE.contactEmail}`}>{SITE.contactEmail}</a> : <Link className="text-red hover:underline" href="/contact/">Send an enquiry</Link>}</li>
                {SITE.address && <li className="whitespace-pre-line">{SITE.address}</li>}
                {SITE.contactPhone && <li><a className="hover:text-red" href={`tel:${SITE.contactPhone}`}>{SITE.contactPhone}</a></li>}
                {SITE.socialLinks.map(item=><li key={item.url}><a href={item.url} target="_blank" rel="noopener noreferrer" className="hover:text-red">{item.label}</a></li>)}
              </ul>
            </div>
          </div>
        </div>
        <div className="mt-14 border-t border-[#ede8e4] pt-6">
          <p className="text-[12.5px] leading-[1.7] text-mute">{SITE.copyrightText}</p>
        </div>
      </div>
    </footer>
  );
}
