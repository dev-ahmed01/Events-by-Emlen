import Link from "next/link";
import { Logo } from "@/elements/Logo";
import { Button } from "@/elements/Button";
import { SERVICES } from "@/content/services";
import { SITE } from "@/content/site";
import { LEGAL_DOCUMENTS } from "@/content/legal";

const NAV=[
  {label:"Home",href:"/"},
  {label:"About Us",href:"/about/"},
  {label:"Our Services",href:"/services/"},
  {label:"Upcoming Events",href:"/upcoming-events/"},
  {label:"Contact",href:"/contact/"},
] as const;
const SERVICE_GROUPS=[
  {title:"Signature events",services:SERVICES.filter(s=>s.menuGroup==="signature")},
  {title:"Global & logistics",services:SERVICES.filter(s=>s.menuGroup!=="signature")},
] as const;

export function Footer() {
 return <footer className="ee-footer border-t border-[#efeae5] bg-white text-ink" aria-label="Site footer">
   <div className="container-emlen pb-8 pt-14 sm:pt-16">
    <div className="ee-footer-grid grid gap-9 md:grid-cols-2 lg:grid-cols-[minmax(0,.94fr)_minmax(0,1.93fr)_minmax(0,.7fr)_minmax(0,.98fr)] lg:gap-10">
      <div className="min-w-0">
        <Logo className="text-[25px]"/>
        <p data-ebe="footer_tagline" className="mt-4 max-w-[215px] text-[13.5px] leading-[1.8] text-mute">{SITE.footerTagline}</p>
        <Button href="/contact/" withArrow className="mt-5 min-h-11 rounded-[13px] px-5">Discuss Your Event</Button>
      </div>
      <nav aria-label="Our services" className="min-w-0">
        <h2 className="ee-footer-heading">Our Services</h2>
        <div className="grid grid-cols-2 gap-5 sm:gap-7">
          {SERVICE_GROUPS.map(group=><div key={group.title} className="min-w-0">
            <h3 className="ee-footer-group-heading">{group.title}</h3>
            <ul className="grid gap-2.5">
              {group.services.map(service=><li key={service.slug}>
                <Link href={`/services/${service.slug}/`} className="ee-footer-link">{service.menuLabel}</Link>
              </li>)}
            </ul>
          </div>)}
        </div>
      </nav>
      <nav aria-label="Explore Events by Emlen" className="min-w-0">
        <h2 className="ee-footer-heading">Explore</h2>
        <ul className="grid gap-2.5">
          {NAV.map(link=><li key={link.href}><Link href={link.href} className="ee-footer-link">{link.label}</Link></li>)}
        </ul>
      </nav>
      <div className="min-w-0">
        <nav aria-label="Legal policies">
          <h2 className="ee-footer-heading">Legal</h2>
          <ul className="grid gap-2.5">
            <li><Link href="/legal/" className="ee-footer-link font-semibold text-red">All policies</Link></li>
            {LEGAL_DOCUMENTS.map(doc=><li key={doc.slug}><Link href={`/legal/${doc.slug}/`} className="ee-footer-link">{doc.title}</Link></li>)}
          </ul>
        </nav>
        <div className="mt-7">
          <h2 className="ee-footer-heading mb-3">Contact</h2>
          {SITE.contactEmail?<a data-ebe="contact_email" href={`mailto:${SITE.contactEmail}`} className="ee-footer-link break-all">{SITE.contactEmail}</a>:
             <Link href="/contact/" className="ee-footer-link text-red">Send an enquiry</Link>}
          {SITE.contactPhone&&<a data-ebe="contact_phone" href={`tel:${SITE.contactPhone}`} className="ee-footer-link mt-2 block">{SITE.contactPhone}</a>}
          {SITE.socialLinks.length>0&&<ul className="mt-3 flex flex-wrap gap-3">
            {SITE.socialLinks.map(s=><li key={s.url}><a href={s.url} target="_blank" rel="noopener noreferrer" className="ee-footer-link">{s.label}</a></li>)}
          </ul>}
        </div>
      </div>
    </div>
    <div className="mt-11 flex flex-wrap items-center justify-between gap-4 border-t border-[#ede8e4] pt-5">
      <p data-ebe="copyright_text" className="text-[12px] leading-[1.7] text-mute">{SITE.copyrightText}</p>
      <Link href="/legal/" className="text-[12px] text-mute hover:text-red">Terms &amp; Policies</Link>
    </div>
   </div>
 </footer>;
}
