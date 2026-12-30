import Link from "next/link";
import { cn } from "@/lib/utils";

// Lowercase wordmark, consistent with the Emlen family (workspace by emlen / accom by emlen).
export function Logo({ className, tone = "ink" }: { className?: string; tone?: "ink" | "white" }) {
  const ink = tone === "white" ? "text-white" : "text-ink";
  return (
    <Link
      href="/"
      aria-label="Events by Emlen home"
      className={cn(
        "group relative inline-flex items-start lowercase font-[family-name:var(--font-heading)] tracking-[-0.03em] text-[22px] leading-none",
        className
      )}
    >
      <span className={cn("font-extrabold", ink)}>events</span>
      <span className={cn("ml-[0.3em] font-medium", tone === "white" ? "text-white/85" : "text-ink/80")}>by emlen</span>
      <span className={cn("ml-[1px] mt-[1px] text-[9px] font-semibold not-italic", tone === "white" ? "text-white/70" : "text-ink/55")} aria-hidden="true">™</span>
    </Link>
  );
}
