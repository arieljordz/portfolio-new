const AboutSection = () => {
  return (
    <section id="about" className="py-20 px-6">
      <div className="container mx-auto max-w-4xl">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-4 hero-gradient">
            About Me
          </h2>
          <p className="text-muted-foreground text-lg">
            Passionate developer with a love for clean code and elegant solutions
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-12 items-center">
          <div className="animate-slide-up">
            <div className="portfolio-card">
              <h3 className="text-2xl font-semibold mb-4 accent-gradient">
                My Journey
              </h3>
              <p className="text-muted-foreground leading-relaxed mb-4">
                With years of experience in full-stack development, I specialize in creating 
                robust, scalable web applications that deliver exceptional user experiences. 
                My expertise spans both frontend and backend technologies.
              </p>
              <p className="text-muted-foreground leading-relaxed">
                I'm passionate about staying current with emerging technologies and best practices, 
                constantly learning and evolving my skills to build better solutions for complex challenges.
              </p>
            </div>
          </div>

          <div className="animate-slide-up delay-200">
            <div className="portfolio-card">
              <h3 className="text-2xl font-semibold mb-6 accent-gradient">
                What I Do
              </h3>
              <div className="space-y-4">
                <div className="flex items-start">
                  <div className="w-2 h-2 bg-primary rounded-full mt-3 mr-4 flex-shrink-0"></div>
                  <div>
                    <h4 className="font-semibold mb-1">Frontend Development</h4>
                    <p className="text-muted-foreground text-sm">
                      Creating responsive, interactive user interfaces with React, JavaScript, and modern CSS frameworks
                    </p>
                  </div>
                </div>
                
                <div className="flex items-start">
                  <div className="w-2 h-2 bg-accent rounded-full mt-3 mr-4 flex-shrink-0"></div>
                  <div>
                    <h4 className="font-semibold mb-1">Backend Development</h4>
                    <p className="text-muted-foreground text-sm">
                      Building scalable server-side applications with .NET Core, C#, and robust database solutions
                    </p>
                  </div>
                </div>
                
                <div className="flex items-start">
                  <div className="w-2 h-2 bg-primary rounded-full mt-3 mr-4 flex-shrink-0"></div>
                  <div>
                    <h4 className="font-semibold mb-1">Full-Stack Solutions</h4>
                    <p className="text-muted-foreground text-sm">
                      Delivering end-to-end web solutions from concept to deployment with modern development practices
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default AboutSection;