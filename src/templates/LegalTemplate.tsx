import Link from "next/link";
import type { LegalDoc } from "@/content/legal";

export function LegalTemplate({doc}:{doc:LegalDoc}) {
  return (
    <article className="container-emlen legal-page legal-policy-page">
      <header className="legal-intro">
        <Link href="/legal/" className="legal-back-link">
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M19 12H5m7-7-7 7 7 7"/></svg>
          All policies
        </Link>
        <h1 className="legal-title" data-ebe="title">{doc.title}</h1>
        <p className="legal-subtitle">{doc.description}</p>
      </header>
      <div className="legal-preamble">
        <p className="text-[14px] leading-[1.7] text-mute">Status: {doc.updated}</p>
        <p className="mt-5">{doc.intro}</p>
        <div className="legal-review-notice" role="note">
          <strong className="block font-semibold">Business and legal review required</strong>
          <span className="mt-1 block">{doc.reviewNote}</span>
        </div>
      </div>
      <div className="legal-article" data-ebe="body" data-ebe-html aria-label={`${doc.title} sections`}>
        {doc.sections.map((section,index)=>(
          <details className="legal-policy-section" key={section.heading}>
            <summary>
              <span>{index+1}. {section.heading.toUpperCase()}</span>
              <span className="legal-policy-toggle" aria-hidden="true"/>
            </summary>
            <div className="legal-policy-body">
              {section.paragraphs.map((paragraph,i)=><p key={i}>{paragraph}</p>)}
              {section.list && <ul>{section.list.map(item=><li key={item}>{item}</li>)}</ul>}
            </div>
          </details>
        ))}
      </div>
      <div className="mt-9 flex flex-wrap items-center gap-4">
        <Link href="/legal/" className="legal-back-link">View all policies</Link>
        <Link href="/contact/" className="font-semibold text-red hover:underline hover:underline-offset-4">Contact Events by Emlen</Link>
      </div>
    </article>
  );
}
