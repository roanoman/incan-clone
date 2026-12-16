import Image from "next/image";
import { Phone } from "lucide-react";
import { ctaData, siteInfo } from "@/data/content";
import { Button } from "@/components/ui/Button";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { FadeIn } from "@/components/ui/FadeIn";

export function Cta() {
  return (
    <section
      id="contact"
      className="section-pad relative overflow-hidden border-t border-line bg-white"
    >
      <Image
        src={ctaData.image}
        alt={ctaData.alt}
        fill
        sizes="100vw"
        className="object-cover object-center"
      />

      <div
        aria-hidden="true"
        className="absolute inset-0 bg-linear-to-r from-white/96 from-0% via-white/85 via-60% to-white/60 md:via-white/75 md:via-55% md:to-white/35 md:to-100%"
      />

      <div className="container-brand relative z-10 flex flex-col gap-8 lg:flex-row lg:items-center lg:justify-between lg:gap-10">
        <FadeIn className="max-w-[640px]">
          <Eyebrow>{ctaData.eyebrow}</Eyebrow>
          <h2 className="mt-4 text-[clamp(1.8rem,3vw,2.6rem)] text-ocean">
            {ctaData.title}
          </h2>
          <p className="mt-3 max-w-[600px] text-base leading-relaxed text-text">
            {ctaData.description}
          </p>
        </FadeIn>

        <FadeIn delay={0.12} className="shrink-0">
          <div className="flex flex-wrap items-center gap-3.5">
            <Button href={siteInfo.inquiryHref} variant="primary" showArrow>
              Discuss Your Project
            </Button>
            <Button
              href={siteInfo.phoneHref}
              variant="outline"
              leftIcon={<Phone className="h-4 w-4" aria-hidden="true" />}
              className="bg-white/90"
            >
              {siteInfo.phone}
            </Button>
          </div>
        </FadeIn>
      </div>
    </section>
  );
}
