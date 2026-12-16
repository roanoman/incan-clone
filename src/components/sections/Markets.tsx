import { markets } from "@/data/content";
import { Button } from "@/components/ui/Button";
import { FadeIn } from "@/components/ui/FadeIn";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { MarketTile } from "./MarketTile";

export function Markets() {
  return (
    <section id="markets" className="section-pad bg-white">
      <div className="container-brand">
        <FadeIn>
          <div className="mb-11 flex flex-col items-start gap-6 lg:flex-row lg:items-end lg:justify-between lg:gap-8">
            <SectionHeading
              eyebrow="Industries We Serve"
              title={
                <>
                  Experience across the markets{" "}
                  <br className="hidden lg:inline" />
                  that shape Southern California
                </>
              }
            />

            <Button
              href="#contact"
              variant="outline"
              showArrow
              className="shrink-0"
            >
              All Markets
            </Button>
          </div>
        </FadeIn>

        <div className="grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
          {markets.map((market, index) => (
            <MarketTile key={market.title} market={market} index={index} />
          ))}
        </div>
      </div>
    </section>
  );
}
