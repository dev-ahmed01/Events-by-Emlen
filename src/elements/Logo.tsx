import Link from "next/link";
import { cn } from "@/lib/utils";

// Wordmark fallback until an official Events by Emlen logo asset is supplied.
export function Logo({ className, tone = "ink" }: { className?: string; tone?: "ink" | "white" }) {
  return (
    <Link href="/" aria-label="Events by Emlen home" className={cn("inline-flex items-baseline gap-[2px] font-[family-name:var(--font-heading)] font-extrabold tracking-[-0.04em] text-[19px] leading-none", className)}>
      <span className={tone === "white" ? "text-white" : "text-ink"}>Events</span>
      <span className="text-red">.</span>
      <span className={cn("font-medium text-[15px]", tone === "white" ? "text-white/80" : "text-mute")}>by Emlen</span>
    </Link>
  );
}
