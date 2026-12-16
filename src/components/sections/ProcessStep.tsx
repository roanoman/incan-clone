import type { ComponentType } from "react";
import {
  Calculator,
  Flag,
  HardHat,
  PencilRuler,
  Search,
  Truck,
} from "lucide-react";
import type { ProcessIconName, ProcessStepItem } from "@/data/content";
import { FadeIn } from "@/components/ui/FadeIn";

const PROCESS_ICONS: Record<
  ProcessIconName,
  ComponentType<{ className?: string }>
> = {
  search: Search,
  calculator: Calculator,
  "pencil-ruler": PencilRuler,
  truck: Truck,
  "hard-hat": HardHat,
  flag: Flag,
};

export interface ProcessStepProps {
  step: ProcessStepItem;
  index: number;
}

export function ProcessStep({ step, index }: ProcessStepProps) {
  const Icon = PROCESS_ICONS[step.icon];

  return (
    <li className="relative z-10 text-center">
      <FadeIn delay={index * 0.08}>
        <div className="group">
          <div className="relative mx-auto mb-[18px] flex h-[72px] w-[72px] items-center justify-center rounded-full border-2 border-teal bg-white text-teal transition-colors duration-300 group-hover:bg-teal group-hover:text-white">
            <Icon className="h-7 w-7" aria-hidden="true" />
            <span className="absolute -top-1.5 -right-1.5 flex h-[26px] w-[26px] items-center justify-center rounded-full bg-gold text-[0.75rem] font-extrabold text-ink">
              {step.number}
            </span>
          </div>

          <h3 className="mb-1.5 text-[1.02rem] text-ocean">{step.title}</h3>
          <p className="text-[0.87rem] leading-[1.55] text-text">
            {step.description}
          </p>
        </div>
      </FadeIn>
    </li>
  );
}
