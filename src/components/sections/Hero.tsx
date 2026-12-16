import Image from "next/image";
import { HeroBackdrop, HeroContent } from "./HeroContent";

export function Hero() {
  return (
    <section
      id="hero"
      className="relative flex min-h-[620px] items-center overflow-hidden pt-16 pb-24 md:h-[85vh] md:max-h-[760px] md:pt-20 md:pb-32"
    >
      <HeroBackdrop>
        <Image
          src="/images/hero.jpg"
          alt="Commercial construction site with structural cranes and steel framing across Southern California"
          fill
          preload
          fetchPriority="high"
          sizes="100vw"
          className="object-cover object-center"
        />
      </HeroBackdrop>

      <div
        aria-hidden="true"
        className="absolute inset-0 bg-linear-to-r from-white/95 from-0% via-white/90 via-60% to-white/75 lg:via-white/80 lg:via-40% lg:to-transparent lg:to-75%"
      />

      <div className="container-brand relative z-10 w-full">
        <HeroContent />
      </div>
    </section>
  );
}
