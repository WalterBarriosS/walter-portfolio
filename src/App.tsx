import { AboutSection } from "./components/AboutSection";
import { HeroSection } from "./components/HeroSection";
import { ContactSection } from "./components/ContactSection";
import { Footer } from "./components/Footer";
import { Navbar } from "./components/Navbar";
import { TechStackSection } from "./components/TechStackSection";
import { ProjectsSection } from "./components/ProjectsSection";
import { ExperienceSection } from "./components/ExperienceSection";


function App() {
  return (
    <main className="min-h-screen bg-slate-50 text-slate-900">
      <Navbar />
      <HeroSection />
      <AboutSection />
      <TechStackSection />
      <ProjectsSection />
      <ExperienceSection />
      <ContactSection />
      <Footer />
    </main>
  );
}

export default App;