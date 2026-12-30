import { ABOUT_PAGE } from "@/modules/about/function";
import { AboutStoryCard } from "@/elements/AboutStoryCard";

export function AboutStory() {
  const { introduction } = ABOUT_PAGE;

  return (
    <section id="about-story" className="ee-about-story bg-white py-[72px] sm:py-[92px]">
      <div className="container-emlen">
        <div className="max-w-[980px]">
          <p className="t-eyebrow mb-4">{introduction.eyebrow}</p>
          <h2 className="t-h2">
            {introduction.lead} <span className="text-red">{introduction.accent}</span>
          </h2>
        </div>
        <div className="ee-about-solution-grid mt-10 grid gap-5 md:grid-cols-3">
          {introduction.points.map(point => <AboutStoryCard key={point.title} card={point} />)}
        </div>
      </div>
    </section>
  );
}
