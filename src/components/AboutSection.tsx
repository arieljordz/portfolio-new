import { focusAreas, profile, stats } from "@/data/portfolio";
import { SectionHeading, iconMap } from "@/components/shared";

const AboutSection = () => {
  return (
    <section id="about" className="py-24 md:py-32">
      <div className="container px-4 sm:px-6">
        <SectionHeading index="01" eyebrow="About" title="Engineer by trade, problem solver by habit." />

        <div className="grid gap-10 lg:grid-cols-[1fr_1.1fr] lg:gap-16">
          <div className="reveal space-y-5 text-base leading-relaxed text-muted-foreground md:text-lg">
            {profile.about.map((p) => (
              <p key={p}>{p}</p>
            ))}

            {/* Stats repeat here on mobile, where the hero card is hidden */}
            <dl className="grid grid-cols-2 gap-3 pt-2 sm:hidden">
              {stats.map((stat) => (
                <div key={stat.label} className="surface px-4 py-3">
                  <dt className="text-xs text-muted-foreground">{stat.label}</dt>
                  <dd className="font-display text-2xl font-bold text-foreground">{stat.value}</dd>
                </div>
              ))}
            </dl>
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            {focusAreas.map((area, i) => {
              const Icon = iconMap[area.icon];
              return (
                <div key={area.title} className="reveal" style={{ transitionDelay: `${i * 80}ms` }}>
                <div className="surface surface-hover h-full p-6">
                  <div className="mb-4 flex h-10 w-10 items-center justify-center rounded-lg bg-primary/10 text-primary">
                    <Icon className="h-5 w-5" />
                  </div>
                  <h3 className="mb-2 text-lg font-semibold">{area.title}</h3>
                  <p className="text-sm leading-relaxed text-muted-foreground">{area.text}</p>
                </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
};

export default AboutSection;
