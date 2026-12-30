import { ABOUT_PAGE } from "@/modules/about/function";
import { AboutStoryCard } from "@/elements/AboutStoryCard";

export function AboutStory() {
  const { introduction } = ABOUT_PAGE;

  return (
    <section id="about-story" className="ee-about-story bg-white py-[72px] sm:py-[92px]">
      <div className="container-emlen">
        <div className="grid items-end gap-8 lg:grid-cols-[minmax(0,1fr)_minmax(0,.95fr)] lg:gap-[clamp(40px,5.1vw,78px)]">
          <div>
            <p className="t-eyebrow mb-4">{introduction.eyebrow}</p>
            <h2 className="t-h2">
              {introduction.lead} <span className="text-red">{introduction.accent}</span>
            </h2>
          </div>
          <div className="space-y-3">
            {introduction.paragraphs.map(paragraph => (
              <p key={paragraph} className="max-w-[675px] text-[14px] leading-[1.75] text-slate">
                {paragraph}
              </p>
            ))}
          </div>
        </div>
        <div className="ee-about-solution-grid mt-10 grid gap-5 md:grid-cols-3">
          {introduction.points.map(point => <AboutStoryCard key={point.title} card={point} />)}
        </div>
      </div>
    </section>
  );
}
