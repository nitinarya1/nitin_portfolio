import Masthead from "./components/Masthead";
import Hero from "./components/Hero";
import Experience from "./components/Experience";
import Projects from "./components/Projects";
import Skills from "./components/Skills";
import Education from "./components/Education";
import Contact from "./components/Contact";
import RevealObserver from "./components/RevealObserver";
import { HangingSpider } from "./components/WebArt";

export default function Home() {
  return (
    <>
      <RevealObserver />
      <Masthead />
      <HangingSpider />
      <main>
        <Hero />
        <Experience />
        <Projects />
        <Skills />
        <Education />
        <Contact />
      </main>
    </>
  );
}
