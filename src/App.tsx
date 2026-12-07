import { Navigation } from "@/components/Navigation";
import { SectionHeading } from "@/components/SectionHeading";
import { profile, type SectionId } from "@/content/portfolio";
import { useActiveSection } from "@/hooks/useActiveSection";
import { useI18n } from "@/lib/i18n";
import { AboutSection } from "@/components/sections/AboutSection";
import { HomeSection } from "@/components/sections/HomeSection";

function App() {
  const { t } = useI18n();
  const active = useActiveSection();

  return (
    <>
      <Navigation active={active} />
      <main>
        <HomeSection />
        <PlaceholderSection id="projects" kicker={t.projects.kicker} title={t.projects.heading} />
        <PlaceholderSection
          id="experience"
          kicker={t.experience.kicker}
          title={t.experience.heading}
        />
        <AboutSection />
        <PlaceholderSection id="contact" kicker={t.contact.kicker} title={t.contact.heading} />
      </main>
    </>
  );
}

function PlaceholderSection({
  id,
  kicker,
  title,
}: {
  id: SectionId;
  kicker: string;
  title: string;
}) {
  return (
    <section id={id} className="min-h-svh px-5 py-28 md:px-10 md:py-40">
      <div className="mx-auto max-w-7xl">
        <SectionHeading kicker={kicker} title={title} />
      </div>
    </section>
  );
}

export default App;
