import Image from "next/image";
import { MapPin } from "lucide-react";
import type { FeaturedProjectItem } from "@/data/content";
import { InteractiveCard } from "@/components/ui/InteractiveCard";

export interface ProjectCardProps {
  project: FeaturedProjectItem;
  index: number;
}

export function ProjectCard({ project, index }: ProjectCardProps) {
  const delay = Math.min(index * 0.08, 0.3);

  return (
    <InteractiveCard href="#contact" ariaLabel={project.title} delay={delay}>
      <div className="relative aspect-[4/3] w-full overflow-hidden rounded-t-brand">
        <Image
          src={project.image}
          alt={project.alt}
          fill
          sizes="(min-width:1024px) 33vw, (min-width:768px) 50vw, 100vw"
          className="object-cover transition-transform duration-600 ease-out group-hover:scale-[1.06]"
        />
        <span className="absolute top-3.5 left-3.5 z-10 rounded-[3px] bg-ink/80 px-2.5 py-[5px] text-[0.68rem] font-bold uppercase tracking-[0.12em] text-white">
          Sample project
        </span>
      </div>

      <div className="flex flex-1 flex-col p-7">
        <div className="mb-3 flex flex-wrap gap-2">
          <span className="rounded-full bg-teal/10 px-2.5 py-[5px] text-[0.7rem] font-bold uppercase tracking-[0.12em] text-teal">
            {project.market}
          </span>
          <span className="rounded-full bg-teal/10 px-2.5 py-[5px] text-[0.7rem] font-bold uppercase tracking-[0.12em] text-teal">
            {project.service}
          </span>
        </div>

        <h3 className="text-[1.2rem] text-ocean">{project.title}</h3>

        <p className="mt-1.5 flex items-center gap-1.5 text-[0.86rem] text-muted">
          <MapPin className="h-[15px] w-[15px] shrink-0 text-teal" aria-hidden="true" />
          <span>{project.location}</span>
        </p>
      </div>
    </InteractiveCard>
  );
}
