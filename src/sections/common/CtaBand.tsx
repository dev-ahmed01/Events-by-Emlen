import { Button } from "@/elements/Button";

export function CtaBand({
  title = "Ready to talk through your event?",
  subtitle = "Tell us what you're planning and we'll explore the next steps with you.",
  primaryHref = "/contact/",
  primaryLabel = "Discuss Your Event",
}: {
  title?: string;
  subtitle?: string;
  primaryHref?: string;
  primaryLabel?: string;
}) {
  return (
    <section className="container-emlen py-16">
      <div className="flex flex-col items-start justify-between gap-6 rounded-[30px] bg-ink p-8 text-white sm:p-12 md:flex-row md:items-center">
        <div>
          <h2 className="font-[family-name:var(--font-heading)] text-[clamp(1.5rem,2.6vw,2.1rem)] font-bold tracking-[-0.03em]">{title}</h2>
          <p className="mt-2 max-w-lg text-[15px] text-white/70">{subtitle}</p>
        </div>
        <Button href={primaryHref} className="shrink-0">{primaryLabel}</Button>
      </div>
    </section>
  );
}
