// src/app/page.tsx
import Nav from "../components/layout/Nav";
import Footer from "../components/layout/Footer";

export default function HomePage() {
  return (
    <>
      <Nav />
      <main>
        <section>
          <Hero />
          <About />
          <Experience />
          <Skills />
          <Projects />
          <SystemDesign />
          <Github />
          <Blog />
          <Contact />
        </section>
      </main>
      <Footer />
    </>
  );
}
