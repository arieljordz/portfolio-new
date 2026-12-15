import { ArrowDown, ArrowRight, MapPin } from "lucide-react";
import { profile, stats } from "@/data/portfolio";
import { SocialLinks } from "@/components/shared";

const codeLines: { k: string; v: string }[] = [
  { k: "role", v: `"Senior Full Stack .NET Dev"` },
  { k: "experience", v: `"10+ years"` },
  { k: "backend", v: `["C#", "ASP.NET Core", "Node.js"]` },
  { k: "frontend", v: `["Angular", "React", "TypeScript"]` },
  { k: "data", v: `["SQL Server", "MongoDB", "PostgreSQL", "Redis"]` },
  { k: "cloud", v: `["AWS", "Azure", "Vercel", "Render"]` },
  { k: "ai", v: `["Claude Code", "Copilot", "MCP"]` },
  { k: "openToWork", v: "true" },
];

const HeroSection = () => {
  return (
    <section id="home" className="relative flex min-h-[100svh] items-center pt-24 pb-16">
      <div className="container grid items-center gap-14 px-4 sm:px-6 lg:grid-cols-[1.15fr_0.85fr]">
        <div>
          {profile.available && (
            <div className="animate-enter mb-6 inline-flex items-center gap-2.5 rounded-full border border-primary/30 bg-primary/10 px-3.5 py-1.5 text-xs font-medium text-primary">
              <span className="pulse-dot" />
              Available for freelance & full-time roles
            </div>
          )}

          <h1 className="animate-enter text-4xl font-bold leading-[1.05] sm:text-6xl lg:text-7xl" style={{ animationDelay: "80ms" }}>
            Hi, I'm {profile.shortName}.
            <br />
            <span className="text-gradient">I build for the web.</span>
          </h1>

          <p className="animate-enter mt-6 font-mono text-xs uppercase tracking-wider text-primary sm:text-sm" style={{ animationDelay: "140ms" }}>
            {profile.specialty}
          </p>

          <p className="animate-enter mt-3 max-w-xl text-base text-muted-foreground sm:text-lg" style={{ animationDelay: "160ms" }}>
            {profile.role} — {profile.tagline}
          </p>

          <p className="animate-enter mt-4 flex items-center gap-2 text-sm text-muted-foreground" style={{ animationDelay: "200ms" }}>
            <MapPin className="h-4 w-4 text-primary" /> {profile.location}
          </p>

          <div className="animate-enter mt-8 flex flex-col gap-3 sm:flex-row" style={{ animationDelay: "260ms" }}>
            <a href="#projects" className="btn-primary">
              View my work <ArrowRight className="h-4 w-4" />
            </a>
            <a href="#contact" className="btn-outline">
              Let's talk
            </a>
          </div>

          <SocialLinks className="animate-enter mt-8" />
        </div>

        {/* Code card */}
        <div className="animate-enter hidden sm:block" style={{ animationDelay: "320ms" }}>
          <div className="surface overflow-hidden">
            <div className="flex items-center gap-2 border-b border-border px-4 py-3">
              <span className="h-3 w-3 rounded-full bg-[#ff5f57]" />
              <span className="h-3 w-3 rounded-full bg-[#febc2e]" />
              <span className="h-3 w-3 rounded-full bg-[#28c840]" />
              <span className="ml-3 font-mono text-xs text-muted-foreground">ariel.ts</span>
            </div>
            <pre className="overflow-x-auto p-5 font-mono text-[13px] leading-7">
              <code>
                <span className="text-accent">const</span> <span className="text-foreground">developer</span>{" "}
                <span className="text-muted-foreground">=</span> {"{"}
                {"\n"}
                {codeLines.map((line) => (
                  <span key={line.k}>
                    {"  "}
                    <span className="text-primary">{line.k}</span>
                    <span className="text-muted-foreground">: </span>
                    <span className="text-foreground/85">{line.v}</span>
                    <span className="text-muted-foreground">,</span>
                    {"\n"}
                  </span>
                ))}
                {"}"};
              </code>
            </pre>
          </div>

          <dl className="mt-4 grid grid-cols-2 gap-3">
            {stats.map((stat) => (
              <div key={stat.label} className="surface px-4 py-3">
                <dt className="text-xs text-muted-foreground">{stat.label}</dt>
                <dd className="font-display text-2xl font-bold text-foreground">{stat.value}</dd>
              </div>
            ))}
          </dl>
        </div>
      </div>

      <a
        href="#about"
        aria-label="Scroll to about"
        className="absolute bottom-6 left-1/2 hidden -translate-x-1/2 animate-bounce text-muted-foreground transition-colors hover:text-primary md:block"
      >
        <ArrowDown className="h-5 w-5" />
      </a>
    </section>
  );
};

export default HeroSection;
