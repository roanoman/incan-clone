import { processSteps } from "@/data/content";
import { Button } from "@/components/ui/Button";
import { FadeIn } from "@/components/ui/FadeIn";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { ProcessConnector } from "./ProcessConnector";
import { ProcessStep } from "./ProcessStep";

export function Process() {
  return (
    <section id="process" className="section-pad bg-white">
      <div className="container-brand">
        <FadeIn>
          <SectionHeading
            align="center"
            eyebrow="Our Construction Process"
            title="A clear path from first conversation to final turnover"
            description="Six defined stages give every owner visibility into what is happening, what comes next and how decisions affect cost and schedule."
            className="mb-12 max-w-[680px]"
          />
        </FadeIn>

        <div className="relative">
          <ProcessConnector />
          <ol className="grid grid-cols-1 gap-x-[18px] gap-y-8 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-6">
            {processSteps.map((step, index) => (
              <ProcessStep key={step.number} step={step} index={index} />
            ))}
          </ol>
        </div>

        <FadeIn delay={0.2}>
          <div className="mt-12 text-center">
            <Button href="#contact" variant="teal" showArrow>
              Explore Our Approach
            </Button>
          </div>
        </FadeIn>
      </div>
    </section>
  );
}
