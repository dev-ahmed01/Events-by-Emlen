import Link from "next/link";
import { Logo } from "@/elements/Logo";
import { Button } from "@/elements/Button";
import { SITE, FOOTER_NAV } from "@/content/site";

export function Footer() {
  return (
    <footer className="mt-24 border-t border-line bg-paper">
      <div className="container-emlen py-16">
        <div className="grid gap-10 md:grid-cols-3">
          {/* Brand */}
          <div>
            <Logo />
            <p className="mt-4 max-w-xs text-[14px] text-mute">{SITE.footerTagline}</p>
            <Button href="/contact/" className="mt-6 h-[44px]">Discuss Your Event</Button>
          </div>

          {/* Navigate */}
          <div>
            <p className="mb-4 text-[12px] font-semibold uppercase tracking-wider text-mute-2">Navigate</p>
            <ul className="space-y-2.5">
              {FOOTER_NAV.map((item) => (
                <li key={item.href}>
                  <Link href={item.href} className="text-[14px] text-slate transition-colors hover:text-red">
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Connect */}
          <div>
            <p className="mb-4 text-[12px] font-semibold uppercase tracking-wider text-mute-2">Connect</p>
            <ul className="space-y-2.5 text-[14px] text-slate">
              {SITE.contactEmail ? (
                <li><a href={`mailto:${SITE.contactEmail}`} className="hover:text-red">{SITE.contactEmail}</a></li>
              ) : (
                <li className="text-mute">Business email — <Link href="/contact/" className="text-red hover:text-red-dark">enquire here</Link></li>
              )}
              {SITE.address && <li className="whitespace-pre-line">{SITE.address}</li>}
              {SITE.contactPhone && <li><a href={`tel:${SITE.contactPhone}`} className="hover:text-red">{SITE.contactPhone}</a></li>}
              {SITE.socialLinks.map((s) => (
                <li key={s.url}><a href={s.url} target="_blank" rel="noopener noreferrer" className="hover:text-red">{s.label}</a></li>
              ))}
            </ul>
          </div>
        </div>

        <div className="mt-14 border-t border-line pt-6">
          <p className="text-[12.5px] leading-relaxed text-mute">{SITE.copyrightText}</p>
        </div>
      </div>
    </footer>
  );
}
