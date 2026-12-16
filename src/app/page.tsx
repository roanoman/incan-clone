import { Footer } from "@/components/layout/Footer";
import { Navbar } from "@/components/layout/Navbar";
import { TopBar } from "@/components/layout/TopBar";
import { About } from "@/components/sections/About";
import { Benefits } from "@/components/sections/Benefits";
import { Capabilities } from "@/components/sections/Capabilities";
import { Hero } from "@/components/sections/Hero";
import { cn } from "@/lib/utils";

interface PlaceholderSection {
  readonly id: string;
  readonly label: string;
  readonly surfaceClass?: string;
  readonly headingClass?: string;
}

const PLACEHOLDER_SECTIONS: readonly PlaceholderSection[] = [
  {
    id: "promise",
    label: "Promise",
    surfaceClass: "bg-ocean text-white",
    headingClass: "text-white",
  },
  { id: "why", label: "Why", surfaceClass: "bg-cloud" },
  { id: "markets", label: "Markets" },
  { id: "projects", label: "Projects", surfaceClass: "bg-cloud" },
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
        {PLACEHOLDER_SECTIONS.map((section) => (
          <section
            key={section.id}
            id={section.id}
            className={cn("section-pad", section.surfaceClass)}
          >
            <div className="container-brand">
              <h2 className={cn("text-2xl", section.headingClass)}>
                {section.label}
              </h2>
            </div>
          </section>
        ))}
      </main>
      <Footer />
    </>
  );
}
