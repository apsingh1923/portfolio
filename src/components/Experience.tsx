import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Briefcase } from "lucide-react";

const Experience = () => {
  return (
    <section id="experience" className="py-20 container mx-auto px-4">
      <h2 className="text-4xl font-bold text-center mb-12 text-foreground">
        Experience
      </h2>
      <div className="max-w-4xl mx-auto">
        <Card className="shadow-card hover:shadow-hover transition-smooth">
          <CardHeader>
            <div className="flex items-start justify-between flex-wrap gap-4">
              <div className="flex items-start gap-4">
                <div className="p-3 bg-primary/10 rounded-lg">
                  <Briefcase className="h-6 w-6 text-primary" />
                </div>
                <div>
                  <CardTitle className="text-xl mb-1">
                    Software Development Intern
                  </CardTitle>
                  <p className="text-muted-foreground">
                    Kodnest Technologies
                  </p>
                  <p className="text-sm text-muted-foreground">
                    Bengaluru, Karnataka, India
                  </p>
                </div>
              </div>
              <Badge variant="secondary" className="text-sm">
                01 SEP 2024 - 01 OCT 2025
              </Badge>
            </div>
          </CardHeader>
          <CardContent>
            <ul className="space-y-3 text-muted-foreground">
              <li className="flex items-start gap-2">
                <span className="w-2 h-2 bg-accent rounded-full mt-2"></span>
                <span>
                  Completed comprehensive training in Java programming, MySQL database 
                  management, Frontend Technology, and Manual Testing
                </span>
              </li>
              <li className="flex items-start gap-2">
                <span className="w-2 h-2 bg-accent rounded-full mt-2"></span>
                <span>
                  Collaborated with industry professionals to participate in real-time 
                  projects, demonstrating strong problem-solving skills
                </span>
              </li>
              <li className="flex items-start gap-2">
                <span className="w-2 h-2 bg-accent rounded-full mt-2"></span>
                <span>
                  Gained hands-on exposure to practical software development workflows 
                  and best practices
                </span>
              </li>
            </ul>
          </CardContent>
        </Card>
      </div>
    </section>
  );
};

export default Experience;
