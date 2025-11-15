import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { ExternalLink, Github } from "lucide-react";

const Projects = () => {
  const projects = [
    {
      title: "Task-buddy",
      description:
        "A task management app with add, edit, delete functionality and priority labels. Features an intuitive interface with task completion tracking and category organization.",
      tags: ["React.js", "JavaScript", "Vite", "GitHub Pages"],
      github: "https://github.com/apsingh1923/task-buddy",
      demo: "https://apsingh1923.github.io/task-buddy/",
    },
    {
      title: "Simon Say Game",
      description:
        "Interactive memory-based game with random color sound sequences, dynamic difficulty, engaging animations, and score tracking. Fully responsive UI for all devices.",
      tags: ["HTML", "CSS", "JavaScript", "Responsive"],
      github: "https://github.com/apsingh1923/Simon-Say-Game",
      demo: "https://apsingh1923.github.io/Simon-Say-Game/",
    },
    {
      title: "Online Voting Management System",
      description:
        "Secure online voting platform for digital elections with user-friendly UI. Features SQL database with JDBC for voter details, vote tracking, and one-person-one-vote integrity.",
      tags: ["Java", "SQL", "JavaScript", "JDBC"],
      github: "#",
      demo: "#",
    },
  ];

  return (
    <section id="projects" className="py-20 container mx-auto px-4">
      <div className="max-w-6xl mx-auto">
        <h2 className="text-4xl font-bold text-center mb-4 text-foreground">
          Featured Projects
        </h2>
        <p className="text-center text-muted-foreground mb-12 max-w-2xl mx-auto">
          Real-world applications demonstrating technical expertise and
          problem-solving skills
        </p>
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {projects.map((project) => (
            <Card
              key={project.title}
              className="flex flex-col shadow-card hover:shadow-hover transition-smooth hover:-translate-y-1"
            >
              <CardHeader>
                <CardTitle className="text-xl">{project.title}</CardTitle>
              </CardHeader>
              <CardContent className="flex-grow flex flex-col">
                <p className="text-muted-foreground mb-4 flex-grow text-sm leading-relaxed">
                  {project.description}
                </p>
                <div className="flex flex-wrap gap-2 mb-4">
                  {project.tags.map((tag) => (
                    <Badge key={tag} variant="secondary" className="text-xs">
                      {tag}
                    </Badge>
                  ))}
                </div>
                <div className="flex gap-2">
                  <Button
                    size="sm"
                    variant="outline"
                    asChild
                    className="flex-1 transition-smooth hover:bg-primary hover:text-primary-foreground"
                  >
                    <a
                      href={project.github}
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      <Github className="mr-2 h-4 w-4" />
                      Code
                    </a>
                  </Button>
                  <Button
                    size="sm"
                    asChild
                    className="flex-1 transition-smooth"
                  >
                    <a
                      href={project.demo}
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      <ExternalLink className="mr-2 h-4 w-4" />
                      Demo
                    </a>
                  </Button>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Projects;
