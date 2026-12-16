import Image from "next/image";
import { whyReasons, whyVisual } from "@/data/content";
import { FadeIn } from "@/components/ui/FadeIn";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { WhyItem } from "./WhyItem";

export function Why() {
  return (
    <section id="why" className="section-pad bg-cloud">
      <div className="container-brand grid grid-cols-1 items-center gap-10 lg:grid-cols-[5fr_7fr] lg:gap-16">
        <FadeIn>
          <div className="relative h-[380px] w-full overflow-hidden rounded-brand lg:h-[560px]">
            <Image
              src={whyVisual.image}
              alt={whyVisual.alt}
              fill
              sizes="(min-width:1024px) 42vw, 100vw"
              className="object-cover object-top"
            />

            <div className="absolute inset-x-0 bottom-0 bg-linear-to-t from-ocean/92 from-0% via-ocean/70 via-55% to-transparent p-7 pt-24">
              <span className="mb-1.5 block text-[0.78rem] font-bold uppercase tracking-[0.16em] text-gold">
                {whyVisual.label}
              </span>
              <p className="text-[1.2rem] font-bold leading-[1.4] text-white">
                {whyVisual.quote}
              </p>
            </div>
          </div>
        </FadeIn>

        <div>
          <FadeIn>
            <SectionHeading
              eyebrow="Why Choose Incan"
              title="Construction expertise with an owner's perspective"
            />
            <p className="mt-4 max-w-2xl text-base leading-relaxed text-text">
              We understand that construction is an investment decision. Our
              approach is built to protect the value, income and reputation of
              every property we work on.
            </p>
          </FadeIn>

          <div className="mt-[34px] grid grid-cols-1 gap-x-[30px] gap-y-[26px] sm:grid-cols-2">
            {whyReasons.map((reason, index) => (
              <WhyItem key={reason.title} reason={reason} index={index} />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
