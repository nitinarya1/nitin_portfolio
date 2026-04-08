import Navbar from "./components/Navbar";
import HeroSection from "./components/HeroSection";
import StartupsSection from "./components/StartupsSection";
import ProjectsSection from "./components/ProjectsSection";
import HireMeSection from "./components/HireMeSection";
import ExperienceSection from "./components/ExperienceSection";
import ImpactSection from "./components/ImpactSection";
import ContactSection from "./components/ContactSection";
import Footer from "./components/Footer";
import CursorGlow from "./components/CursorGlow";

export default function Home() {
  return (
    <main className="min-h-screen bg-[#0a0a0f] selection:bg-violet-500/30">
      <CursorGlow />
      <Navbar />
      
      <HeroSection />
      <StartupsSection />
      <ProjectsSection />
      <HireMeSection />
      <ExperienceSection />
      <ImpactSection />
      <ContactSection />
      
      <Footer />
    </main>
  );
}
