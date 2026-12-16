import Image from "next/image";
import type { ComponentType } from "react";
import {
  ArrowRight,
  ClipboardList,
  Hammer,
  HardHat,
  LayoutPanelLeft,
  PencilRuler,
  RefreshCcw,
} from "lucide-react";
import type { CapabilityIconName, CapabilityItem } from "@/data/content";
import { InteractiveCard } from "@/components/ui/InteractiveCard";

const CAPABILITY_ICONS: Record<
  CapabilityIconName,
  ComponentType<{ className?: string }>
> = {
  "clipboard-list": ClipboardList,
  "hard-hat": HardHat,
  hammer: Hammer,
  "pencil-ruler": PencilRuler,
  "layout-panel-left": LayoutPanelLeft,
  "refresh-ccw": RefreshCcw,
};

export interface CapabilityCardProps {
  capability: CapabilityItem;
  index: number;
}

export function CapabilityCard({ capability, index }: CapabilityCardProps) {
  const Icon = CAPABILITY_ICONS[capability.icon];
  const delay = Math.min(index * 0.08, 0.3);

  return (
    <InteractiveCard href="#contact" ariaLabel={capability.title} delay={delay}>
      <div className="relative aspect-[16/10] w-full overflow-visible">
        <div className="relative h-full w-full overflow-hidden rounded-t-brand">
          <Image
            src={capability.image}
            alt={capability.alt}
            fill
            sizes="(min-width:1024px) 33vw, (min-width:768px) 50vw, 100vw"
            className="object-cover transition-transform duration-600 ease-out group-hover:scale-[1.06]"
          />
        </div>

        <div className="absolute -bottom-[26px] left-5 z-10 flex h-[52px] w-[52px] items-center justify-center rounded-full border-4 border-white bg-teal text-white">
          <Icon className="h-[22px] w-[22px]" aria-hidden="true" />
        </div>
      </div>

      <div className="flex flex-1 flex-col px-7 pt-[42px] pb-7">
        <h3 className="text-[1.2rem] text-ocean">{capability.title}</h3>
        <p className="mt-2 mb-[18px] flex-1 text-[0.96rem] leading-relaxed text-text">
          {capability.description}
        </p>
        <span
          aria-hidden="true"
          className="inline-flex items-center gap-2 text-[0.94rem] font-bold text-teal"
        >
          <span>Learn more</span>
          <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
        </span>
      </div>
    </InteractiveCard>
  );
}
