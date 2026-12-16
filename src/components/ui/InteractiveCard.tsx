import type { ReactNode } from "react";
import { AppLink } from "./AppLink";
import { FadeIn } from "./FadeIn";

export interface InteractiveCardProps {
  href: string;
  ariaLabel: string;
  delay?: number;
  children: ReactNode;
}

export function InteractiveCard({
  href,
  ariaLabel,
  delay = 0,
  children,
}: InteractiveCardProps) {
  return (
    <FadeIn delay={delay} className="h-full">
      <AppLink
        href={href}
        aria-label={ariaLabel}
        className="group flex h-full flex-col rounded-brand border border-line bg-white transition-all duration-300 hover:-translate-y-1.5 hover:border-transparent hover:shadow-card-lg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal focus-visible:ring-offset-2"
      >
        {children}
      </AppLink>
    </FadeIn>
  );
}
