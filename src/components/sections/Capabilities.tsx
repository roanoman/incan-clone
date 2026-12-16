import { capabilities } from "@/data/content";
import { FadeIn } from "@/components/ui/FadeIn";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { CapabilityCard } from "./CapabilityCard";

export function Capabilities() {
  return (
    <section id="capabilities" className="section-pad bg-cloud">
      <div className="container-brand">
        <FadeIn>
          <div className="mb-11 flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between lg:gap-8">
            <SectionHeading
              eyebrow="Capabilities"
              title={
                <>
                  Construction services built{" "}
                  <br className="hidden lg:inline" />
                  around your goals
                </>
              }
            />

            <p className="max-w-[520px] text-base leading-relaxed text-text">
              From early budgeting to final turnover, we provide the services
              property owners need to plan, build and improve with confidence.
            </p>
          </div>
        </FadeIn>

        <div className="grid grid-cols-1 gap-7 md:grid-cols-2 lg:grid-cols-3">
          {capabilities.map((capability, index) => (
            <CapabilityCard
              key={capability.title}
              capability={capability}
              index={index}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
