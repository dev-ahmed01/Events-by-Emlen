import type { LegalDoc } from "@/content/legal";

export function LegalTemplate({ doc }: { doc: LegalDoc }) {
  return (
    <article className="container-emlen max-w-3xl pb-24 pt-36">
      <p className="t-eyebrow mb-3">Legal</p>
      <h1 className="t-h1">{doc.title}</h1>
      <p className="mt-2 text-[13px] text-mute">Last updated: {doc.updated}</p>

      <div className="mt-5 rounded-[16px] border border-red/20 bg-red-soft px-5 py-4 text-[13px] text-red-dark">
        {doc.reviewNote}
      </div>

      <p className="mt-8 text-[15px] leading-relaxed text-slate">{doc.intro}</p>

      <div className="mt-10 space-y-8">
        {doc.sections.map((s) => (
          <section key={s.heading}>
            <h2 className="t-h3">{s.heading}</h2>
            {s.paragraphs.map((p, i) => (
              <p key={i} className="mt-2 text-[14.5px] leading-relaxed text-mute">{p}</p>
            ))}
            {s.list && (
              <ul className="mt-2 list-disc space-y-1 pl-5 text-[14.5px] text-mute">
                {s.list.map((li) => <li key={li}>{li}</li>)}
              </ul>
            )}
          </section>
        ))}
      </div>
    </article>
  );
}
