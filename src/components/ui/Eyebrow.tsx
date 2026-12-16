import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

export interface EyebrowProps {
  children: ReactNode;
  light?: boolean;
  centered?: boolean;
  className?: string;
}

export function Eyebrow({
  children,
  light = false,
  centered = false,
  className,
}: EyebrowProps) {
  return (
    <p
      className={cn(
        "flex items-center gap-3 text-[13px] font-bold uppercase tracking-[2.3px]",
        light ? "text-aqua" : "text-teal",
        centered && "justify-center",
        className,
      )}
    >
      <span className="inline-block h-0.5 w-10 shrink-0 bg-gold" aria-hidden="true" />
      <span>{children}</span>
    </p>
  );
}
