import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Code, Database, Server, GitBranch } from "lucide-react";

const Skills = () => {
  const skillCategories = [
    {
      title: "Frontend",
      icon: Code,
      skills: ["HTML", "CSS", "JavaScript", "React.js"],
    },
    {
      title: "Backend",
      icon: Server,
      skills: ["Java", "Spring Boot"],
    },
    {
      title: "Database",
      icon: Database,
      skills: ["SQL", "MySQL", "Oracle"],
    },
    {
      title: "Miscellaneous",
      icon: GitBranch,
      skills: ["Data Structures", "OOPs", "Git", "GitHub"],
    },
  ];

  return (
    <section id="skills" className="py-20 bg-secondary/30">
      <div className="container mx-auto px-4">
        <h2 className="text-4xl font-bold text-center mb-12 text-foreground">
          Technical Skills
        </h2>
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 max-w-6xl mx-auto">
          {skillCategories.map((category, index) => (
            <Card
              key={index}
              className="shadow-card hover:shadow-hover transition-smooth hover:-translate-y-2"
            >
              <CardHeader>
                <CardTitle className="flex items-center gap-2 text-primary">
                  <category.icon className="h-6 w-6" />
                  {category.title}
                </CardTitle>
              </CardHeader>
              <CardContent>
                <ul className="space-y-2">
                  {category.skills.map((skill, skillIndex) => (
                    <li
                      key={skillIndex}
                      className="text-muted-foreground flex items-center gap-2"
                    >
                      <span className="w-2 h-2 bg-accent rounded-full"></span>
                      {skill}
                    </li>
                  ))}
                </ul>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Skills;