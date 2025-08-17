import { Button } from "@/components/ui/button";
import {
  ArrowDown,
  Github,
  Linkedin,
  Mail,
  Facebook,
  Instagram,
  Youtube,
} from "lucide-react";

const HeroSection = () => {
  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId);
    element?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section
      id="home"
      className="min-h-screen flex items-center justify-center px-6 pt-20"
    >
      <div className="container mx-auto text-center">
        <div className="animate-fade-in">
          <h1 className="text-5xl md:text-7xl font-bold mb-6">
            <span className="hero-gradient">Ariel P. Sueño</span>
          </h1>
          <p className="text-2xl md:text-3xl text-muted-foreground mb-4 animate-fade-in delay-200">
            Full-Stack Web Developer
          </p>
          <p className="text-lg md:text-xl text-muted-foreground max-w-2xl mx-auto mb-8 animate-fade-in delay-300">
            Crafting modern, scalable web applications with expertise in both
            <span className="accent-gradient font-semibold"> frontend </span>
            and
            <span className="accent-gradient font-semibold"> backend </span>
            technologies. Let's build something amazing together.
          </p>
        </div>

        <div className="flex flex-col sm:flex-row gap-4 justify-center mb-12 animate-slide-up delay-400">
          <Button
            className="btn-hero"
            onClick={() => scrollToSection("contact")}
          >
            Get In Touch
            <Mail className="ml-2 h-4 w-4" />
          </Button>

          <Button
            variant="outline"
            className="btn-ghost"
            onClick={() => scrollToSection("projects")}
          >
            View Projects
            <Github className="ml-2 h-4 w-4" />
          </Button>
        </div>

        <div className="flex justify-center space-x-6 mb-12 animate-fade-in delay-500">
          <a
            href="https://github.com/arieljordz"
            target="_blank"
            rel="noopener noreferrer"
            className="text-muted-foreground hover:text-primary transition-colors duration-300"
          >
            <Github className="h-6 w-6" />
          </a>
          <a
            href="https://www.linkedin.com/in/arieljordz"
            target="_blank"
            rel="noopener noreferrer"
            className="text-muted-foreground hover:text-primary transition-colors duration-300"
          >
            <Linkedin className="h-6 w-6" />
          </a>
          <a
            href="mailto:arieljordz@gmail.com"
            className="text-muted-foreground hover:text-primary transition-colors duration-300"
          >
            <Mail className="h-6 w-6" />
          </a>
          <a
            href="https://facebook.com/arieljordz"
            target="_blank"
            rel="noopener noreferrer"
            className="text-muted-foreground hover:text-primary transition-colors"
          >
            <Facebook className="h-6 w-6" />
          </a>
          <a
            href="https://instagram.com/arieljordz"
            target="_blank"
            rel="noopener noreferrer"
            className="text-muted-foreground hover:text-primary transition-colors"
          >
            <Instagram className="h-6 w-6" />
          </a>
          <a
            href="https://youtube.com/@arieljordz"
            target="_blank"
            rel="noopener noreferrer"
            className="text-muted-foreground hover:text-primary transition-colors"
          >
            <Youtube className="h-6 w-6" />
          </a>
        </div>

        <div className="animate-bounce">
          <button
            onClick={() => scrollToSection("about")}
            className="text-muted-foreground hover:text-primary transition-colors duration-300"
          >
            <ArrowDown className="h-6 w-6 mx-auto" />
          </button>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;
