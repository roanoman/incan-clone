import Image from "next/image";
import { CircleCheck } from "lucide-react";
import { aboutChecklist, aboutVisual } from "@/data/content";
import { Button } from "@/components/ui/Button";
import { FadeIn } from "@/components/ui/FadeIn";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { AboutBadge, AboutCornerAccent } from "./AboutVisual";

export function About() {
  return (
    <section id="about" className="section-pad overflow-x-clip bg-white">
      <div className="container-brand grid grid-cols-1 items-center gap-10 lg:grid-cols-2 lg:gap-16">
        <div className="relative">
          <AboutCornerAccent />

          <div className="relative h-[340px] w-full overflow-hidden rounded-brand lg:h-[500px]">
            <Image
              src={aboutVisual.image}
              alt={aboutVisual.alt}
              fill
              sizes="(min-width:1024px) 50vw, 100vw"
              className="object-cover object-center"
            />
          </div>

          <AboutBadge>
            <p className="text-[0.8rem] font-bold uppercase tracking-[0.08em] text-white/80">
              {aboutVisual.badgeEyebrow}
            </p>
            <p className="mt-1 text-[1.05rem] font-bold leading-snug text-white">
              {aboutVisual.badgeTitle}
            </p>
          </AboutBadge>
        </div>

        <FadeIn delay={0.15}>
          <div>
            <SectionHeading
              eyebrow="About Incan Project Group"
              title="A construction partner focused on the value of your property"
            />

            <p className="mt-5 text-[1.13rem] leading-relaxed text-text">
              Incan Project Group delivers construction, renovation and
              design-build services for owners who measure success in asset
              value, occupancy and return on investment.
            </p>

            <p className="mt-4 text-base leading-relaxed text-text">
              From preconstruction through completion, our team combines careful
              planning, transparent communication and disciplined field
              management to transform properties while protecting the operations
              and revenue that depend on them.
            </p>

            <ul className="mt-[26px] mb-8 grid grid-cols-1 gap-x-[22px] gap-y-3 sm:grid-cols-2">
              {aboutChecklist.map((item) => (
                <li
                  key={item}
                  className="flex items-center gap-[10px] text-[0.95rem] font-semibold text-ink"
                >
                  <CircleCheck
                    className="h-5 w-5 shrink-0 text-teal"
                    aria-hidden="true"
                  />
                  <span>{item}</span>
                </li>
              ))}
            </ul>

            <Button href="#why" variant="teal" showArrow>
              More About Us
            </Button>
          </div>
        </FadeIn>
      </div>
    </section>
  );
}
