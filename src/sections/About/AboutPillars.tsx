import { ABOUT_PAGE } from "@/modules/about/function";

/** "Who we are" told through three claim cards: a stat heading + an about-us line. */
export function AboutPillars() {
  const { pillars } = ABOUT_PAGE;
  return (
    <section id="about-pillars" className="ee-about-pillars bg-[#fffaf7] py-[72px] sm:py-[92px]">
      <div className="container-emlen">
        <div className="max-w-[980px]">
          <p className="t-eyebrow mb-4">{pillars.eyebrow}</p>
          <h2 className="t-h2">
            {pillars.lead} <span className="text-red">{pillars.accent}</span>
          </h2>
        </div>
        <div className="mt-10 grid gap-5 md:grid-cols-3">
          {pillars.cards.map(card => (
            <article key={card.stat} className="ee-pillar-card">
              <span className="ee-pillar-bar" aria-hidden="true" />
              <strong className="ee-pillar-stat">{card.stat}</strong>
              <span className="ee-pillar-title">{card.title}</span>
              <p className="ee-pillar-body">{card.body}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
