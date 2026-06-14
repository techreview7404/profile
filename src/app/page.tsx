import Footer from "@/components/layout/Footer";
import Nav from "@/components/layout/Nav";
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
    <div className="relative min-h-screen overflow-x-clip bg-base text-text-1">
      <SpotlightEffect />
      <div className="noise-overlay" aria-hidden="true" />
      <Nav />
      <main className="relative z-10">
        <Hero />
        <About />
        <Experience />
        <Skills />
        <Projects />
        <SystemDesign />
        <Github />
        <Blog />
        <Contact />
      </main>
      <Footer />
    </div>
  );
}

/* CHECKPOINT: phase-4 DONE */
