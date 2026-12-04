import { Wrench } from "lucide-react";
import { skillGroups, tools } from "@/data/portfolio";
import { SectionHeading, iconMap } from "@/components/shared";

const SkillsSection = () => {
  return (
    <section id="skills" className="py-24 md:py-32">
      <div className="container px-4 sm:px-6">
        <SectionHeading
          index="03"
          eyebrow="Stack & Tools"
          title="What I build with."
          description="Languages, frameworks, cloud services and tools I've used across 10+ years of professional work and personal projects."
        />

        <div className="grid gap-4 md:grid-cols-2 md:[&>*:last-child:nth-child(odd)]:col-span-2">
          {skillGroups.map((group, i) => {
            const Icon = iconMap[group.icon];
            return (
              <div key={group.title} className="reveal" style={{ transitionDelay: `${i * 70}ms` }}>
                <div className="surface h-full p-6 md:p-7">
                  <div className="mb-5 flex items-center gap-3">
                    <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary/10 text-primary">
                      <Icon className="h-5 w-5" />
                    </div>
                    <h3 className="text-lg font-semibold">{group.title}</h3>
                    <span className="ml-auto font-mono text-xs text-muted-foreground">
                      {String(group.items.length).padStart(2, "0")}
                    </span>
                  </div>
                  <div className="flex flex-wrap gap-2">
                    {group.items.map((item) => (
                      <span key={item} className="chip-lg">
                        {item}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        <div className="reveal mt-4">
          <div className="surface p-6 md:p-7">
            <div className="mb-5 flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-accent/10 text-accent">
                <Wrench className="h-5 w-5" />
              </div>
              <h3 className="text-lg font-semibold">Tools & Platforms</h3>
            </div>
            <div className="flex flex-wrap gap-2">
              {tools.map((tool) => (
                <span key={tool} className="chip-lg">
                  {tool}
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default SkillsSection;
