import { Footer } from "@/components/layout/Footer";
import { Navbar } from "@/components/layout/Navbar";
import { TopBar } from "@/components/layout/TopBar";
import { About } from "@/components/sections/About";
import { Benefits } from "@/components/sections/Benefits";
import { Capabilities } from "@/components/sections/Capabilities";
import { Cta } from "@/components/sections/Cta";
import { Hero } from "@/components/sections/Hero";
import { Licenses } from "@/components/sections/Licenses";
import { Markets } from "@/components/sections/Markets";
import { Process } from "@/components/sections/Process";
import { Projects } from "@/components/sections/Projects";
import { Why } from "@/components/sections/Why";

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
        <Process />
        <Licenses />
        <Cta />
      </main>
      <Footer />
    </>
  );
}
