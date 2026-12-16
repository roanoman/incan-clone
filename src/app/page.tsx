import { Footer } from "@/components/layout/Footer";
import { Navbar } from "@/components/layout/Navbar";
import { TopBar } from "@/components/layout/TopBar";
import { About } from "@/components/sections/About";
import { Benefits } from "@/components/sections/Benefits";
import { Capabilities } from "@/components/sections/Capabilities";
import { Hero } from "@/components/sections/Hero";
import { Markets } from "@/components/sections/Markets";
import { Projects } from "@/components/sections/Projects";
import { Why } from "@/components/sections/Why";
import { cn } from "@/lib/utils";

interface PlaceholderSection {
  readonly id: string;
  readonly label: string;
  readonly surfaceClass?: string;
}

const PLACEHOLDER_SECTIONS: readonly PlaceholderSection[] = [
  { id: "process", label: "Process" },
  { id: "licenses", label: "Licenses", surfaceClass: "bg-cloud" },
  { id: "contact", label: "Contact" },
];

export default function HomePage() {
  return (
    <>
      <TopBar />
      <Navbar />
      <main>
        <Hero />
        <Benefits />
        <About />
        <Capabilities />
        <Why />
        <Markets />
        <Projects />
        {PLACEHOLDER_SECTIONS.map((section) => (
          <section
            key={section.id}
            id={section.id}
            className={cn("section-pad", section.surfaceClass)}
          >
            <div className="container-brand">
              <h2 className="text-2xl">{section.label}</h2>
            </div>
          </section>
        ))}
      </main>
      <Footer />
    </>
  );
}
