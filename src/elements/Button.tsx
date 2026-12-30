import Link from "next/link";
import type { ReactNode } from "react";
import { cn } from "@/lib/utils";
import { Chevron } from "./icons";

type Variant = "primary" | "secondary" | "ghost";
type Props = {
  href: string;
  children: ReactNode;
  variant?: Variant;
  className?: string;
  withArrow?: boolean;
};

const base =
  "inline-flex items-center justify-center gap-2 h-[50px] px-[22px] rounded-[13px] text-[14px] font-semibold transition-all duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] whitespace-nowrap";

const variants: Record<Variant, string> = {
  primary: "bg-red text-white shadow-cta hover:bg-red-dark hover:-translate-y-0.5",
  secondary: "bg-white text-ink border border-line shadow-card hover:border-ink/30 hover:-translate-y-0.5",
  ghost: "bg-transparent text-ink hover:text-red",
};

export function Button({ href, children, variant = "primary", className, withArrow }: Props) {
  const external = href.startsWith("http");
  const cls = cn(base, variants[variant], className);
  const inner = (
    <>
      {children}
      {withArrow && (
        <span className="grid h-5 w-5 place-items-center transition-transform duration-300 group-hover:translate-x-1">
          <Chevron className="h-[18px] w-[18px]" />
        </span>
      )}
    </>
  );
  if (external) {
    return (
      <a href={href} className={cn("group", cls)} target="_blank" rel="noopener noreferrer">
        {inner}
      </a>
    );
  }
  return (
    <Link href={href} className={cn("group", cls)}>
      {inner}
    </Link>
  );
}
