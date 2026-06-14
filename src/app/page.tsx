import { EditorChrome } from "@/components/editor/EditorChrome";
import About from "@/components/sections/About";
import Blog from "@/components/sections/Blog";
import Contact from "@/components/sections/Contact";
import Experience from "@/components/sections/Experience";
import Github from "@/components/sections/Github";
import Hero from "@/components/sections/Hero";
import Projects from "@/components/sections/Projects";
import Skills from "@/components/sections/Skills";
import SystemDesign from "@/components/sections/SystemDesign";
import { SpotlightEffect } from "@/components/ui/SpotlightEffect";

export default function HomePage() {
  return (
    <EditorChrome>
      <SpotlightEffect />
      <div className="noise-overlay" aria-hidden="true" />
      <div className="relative z-10">
        <Hero />
        <About />
        <Experience />
        <Skills />
        <Projects />
        <SystemDesign />
        <Github />
        <Blog />
        <Contact />
      </div>
    </EditorChrome>
  );
}

/* CHECKPOINT: phase-5 DONE */
