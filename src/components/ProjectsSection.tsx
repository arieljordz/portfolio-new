import { useMemo, useState } from "react";
import { ArrowUpRight, Github, Lock, Sparkles } from "lucide-react";
import { projects, type Project, type ProjectCategory } from "@/data/portfolio";
import { SectionHeading } from "@/components/shared";
import { cn } from "@/lib/utils";

const filters: ("All" | ProjectCategory)[] = ["All", "Full-Stack", "Mobile", "Frontend", ".NET", "Tools"];

const ProjectLinks = ({ project, compact = false }: { project: Project; compact?: boolean }) => {
  if (!project.githubUrl && !project.liveUrl) {
    return (
      <span className="inline-flex items-center gap-1.5 text-xs text-muted-foreground">
        <Lock className="h-3.5 w-3.5" /> Source not public
      </span>
    );
  }
  return (
    <div className="flex flex-wrap gap-2">
      {project.liveUrl && (
        <a
          href={project.liveUrl}
          target="_blank"
          rel="noopener noreferrer"
          className={cn("btn-primary", compact ? "!px-3.5 !py-2 !text-xs" : "!px-4 !py-2.5")}
        >
          Live demo <ArrowUpRight className="h-4 w-4" />
        </a>
      )}
      {project.githubUrl && (
        <a
          href={project.githubUrl}
          target="_blank"
          rel="noopener noreferrer"
          className={cn("btn-outline", compact ? "!px-3.5 !py-2 !text-xs" : "!px-4 !py-2.5")}
        >
          <Github className="h-4 w-4" /> Code
        </a>
      )}
    </div>
  );
};

const FeaturedCard = ({ project, index }: { project: Project; index: number }) => (
  <article className="surface surface-hover animate-enter flex h-full flex-col p-6 md:p-8" style={{ animationDelay: `${index * 70}ms` }}>
    <div className="mb-4 flex items-center justify-between gap-3">
      <span className="inline-flex items-center gap-1.5 font-mono text-xs text-primary">
        <Sparkles className="h-3.5 w-3.5" /> Featured · {project.year}
      </span>
      <div className="flex items-center gap-2">
        {project.status && (
          <span className="rounded-full border border-accent/40 bg-accent/10 px-2 py-0.5 text-[11px] font-medium text-accent">
            {project.status}
          </span>
        )}
        <span className="font-mono text-xs text-muted-foreground">{project.category}</span>
      </div>
    </div>
    <h3 className="mb-3 text-2xl font-semibold">{project.name}</h3>
    <p className="mb-5 leading-relaxed text-muted-foreground">{project.description}</p>

    {project.highlights && project.highlights.length > 0 && (
      <ul className="mb-6 space-y-2 border-l border-primary/30 pl-4">
        {project.highlights.map((h) => (
          <li key={h} className="text-sm text-foreground/85">
            {h}
          </li>
        ))}
      </ul>
    )}

    <div className="mb-6 flex flex-wrap gap-1.5">
      {project.technologies.map((tech) => (
        <span key={tech} className="chip">
          {tech}
        </span>
      ))}
    </div>

    <div className="mt-auto">
      <ProjectLinks project={project} />
    </div>
  </article>
);

const CompactCard = ({ project, index }: { project: Project; index: number }) => (
  <article className="surface surface-hover animate-enter flex h-full flex-col p-6" style={{ animationDelay: `${index * 50}ms` }}>
    <div className="mb-3 flex items-center justify-between gap-3">
      <span className="font-mono text-xs text-muted-foreground">
        {project.category} · {project.year}
      </span>
      {project.status && (
        <span className="rounded-full border border-accent/40 bg-accent/10 px-2 py-0.5 text-[11px] font-medium text-accent">
          {project.status}
        </span>
      )}
    </div>
    <h3 className="mb-2 text-lg font-semibold">{project.name}</h3>
    <p className="mb-4 text-sm leading-relaxed text-muted-foreground">{project.description}</p>
    <div className="mb-5 flex flex-wrap gap-1.5">
      {project.technologies.map((tech) => (
        <span key={tech} className="chip">
          {tech}
        </span>
      ))}
    </div>
    <div className="mt-auto">
      <ProjectLinks project={project} compact />
    </div>
  </article>
);

const ProjectsSection = () => {
  const [filter, setFilter] = useState<(typeof filters)[number]>("All");

  const visible = useMemo(
    () => (filter === "All" ? projects : projects.filter((p) => p.category === filter)),
    [filter]
  );
  const featured = visible.filter((p) => p.featured);
  const others = visible.filter((p) => !p.featured);

  return (
    <section id="projects" className="py-24 md:py-32">
      <div className="container px-4 sm:px-6">
        <SectionHeading
          index="04"
          eyebrow="Projects"
          title="Selected work."
          description="Products I've designed, built and deployed — from real-time apps to business systems and desktop tools."
        />

        <div className="reveal mb-10 flex gap-2 overflow-x-auto pb-1" role="tablist" aria-label="Filter projects">
          {filters.map((f) => {
            const count = f === "All" ? projects.length : projects.filter((p) => p.category === f).length;
            return (
              <button
                key={f}
                type="button"
                role="tab"
                aria-selected={filter === f}
                onClick={() => setFilter(f)}
                className={cn(
                  "flex-shrink-0 rounded-full border px-4 py-2 text-sm transition-colors",
                  filter === f
                    ? "border-primary bg-primary text-primary-foreground"
                    : "border-border text-muted-foreground hover:border-primary/50 hover:text-foreground"
                )}
              >
                {f} <span className="ml-1 font-mono text-xs opacity-70">{count}</span>
              </button>
            );
          })}
        </div>

        {featured.length > 0 && (
          <div key={`f-${filter}`} className="mb-6 grid gap-6 lg:grid-cols-2">
            {featured.map((project, i) => (
              <FeaturedCard key={project.name} project={project} index={i} />
            ))}
          </div>
        )}

        {others.length > 0 && (
          <div key={`o-${filter}`} className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {others.map((project, i) => (
              <CompactCard key={project.name} project={project} index={i} />
            ))}
          </div>
        )}

        <div className="reveal mt-14 flex flex-col items-center gap-4 text-center">
          <p className="text-muted-foreground">More experiments and source code live on GitHub.</p>
          <a href="https://github.com/arieljordz" target="_blank" rel="noopener noreferrer" className="btn-outline">
            <Github className="h-4 w-4" /> View all repositories
          </a>
        </div>
      </div>
    </section>
  );
};

export default ProjectsSection;
