import { Button } from "@/elements/Button";

type Props = {
  eyebrow?: string;
  heading: string;
  subheading: string;
  ctaHref?: string;
  ctaLabel?: string;
  image?: string;
  minimal?: boolean;
  align?: "left" | "center";
  showSecondary?: boolean;
  // Database field names for live editing (null in the DB keeps the default).
  headingBind?: string;
  subheadingBind?: string;
};

export function Hero({
  eyebrow,
  heading,
  subheading,
  ctaHref = "#enquiry",
  ctaLabel = "Discuss Your Event",
  image = "/images/hero.webp",
  minimal = false,
  align = "left",
  showSecondary = true,
  headingBind,
  subheadingBind,
}: Props) {
  const centered = align === "center";

  return (
    <section
      className="relative isolate flex items-end overflow-hidden"
      style={{ minHeight: minimal ? "62vh" : "min(92vh, 860px)" }}
    >
      {/* Shared event photography with overlay for legible hero copy. */}
      <div
        className="absolute inset-0 -z-10 bg-ink"
        style={{
          backgroundImage: `linear-gradient(180deg, rgba(14,13,13,0.35) 0%, rgba(14,13,13,0.55) 55%, rgba(14,13,13,0.9) 100%), url('${image}')`,
          backgroundSize: "cover",
          backgroundPosition: "center 40%",
        }}
      />
      {/* Fallback texture (shows through if the image is absent) */}
      <div
        className="absolute inset-0 -z-20"
        style={{
          background:
            "radial-gradient(1200px 500px at 70% 10%, rgba(237,32,36,0.22), transparent 60%), radial-gradient(900px 600px at 10% 90%, rgba(237,32,36,0.1), transparent 55%), #121010",
        }}
      />

      <div className={`container-emlen w-full pb-16 pt-40 sm:pb-24 ${centered ? "text-center" : ""}`}>
        <div className={centered ? "mx-auto max-w-[950px]" : "max-w-3xl"}>
          {eyebrow && <p className="mb-4 text-[0.78rem] font-semibold uppercase tracking-[0.16em] text-white/70">{eyebrow}</p>}
          <h1 className="t-hero text-white" data-ebe={headingBind}>{heading}</h1>
          <p className={`mt-6 max-w-2xl text-[1.05rem] leading-relaxed text-white/85 sm:text-[1.2rem] ${centered ? "mx-auto" : ""}`} data-ebe={subheadingBind}>{subheading}</p>
          <div className={`mt-9 flex flex-wrap gap-3 ${centered ? "justify-center" : ""}`}>
            <Button href={ctaHref}>{ctaLabel}</Button>
            {showSecondary && (
              <Button href="/services/" variant="secondary" className="bg-white/10 text-white backdrop-blur border-white/25 hover:bg-white/20">
                Explore Services
              </Button>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
