import type { ComponentType } from "react";
import { BadgeCheck, FileBadge, HardHat, ShieldCheck } from "lucide-react";
import type { CredentialIconName, CredentialItem } from "@/data/content";
import { FadeIn } from "@/components/ui/FadeIn";

const CREDENTIAL_ICONS: Record<
  CredentialIconName,
  ComponentType<{ className?: string }>
> = {
  "badge-check": BadgeCheck,
  "file-badge": FileBadge,
  "shield-check": ShieldCheck,
  "hard-hat": HardHat,
};

export interface CredentialCardProps {
  credential: CredentialItem;
  index: number;
}

export function CredentialCard({ credential, index }: CredentialCardProps) {
  const Icon = CREDENTIAL_ICONS[credential.icon];

  return (
    <FadeIn delay={index * 0.08} className="h-full">
      <article className="group h-full rounded-brand border border-line bg-white px-[26px] py-[30px] text-center transition-all duration-300 hover:border-teal hover:shadow-card">
        <div className="relative mx-auto mb-[18px] flex h-[76px] w-[76px] items-center justify-center text-teal">
          <span
            aria-hidden="true"
            className="absolute inset-0 rounded-full border-2 border-dashed border-teal transition-transform duration-500 ease-out group-hover:rotate-[20deg]"
          />
          <Icon className="relative h-[30px] w-[30px]" aria-hidden="true" />
        </div>

        <h3 className="mb-2 text-[1.05rem] text-ocean">{credential.title}</h3>
        <p className="text-[0.92rem] leading-relaxed text-text">
          {credential.description}
        </p>
      </article>
    </FadeIn>
  );
}
