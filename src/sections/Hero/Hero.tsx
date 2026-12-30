import { Button } from "@/elements/Button";

type Props = {
  eyebrow?: string;
  heading: string;
  subheading: string;
  ctaHref?: string;
  ctaLabel?: string;
  image?: string;
  minimal?: boolean;
};

/**
 * Licensed Unsplash fallback until the approved Events by Emlen hero artwork
 * is placed in public/images. Photographer: Alexandre Pellaes.
 * https://unsplash.com/photos/speaker-on-stage-addressing-large-audience-6vAjp0pscX0
 */
const DEFAULT_STAGE_PHOTO =
  "https://images.unsplash.com/photo-1587825140708-dfaf72ae4b04?auto=format&fit=crop&w=2400&q=85";

export function Hero({
  eyebrow,
  heading,
  subheading,
  ctaHref = "#enquiry",
  ctaLabel = "Discuss Your Event",
  image = DEFAULT_STAGE_PHOTO,
  minimal = false,
}: Props) {
  const homepage = !minimal && heading === "Your events team, without the overhead.";

  return (
    <section
      className="relative isolate flex min-h-[680px] items-center overflow-hidden bg-[#151315] sm:min-h-[760px] lg:min-h-[min(96svh,920px)]"
      aria-label={eyebrow || "Events by Emlen"}
    >
      <div
        className="absolute inset-0 -z-10 bg-cover bg-center"
        style={{
          backgroundImage: `linear-gradient(180deg, rgba(7,8,13,0.45) 0%, rgba(7,8,13,0.39) 43%, rgba(7,8,13,0.82) 100%), linear-gradient(90deg, rgba(7,8,13,0.32), rgba(7,8,13,0.05) 45%, rgba(7,8,13,0.22)), url("${image}")`,
          backgroundPosition: "center 46%",
        }}
      />
      <div className="pointer-events-none absolute inset-0 -z-10 bg-gradient-to-t from-[#0b0a0d]/35 via-transparent to-transparent" />

      {homepage ? (
        <div className="container-emlen w-full pb-40 pt-44 text-center sm:pb-44 sm:pt-48">
          <div className="mx-auto max-w-[1140px]">
            <p className="mb-5 text-[11px] font-semibold uppercase tracking-[0.22em] text-white/90 sm:text-[13px]">
              UK CORPORATE EVENTS &amp; BUSINESS ENGAGEMENT
            </p>
            <h1 className="font-[family-name:var(--font-heading)] text-[clamp(2.8rem,6.15vw,6.25rem)] font-extrabold leading-[1.02] tracking-[-0.055em] [text-wrap:balance]">
              <span className="block text-[#ed2024]">Your events team,</span>
              <span className="block text-white">without the overhead.</span>
            </h1>
            <p className="mx-auto mt-7 max-w-[790px] text-[clamp(0.97rem,1.6vw,1.22rem)] leading-[1.7] text-white/90">
              {subheading}
            </p>
            <div className="mt-9 flex flex-wrap items-center justify-center gap-3">
              <Button href={ctaHref} className="h-[54px] px-7 shadow-[0_14px_32px_rgba(237,32,36,0.22)]">
                {ctaLabel}
              </Button>
              <Button
                href="/services/"
                variant="secondary"
                className="h-[54px] border-white/35 bg-white/15 px-7 text-white shadow-none backdrop-blur-xl hover:border-white/70 hover:bg-white/25"
              >
                Explore Services
              </Button>
            </div>
          </div>
        </div>
      ) : (
        <div className="container-emlen w-full pb-24 pt-44 sm:pb-32 sm:pt-48">
          <div className="max-w-[850px]">
            {eyebrow && (
              <p className="mb-5 text-[12px] font-semibold uppercase tracking-[0.18em] text-white/85">
                {eyebrow}
              </p>
            )}
            <h1 className="t-hero text-white">{heading}</h1>
            <p className="mt-7 max-w-[710px] text-[clamp(1rem,1.6vw,1.22rem)] leading-[1.7] text-white/90">
              {subheading}
            </p>
            <div className="mt-9 flex flex-wrap gap-3">
              <Button href={ctaHref}>{ctaLabel}</Button>
              <Button
                href="/services/"
                variant="secondary"
                className="border-white/30 bg-white/15 text-white shadow-none backdrop-blur-xl hover:bg-white/25"
              >
                Explore Services
              </Button>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
