import { ABOUT_PAGE } from "@/modules/about/function";

export function AboutPrinciples(){
 const {principles}=ABOUT_PAGE;
 return (
  <section id="about-principles" className="bg-[#f7f5f2] py-[78px] sm:py-[100px]">
    <div className="container-emlen">
      <div className="grid gap-5 lg:grid-cols-[minmax(0,1.12fr)_minmax(0,.88fr)] lg:items-end lg:gap-10">
        <div>
          <p className="t-eyebrow mb-4">{principles.eyebrow}</p>
          <h2 className="t-h2">{principles.lead} <span className="text-red">{principles.accent}</span></h2>
        </div>
        <p className="max-w-[550px] text-[14.5px] leading-[1.8] text-slate">{principles.introduction}</p>
      </div>
      <div className="mt-10 grid gap-[18px] sm:grid-cols-2 lg:grid-cols-4">
        {principles.cards.map(card=><article key={card.number} className="ee-about-value-card group flex min-h-[265px] flex-col rounded-[26px] border border-[#ece7e2] bg-white p-7">
          <span className="ee-about-value-index font-[family-name:var(--font-heading)] text-[15px] font-bold text-red">{card.number}</span>
          <div className="mt-auto">
            <h3 className="font-[family-name:var(--font-heading)] text-[clamp(21px,1.75vw,25px)] font-bold leading-tight tracking-[-.04em] text-ink">{card.title}</h3>
            <p className="mt-3 text-[13px] leading-[1.75] text-slate">{card.description}</p>
          </div>
        </article>)}
      </div>
    </div>
  </section>
 );
}
