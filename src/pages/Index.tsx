import Navigation from "@/components/Navigation";
import HeroSection from "@/components/HeroSection";
import AboutSection from "@/components/AboutSection";
import ExperienceSection from "@/components/ExperienceSection";
import SkillsSection from "@/components/SkillsSection";
import ProjectsSection from "@/components/ProjectsSection";
import ContactSection from "@/components/ContactSection";
import { SocialLinks } from "@/components/shared";
import { profile } from "@/data/portfolio";
import { useReveal } from "@/hooks/use-reveal";

const Index = () => {
  useReveal();

  return (
    <>
      <div className="page-backdrop" aria-hidden />
      <a
        href="#about"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[60] focus:rounded-lg focus:bg-primary focus:px-4 focus:py-2 focus:text-primary-foreground"
      >
        Skip to content
      </a>
      <Navigation />
      <main>
        <HeroSection />
        <AboutSection />
        <ExperienceSection />
        <SkillsSection />
        <ProjectsSection />
        <ContactSection />
      </main>

      <footer className="border-t border-border py-10">
        <div className="container flex flex-col items-center justify-between gap-6 px-4 sm:px-6 md:flex-row">
          <div className="text-center md:text-left">
            <p className="font-display font-semibold">{profile.name}</p>
            <p className="text-sm text-muted-foreground">
              © {new Date().getFullYear()} · Built with React, TypeScript & Tailwind CSS
            </p>
          </div>
          <SocialLinks />
        </div>
      </footer>
    </>
  );
};

export default Index;
