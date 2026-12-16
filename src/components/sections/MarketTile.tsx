import Image from "next/image";
import { ArrowUpRight } from "lucide-react";
import type { MarketItem } from "@/data/content";
import { AppLink } from "@/components/ui/AppLink";
import { FadeIn } from "@/components/ui/FadeIn";

export interface MarketTileProps {
  market: MarketItem;
  index: number;
}

export function MarketTile({ market, index }: MarketTileProps) {
  const delay = Math.min(index * 0.08, 0.3);

  return (
    <FadeIn delay={delay}>
      <AppLink
        href="#contact"
        className="group relative flex h-[300px] items-end overflow-hidden rounded-brand text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal focus-visible:ring-offset-2"
      >
        <Image
          src={market.image}
          alt={market.alt}
          fill
          sizes="(min-width:1024px) 33vw, (min-width:768px) 50vw, 100vw"
          className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.07] group-focus-within:scale-[1.07]"
        />

        <div
          aria-hidden="true"
          className="absolute inset-0 bg-linear-to-t from-ocean/90 from-0% via-ocean/60 via-45% to-ocean/15 to-75%"
        />

        <div
          aria-hidden="true"
          className="absolute inset-0 bg-linear-to-t from-teal/92 from-0% via-teal/70 via-45% to-teal/35 to-75% opacity-0 transition-opacity duration-400 group-hover:opacity-100 group-focus-within:opacity-100"
        />

        <div className="relative z-10 w-full p-[26px]">
          <h3 className="flex items-center justify-between gap-3 text-[1.3rem] text-white">
            <span>{market.title}</span>
            <ArrowUpRight
              className="h-[22px] w-[22px] shrink-0 text-gold transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-focus-within:translate-x-0.5 group-focus-within:-translate-y-0.5"
              aria-hidden="true"
            />
          </h3>
          <p className="mt-2 max-h-[90px] overflow-hidden text-[0.9rem] leading-relaxed text-white/85 transition-all duration-400 [@media(hover:hover)]:lg:mt-0 [@media(hover:hover)]:lg:max-h-0 [@media(hover:hover)]:lg:opacity-0 [@media(hover:hover)]:lg:group-hover:mt-2 [@media(hover:hover)]:lg:group-hover:max-h-[90px] [@media(hover:hover)]:lg:group-hover:opacity-100 [@media(hover:hover)]:lg:group-focus-within:mt-2 [@media(hover:hover)]:lg:group-focus-within:max-h-[90px] [@media(hover:hover)]:lg:group-focus-within:opacity-100">
            {market.description}
          </p>
        </div>
      </AppLink>
    </FadeIn>
  );
}
