import Link from "next/link";
import { cn } from "@/lib/utils";

/** Emlen family logo lock-up: red business name, dark by-emlen suffix, restrained trademark. */
export function Logo({ className, tone = "ink" }: { className?: string; tone?: "ink" | "white" }) {
  return (
    <Link
      href="/"
      aria-label="Events by Emlen home"
      className={cn(
        "group inline-flex shrink-0 items-center whitespace-nowrap font-[family-name:var(--font-heading)] text-[clamp(18px,1.65vw,25px)] leading-none tracking-[-0.05em]",
        className
      )}
    >
      <span className="font-extrabold text-red">events</span>
      <span className="ml-[3px] text-red">.</span>
      <span className={cn("ml-[5px] font-semibold tracking-[-0.055em]", tone === "white" ? "text-white" : "text-ink")}>
        by emlen
      </span>
      <span
        aria-hidden="true"
        className={cn(
          "relative -top-[7px] ml-[3px] inline-grid h-[10px] w-[10px] place-items-center rounded-full border text-[5px] font-semibold tracking-normal",
          tone === "white" ? "border-white/70 text-white/80" : "border-ink/60 text-ink/70"
        )}
      >TM</span>
    </Link>
  );
}
