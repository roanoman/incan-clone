import type { ComponentType } from "react";
import {
  BarChart3,
  Building2,
  Handshake,
  Languages,
  MapPin,
  ShieldCheck,
} from "lucide-react";
import type { WhyIconName, WhyReasonItem } from "@/data/content";
import { FadeIn } from "@/components/ui/FadeIn";

const WHY_ICONS: Record<WhyIconName, ComponentType<{ className?: string }>> = {
  handshake: Handshake,
  "bar-chart": BarChart3,
  building: Building2,
  "map-pin": MapPin,
  "shield-check": ShieldCheck,
  languages: Languages,
};

export interface WhyItemProps {
  reason: WhyReasonItem;
  index: number;
}

export function WhyItem({ reason, index }: WhyItemProps) {
  const Icon = WHY_ICONS[reason.icon];

  return (
    <FadeIn delay={index * 0.06}>
      <div className="group flex items-start gap-4">
        <div className="flex h-[54px] w-[54px] shrink-0 items-center justify-center rounded-full bg-white text-teal shadow-card transition-colors duration-300 group-hover:bg-teal group-hover:text-white">
          <Icon className="h-[26px] w-[26px]" aria-hidden="true" />
        </div>
        <div>
          <h3 className="mb-1 text-[1.05rem] text-ocean">{reason.title}</h3>
          <p className="text-[0.92rem] leading-relaxed text-text">
            {reason.description}
          </p>
        </div>
      </div>
    </FadeIn>
  );
}
