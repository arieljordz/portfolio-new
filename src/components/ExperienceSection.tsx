import { CheckCircle2 } from "lucide-react";
import { experience } from "@/data/portfolio";
import { SectionHeading } from "@/components/shared";

const ExperienceSection = () => {
  return (
    <section id="experience" className="py-24 md:py-32">
      <div className="container px-4 sm:px-6">
        <SectionHeading
          index="02"
          eyebrow="Experience"
          title="From enterprise .NET to shipping full-stack products."
          description="A few years of building business systems, APIs and real-time web apps — here's how that path looks."
        />

        <ol className="relative space-y-6 border-l border-border pl-6 md:ml-[11.5rem] md:pl-10">
          {experience.map((job, i) => (
            <li key={job.role} className="reveal relative" style={{ transitionDelay: `${i * 60}ms` }}>
              {/* timeline node */}
              <span
                className="absolute -left-[31px] top-7 flex h-3 w-3 items-center justify-center rounded-full border-2 border-primary bg-background md:-left-[47px]"
                aria-hidden
              />
              {/* period (left column on desktop) */}
              <p className="mb-2 font-mono text-xs uppercase tracking-wider text-primary md:absolute md:-left-[13.5rem] md:top-6 md:mb-0 md:w-40 md:text-right">
                {job.period}
              </p>

              <article className="surface p-6 md:p-8">
                <div className="mb-4 flex flex-col gap-1 sm:flex-row sm:items-baseline sm:justify-between">
                  <h3 className="text-xl font-semibold">{job.role}</h3>
                  <span className="text-sm text-muted-foreground">{job.org}</span>
                </div>
                <p className="mb-5 text-muted-foreground">{job.summary}</p>
                <ul className="mb-6 space-y-2.5">
                  {job.points.map((point) => (
                    <li key={point} className="flex gap-3 text-sm leading-relaxed text-foreground/85">
                      <CheckCircle2 className="mt-0.5 h-4 w-4 flex-shrink-0 text-primary" />
                      {point}
                    </li>
                  ))}
                </ul>
                <div className="flex flex-wrap gap-1.5">
                  {job.stack.map((tech) => (
                    <span key={tech} className="chip">
                      {tech}
                    </span>
                  ))}
                </div>
              </article>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
};

export default ExperienceSection;
