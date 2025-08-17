import { Button } from "@/components/ui/button";
import { ExternalLink, Github, Code2 } from "lucide-react";

const ProjectsSection = () => {
  // Placeholder projects - these can be dynamically loaded from GitHub API later
  const projects = [
    {
      id: 1,
      name: "Visitor Management System",
      description:
        "A full-stack system for managing visitor check-ins, check-outs, and records. Built with React, Node.js, Express, and MongoDB, it includes image uploads, real-time updates via Socket.io, and an admin dashboard for monitoring activity.",
      technologies: ["React", "Node.js", "Express.js", "MongoDB", "Socket.io"],
      githubUrl: "https://github.com/arieljordz/visitor-management-system",
      liveUrl: "https://visitor-management-system-six.vercel.app/",
      featured: true,
    },
    {
      id: 2,
      name: "Online Betting App",
      description:
        "A real-time online betting platform with match management, live odds calculation, user authentication, and balance tracking. Features include deposits, withdrawals, and WebSocket-powered updates for an engaging user experience.",
      technologies: ["React", "Node.js", "Express.js", "MongoDB", "Socket.io"],
      githubUrl: "https://github.com/arieljordz/kukuysXbet",
      liveUrl: "https://kukuysxbet.vercel.app/",
      featured: true,
    },
    {
      id: 3,
      name: "Inventory Management System",
      description:
        "A full-stack inventory system that manages products, stock levels, and inventory movements. Includes product CRUD operations, search, pagination, and reporting with React frontend and MongoDB backend.",
      technologies: ["React", "Node.js", "Express.js", "MongoDB"],
      githubUrl: "https://github.com/arieljordz/inventory-system",
      liveUrl: "https://inventory-system-brown.vercel.app/",
      featured: true,
    },
    {
      id: 4,
      name: "Race Gaming App",
      description:
        "A browser-based racing game built with JavaScript, HTML, CSS, and Bootstrap. Utilizes local storage for saving progress and provides an interactive, responsive gaming experience.",
      technologies: ["HTML", "Local Storage", "Bootstrap", "JavaScript"],
      githubUrl: "https://github.com/arieljordz/KukuysRace",
      liveUrl: "https://kukuys-race.vercel.app/",
      featured: true,
    },
    {
      id: 5,
      name: "YouTube Queuing App",
      description:
        "A web application that allows users to create and manage a queue of YouTube videos for seamless group or personal playback. Built with React, Node.js, Express, and MongoDB, featuring real-time updates and an intuitive interface.",
      technologies: ["React", "Node.js", "Express.js", "MongoDB"],
      githubUrl: "https://github.com/arieljordz/YT_QUEUE_APP",
      liveUrl: "https://youtube-queueing-app.vercel.app/",
      featured: false,
    },
    {
      id: 6,
      name: "Password Manager Extension",
      description:
        "A browser extension for securely storing, generating, and managing passwords. Implements local storage encryption and provides a clean interface for quick access to credentials.",
      technologies: ["HTML", "CSS", "JavaScript", "Local Storage"],
      githubUrl: "https://github.com/arieljordz/PasswordManagerExtension",
      liveUrl: "https://PasswordManagerExtension.app/",
      featured: false,
    },
  ];

  const featuredProjects = projects.filter((project) => project.featured);
  const otherProjects = projects.filter((project) => !project.featured);

  return (
    <section id="projects" className="py-20 px-6">
      <div className="container mx-auto max-w-6xl">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-4 hero-gradient">
            Featured Projects
          </h2>
          <p className="text-muted-foreground text-lg">
            Some of my recent work and contributions
          </p>
        </div>

        {/* Featured Projects */}
        <div className="grid lg:grid-cols-2 gap-8 mb-16">
          {featuredProjects.map((project, index) => (
            <div
              key={project.id}
              className="animate-slide-up"
              style={{ animationDelay: `${index * 0.2}s` }}
            >
              <div className="portfolio-card h-full">
                <div className="flex items-center justify-between mb-4">
                  <h3 className="text-xl font-semibold accent-gradient">
                    {project.name}
                  </h3>
                  <Code2 className="h-5 w-5 text-muted-foreground" />
                </div>

                <p className="text-muted-foreground mb-4 leading-relaxed">
                  {project.description}
                </p>

                <div className="flex flex-wrap gap-2 mb-6">
                  {project.technologies.map((tech) => (
                    <span key={tech} className="skill-badge text-xs">
                      {tech}
                    </span>
                  ))}
                </div>

                <div className="flex gap-3 mt-auto">
                  <Button
                    variant="outline"
                    size="sm"
                    className="btn-ghost flex-1"
                    asChild
                  >
                    <a
                      href={project.githubUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      <Github className="h-4 w-4 mr-2" />
                      Code
                    </a>
                  </Button>

                  <Button size="sm" className="btn-hero flex-1" asChild>
                    <a
                      href={project.liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      <ExternalLink className="h-4 w-4 mr-2" />
                      Live Demo
                    </a>
                  </Button>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Other Projects */}
        <div className="text-center mb-8">
          <h3 className="text-2xl font-semibold accent-gradient">
            Other Projects
          </h3>
        </div>

        <div className="grid md:grid-cols-2 gap-6">
          {otherProjects.map((project, index) => (
            <div
              key={project.id}
              className="animate-fade-in"
              style={{ animationDelay: `${(index + 2) * 0.1}s` }}
            >
              <div className="portfolio-card">
                <div className="flex items-center justify-between mb-3">
                  <h4 className="text-lg font-semibold">{project.name}</h4>
                  <div className="flex gap-2">
                    <a
                      href={project.githubUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-muted-foreground hover:text-primary transition-colors"
                    >
                      <Github className="h-4 w-4" />
                    </a>
                    <a
                      href={project.liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-muted-foreground hover:text-accent transition-colors"
                    >
                      <ExternalLink className="h-4 w-4" />
                    </a>
                  </div>
                </div>

                <p className="text-muted-foreground text-sm mb-3">
                  {project.description}
                </p>

                <div className="flex flex-wrap gap-1">
                  {project.technologies.map((tech) => (
                    <span key={tech} className="skill-badge text-xs">
                      {tech}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* GitHub CTA */}
        <div className="text-center mt-12 animate-fade-in delay-500">
          <p className="text-muted-foreground mb-4">
            Want to see more? Check out my GitHub for additional projects and
            contributions.
          </p>
          <Button variant="outline" className="btn-ghost" asChild>
            <a
              href="https://github.com/arieljordz"
              target="_blank"
              rel="noopener noreferrer"
            >
              <Github className="h-4 w-4 mr-2" />
              View All Repositories
            </a>
          </Button>
        </div>
      </div>
    </section>
  );
};

export default ProjectsSection;
