import Link from "next/link";
import type { SVGProps } from "react";
import type { LegalIcon } from "@/content/legal";
import { getLegalDirectory } from "@/modules/legal/function";

function PolicyIcon({type,...props}:{type:LegalIcon}&SVGProps<SVGSVGElement>) {
  const shared={fill:"none",stroke:"currentColor",strokeWidth:1.8,strokeLinecap:"round" as const,strokeLinejoin:"round" as const};
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" {...shared} {...props}>
      {type==="lock" && <><rect x="5" y="10" width="14" height="11" rx="2"/><path d="M8 10V7a4 4 0 0 1 8 0v3m-4 5v2"/></>}
      {type==="file" && <><path d="M6 3h9l4 4v14H6zM15 3v5h4M9 12h7m-7 4h7"/></>}
      {type==="cookie" && <><path d="M20 12a8 8 0 1 1-8-8c-.2 2.7 1.5 4 4.1 4 0 2.6 1.3 4 3.9 4Z"/><circle cx="8" cy="11" r="1"/><circle cx="13" cy="16" r="1"/><circle cx="9" cy="17" r=".6"/></>}
      {type==="calendar" && <><rect x="3" y="5" width="18" height="16" rx="2"/><path d="M7 3v4M17 3v4M3 10h18m-13 5h3m2 0h3"/></>}
      {type==="wallet" && <><rect x="3" y="6" width="18" height="15" rx="2"/><path d="M3 10h18m-7 5h4M6 6V4h13"/></>}
      {type==="accessibility" && <><circle cx="12" cy="4" r="2"/><path d="M4 9h16m-8 0v11m0-7-5 8m5-8 5 8"/></>}
    </svg>
  );
}

export function LegalDirectoryTemplate() {
  const policies=getLegalDirectory();
  return (
    <section className="container-emlen legal-page legal-directory-page">
      <header className="mb-9 sm:mb-10">
        <h1 className="legal-title">Terms &amp; <span className="text-red">Policies</span></h1>
        <p className="legal-subtitle">Find the information you need about our website, event services and business policies.</p>
      </header>
      <nav aria-label="Legal policies" className="legal-directory-grid">
        {policies.map(policy=>(
          <Link key={policy.slug} href={policy.href} className="legal-directory-tile group">
            <span className="legal-directory-icon"><PolicyIcon type={policy.icon} className="h-6 w-6"/></span>
            <span className="min-w-0">
              <strong className="block font-[family-name:var(--font-heading)] text-[clamp(18px,1.55vw,23px)] font-semibold leading-[1.22] tracking-[-.025em] text-ink">{policy.title}</strong>
              <span className="mt-3 block text-[13.5px] leading-[1.65] text-mute">{policy.description}</span>
            </span>
            <svg className="legal-directory-arrow h-5 w-5 shrink-0 self-center text-red" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M9 5l7 7-7 7"/></svg>
          </Link>
        ))}
      </nav>
      <p className="mt-8 max-w-[900px] text-[12.5px] leading-[1.7] text-mute">
        These documents are working drafts under business and legal review. Commercial event terms are confirmed separately in a written agreement.
      </p>
    </section>
  );
}
