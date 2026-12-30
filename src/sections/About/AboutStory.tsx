import Image from "next/image";
import { ABOUT_PAGE } from "@/modules/about/function";

export function AboutStory(){
 const {introduction}=ABOUT_PAGE;
 return (
  <section id="about-story" className="bg-white py-[78px] sm:py-[100px]">
    <div className="container-emlen grid items-center gap-12 lg:grid-cols-[minmax(0,.92fr)_minmax(0,1.08fr)] lg:gap-[clamp(48px,6vw,98px)]">
      <div className="ee-about-story-image relative min-h-[390px] overflow-hidden rounded-[30px] bg-[#dfc7be] sm:min-h-[530px]">
        <Image src={introduction.image} alt={introduction.imageAlt} fill sizes="(max-width:1024px) 100vw, 46vw"
          className="object-cover" />
        <div aria-hidden="true" className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent"/>
        <div className="ee-about-story-tag absolute bottom-6 left-6 right-6 rounded-[19px] border border-white/60 bg-white/90 px-5 py-4 shadow-card backdrop-blur-lg sm:right-auto sm:max-w-[330px]">
          <p className="text-[12px] font-semibold uppercase tracking-[.1em] text-red">OUTSOURCED EVENT SUPPORT</p>
          <p className="mt-1 text-[14px] font-semibold leading-[1.5] text-ink">The support you need, when you need it.</p>
        </div>
      </div>
      <div>
        <p className="t-eyebrow mb-4">{introduction.eyebrow}</p>
        <h2 className="t-h2">{introduction.lead} <span className="text-red">{introduction.accent}</span></h2>
        <div className="mt-6 space-y-4">
          {introduction.paragraphs.map(p=><p key={p} className="max-w-[660px] text-[14.5px] leading-[1.86] text-slate">{p}</p>)}
        </div>
        <div className="mt-9 divide-y divide-[#eee8e4] border-y border-[#eee8e4]">
          {introduction.points.map((point,index)=><div key={point.title} className="flex items-start gap-4 py-[17px]">
            <span className="mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-[#fff0ed] font-[family-name:var(--font-heading)] text-[13px] font-bold text-red">0{index+1}</span>
            <div><h3 className="font-[family-name:var(--font-heading)] text-[18px] font-bold leading-tight tracking-[-.035em] text-ink">{point.title}</h3>
              <p className="mt-1 text-[13px] leading-[1.75] text-mute">{point.body}</p></div>
          </div>)}
        </div>
      </div>
    </div>
  </section>
 );
}
