import Loader from "@/components/Loader";
import MouseGlow from "@/components/MouseGlow";
import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import About from "@/components/About";
import Stats from "@/components/Stats";
import Skills from "@/components/Skills";
import Experience from "@/components/Experience";
import Projects from "@/components/Projects";
import Gallery from "@/components/Gallery";
import EducationSoftware from "@/components/EducationSoftware";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <>
      <Loader />
      <MouseGlow />
      <Navbar />
      <main className="relative z-[2]">
        <Hero />
        <div className="max-w-5xl mx-auto px-10">
          <div className="dim-divider" />
        </div>
        <About />
        <Stats />
        <Skills />
        <Experience />
        <Projects />
        <Gallery />
        <EducationSoftware />
        <div className="max-w-5xl mx-auto px-10">
          <div className="dim-divider" />
        </div>
        <Contact />
        <Footer />
      </main>
    </>
  );
}
