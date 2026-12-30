import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

type Props = {
  eyebrow?: string;
  title: ReactNode;
  lead?: ReactNode;
  align?: "left" | "center";
  className?: string;
};

export function SectionHeading({ eyebrow, title, lead, align = "left", className }: Props) {
  return (
    <div className={cn(align === "center" && "text-center mx-auto max-w-2xl", className)}>
      {eyebrow && <p className="t-eyebrow mb-3">{eyebrow}</p>}
      <h2 className="t-h2">{title}</h2>
      {lead && <p className="t-lead mt-4">{lead}</p>}
    </div>
  );
}
