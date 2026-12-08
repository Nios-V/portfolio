import { Navigation } from "@/components/Navigation";
import { AboutSection } from "@/components/sections/AboutSection";
import { ContactSection } from "@/components/sections/ContactSection";
import { ExperienceSection } from "@/components/sections/ExperienceSection";
import { HomeSection } from "@/components/sections/HomeSection";
import { ProjectsSection } from "@/components/sections/ProjectsSection";
import { useActiveSection } from "@/hooks/useActiveSection";
import { ASCIIOctopus } from "@/components/octopus/ASCIIOctopus";
import { SideTentacles } from "@/components/octopus/SideTentacles";

function App() {
  const active = useActiveSection();

  return (
    <>
      <ASCIIOctopus />
      <SideTentacles />
      <Navigation active={active} />
      <main className="relative z-10">
        <HomeSection />
        <ProjectsSection />
        <ExperienceSection />
        <AboutSection />
        <ContactSection />
      </main>
    </>
  );
}

export default App;
