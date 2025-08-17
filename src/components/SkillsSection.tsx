const SkillsSection = () => {
  const skills = [
    { name: "HTML", category: "Frontend", level: 95 },
    { name: "CSS", category: "Frontend", level: 90 },
    { name: "JavaScript", category: "Frontend", level: 88 },
    { name: "ReactJS", category: "Frontend", level: 85 },
    { name: "Tailwind", category: "Frontend", level: 90 },
    { name: "Bootstrap", category: "Frontend", level: 85 },
    { name: "C#", category: "Backend", level: 88 },
    { name: "MVC", category: "Backend", level: 85 },
    { name: "Asp.Net", category: "Backend", level: 85 },
    { name: ".NET Core", category: "Backend", level: 87 },
    { name: "Node.js", category: "Backend", level: 87 },
    { name: "Express.js", category: "Backend", level: 87 },
    { name: "MSSQL", category: "Database", level: 82 },
    { name: "MySQL", category: "Database", level: 82 },
    { name: "MongoDB", category: "Database", level: 75 },
  ];

  const frontendSkills = skills.filter(
    (skill) => skill.category === "Frontend"
  );
  const backendSkills = skills.filter((skill) => skill.category === "Backend");
  const databaseSkills = skills.filter(
    (skill) => skill.category === "Database"
  );

  return (
    <section id="skills" className="py-20 px-6 bg-muted/20">
      <div className="container mx-auto max-w-6xl">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-4 hero-gradient">
            Technical Skills
          </h2>
          <p className="text-muted-foreground text-lg">
            Technologies and tools I work with to bring ideas to life
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8 mb-12">
          {/* Frontend Skills */}
          <div className="animate-slide-up">
            <div className="portfolio-card">
              <h3 className="text-xl font-semibold mb-6 text-center accent-gradient">
                Frontend
              </h3>
              <div className="space-y-4">
                {frontendSkills.map((skill, index) => (
                  <div
                    key={skill.name}
                    className="animate-fade-in"
                    style={{ animationDelay: `${index * 0.1}s` }}
                  >
                    <div className="flex justify-between mb-1">
                      <span className="text-sm font-medium">{skill.name}</span>
                      <span className="text-sm text-muted-foreground">
                        {skill.level}%
                      </span>
                    </div>
                    <div className="w-full bg-secondary rounded-full h-2">
                      <div
                        className="bg-gradient-primary h-2 rounded-full transition-all duration-1000 ease-out"
                        style={{ width: `${skill.level}%` }}
                      ></div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Backend Skills */}
          <div className="animate-slide-up delay-200">
            <div className="portfolio-card">
              <h3 className="text-xl font-semibold mb-6 text-center accent-gradient">
                Backend
              </h3>
              <div className="space-y-4">
                {backendSkills.map((skill, index) => (
                  <div
                    key={skill.name}
                    className="animate-fade-in"
                    style={{ animationDelay: `${(index + 6) * 0.1}s` }}
                  >
                    <div className="flex justify-between mb-1">
                      <span className="text-sm font-medium">{skill.name}</span>
                      <span className="text-sm text-muted-foreground">
                        {skill.level}%
                      </span>
                    </div>
                    <div className="w-full bg-secondary rounded-full h-2">
                      <div
                        className="bg-gradient-accent h-2 rounded-full transition-all duration-1000 ease-out"
                        style={{ width: `${skill.level}%` }}
                      ></div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Database Skills */}
          <div className="animate-slide-up delay-400">
            <div className="portfolio-card">
              <h3 className="text-xl font-semibold mb-6 text-center accent-gradient">
                Database
              </h3>
              <div className="space-y-4">
                {databaseSkills.map((skill, index) => (
                  <div
                    key={skill.name}
                    className="animate-fade-in"
                    style={{ animationDelay: `${(index + 9) * 0.1}s` }}
                  >
                    <div className="flex justify-between mb-1">
                      <span className="text-sm font-medium">{skill.name}</span>
                      <span className="text-sm text-muted-foreground">
                        {skill.level}%
                      </span>
                    </div>
                    <div className="w-full bg-secondary rounded-full h-2">
                      <div
                        className="bg-gradient-primary h-2 rounded-full transition-all duration-1000 ease-out"
                        style={{ width: `${skill.level}%` }}
                      ></div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

        </div>

        {/* Quick Skills Tags */}
        <div className="text-center animate-fade-in delay-500">
          <h4 className="text-lg font-semibold mb-6">
            Technologies I Love Working With
          </h4>
          <div className="flex flex-wrap justify-center gap-3">
            {skills.map((skill) => (
              <span key={skill.name} className="skill-badge">
                {skill.name}
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default SkillsSection;
