import type { ComponentType } from "react";
import { CalendarCheck, TrendingUp, Wallet } from "lucide-react";
import { benefits, type BenefitIconName } from "@/data/content";
import { FadeIn } from "@/components/ui/FadeIn";

const BENEFIT_ICONS: Record<
  BenefitIconName,
  ComponentType<{ className?: string }>
> = {
  wallet: Wallet,
  "calendar-check": CalendarCheck,
  "trending-up": TrendingUp,
};

export function Benefits() {
  return (
    <section
      id="benefits"
      aria-labelledby="benefits-heading"
      className="relative z-10 pb-6 md:pb-10"
    >
      <div className="container-brand">
        <h2 id="benefits-heading" className="sr-only">
          Why owners choose Incan
        </h2>
        <div className="-mt-12 grid grid-cols-1 divide-y divide-line rounded-brand bg-white shadow-card-lg md:-mt-20 lg:grid-cols-3 lg:divide-x lg:divide-y-0">
          {benefits.map((benefit, index) => {
            const Icon = BENEFIT_ICONS[benefit.icon];

            return (
              <FadeIn key={benefit.title} delay={index * 0.1} className="h-full">
                <div className="group flex h-full flex-col gap-4 p-8">
                  <div className="flex h-14 w-14 items-center justify-center rounded-full bg-teal/10 text-teal transition-colors duration-300 group-hover:bg-teal group-hover:text-white">
                    <Icon className="h-6 w-6" aria-hidden="true" />
                  </div>
                  <h3 className="text-[1.25rem] font-extrabold text-ocean transition-colors duration-300 group-hover:text-teal">
                    {benefit.title}
                  </h3>
                  <p className="text-base leading-relaxed text-text">
                    {benefit.description}
                  </p>
                </div>
              </FadeIn>
            );
          })}
        </div>
      </div>
    </section>
  );
}
