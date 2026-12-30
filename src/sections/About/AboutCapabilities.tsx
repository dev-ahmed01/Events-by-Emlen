import { HeroHighlights } from "@/elements/HeroHighlights";

/** The shared red-hover highlight cards, used here to show what we handle. */
export function AboutCapabilities() {
  return (
    <section id="about-capabilities" className="ee-about-capabilities bg-white py-[72px] sm:py-[92px]">
      <div className="container-emlen">
        <div className="max-w-[980px]">
          <p className="t-eyebrow mb-4">WHAT WE HANDLE</p>
          <h2 className="t-h2">
            Everything behind a great event, <span className="text-red">in one team.</span>
          </h2>
        </div>
        <div className="mt-9">
          <HeroHighlights />
        </div>
      </div>
    </section>
  );
}
