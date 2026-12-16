import { featuredProjects } from "@/data/content";
import { Button } from "@/components/ui/Button";
import { FadeIn } from "@/components/ui/FadeIn";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { ProjectCard } from "./ProjectCard";

export function Projects() {
  return (
    <section id="projects" className="section-pad bg-cloud">
      <div className="container-brand">
        <FadeIn>
          <div className="mb-11 flex flex-col items-start gap-6 lg:flex-row lg:items-end lg:justify-between lg:gap-8">
            <SectionHeading
              eyebrow="Featured Projects"
              title={
                <>
                  Transforming properties{" "}
                  <br className="hidden lg:inline" />
                  across the region
                </>
              }
            />

            <Button
              href="#contact"
              variant="outline"
              showArrow
              className="shrink-0"
            >
              View All Projects
            </Button>
          </div>
        </FadeIn>

        <div className="grid grid-cols-1 gap-7 md:grid-cols-2 lg:grid-cols-3">
          {featuredProjects.map((project, index) => (
            <ProjectCard
              key={project.title}
              project={project}
              index={index}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
