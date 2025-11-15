import { Button } from "@/components/ui/button";
import { Github, Linkedin, Mail, Download } from "lucide-react";

const Hero = () => {
  return (
    <section className="min-h-screen flex items-center justify-center pt-20 px-4 bg-gradient-to-br from-background via-secondary/30 to-background">
      <div className="container mx-auto">
        <div className="max-w-4xl mx-auto text-center">
          <div className="mb-8 animate-fade-in">
            <h1 className="text-5xl md:text-7xl font-bold mb-4 bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">
              Ashish Singh Patel
            </h1>
            <p className="text-2xl md:text-3xl text-foreground/80 mb-6">
              Full Stack Software Developer
            </p>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto leading-relaxed">
              Building scalable, user-friendly applications with expertise in Java, React, 
              and modern web technologies. Passionate about creating efficient solutions 
              and delivering high-quality software.
            </p>
          </div>

          <div className="flex flex-wrap gap-4 justify-center mb-8">
            <Button size="lg" asChild className="shadow-lg hover:shadow-xl transition-smooth">
              <a href="#contact">
                <Mail className="mr-2 h-5 w-5" />
                Get In Touch
              </a>
            </Button>
            <Button size="lg" variant="outline" asChild className="shadow-lg hover:shadow-xl transition-smooth">
              <a href="/Ashish_Singh_Patel_Resume.pdf" download>
                <Download className="mr-2 h-5 w-5" />
                Download Resume
              </a>
            </Button>
          </div>

          <div className="flex gap-4 justify-center">
            <Button
              size="icon"
              variant="ghost"
              asChild
              className="hover:bg-primary/10 transition-smooth"
            >
              <a
                href="https://github.com/apsingh1923"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="GitHub Profile"
              >
                <Github className="h-6 w-6" />
              </a>
            </Button>
            <Button
              size="icon"
              variant="ghost"
              asChild
              className="hover:bg-primary/10 transition-smooth"
            >
              <a
                href="https://linkedin.com/in/ashish-singh-patel"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LinkedIn Profile"
              >
                <Linkedin className="h-6 w-6" />
              </a>
            </Button>
            <Button
              size="icon"
              variant="ghost"
              asChild
              className="hover:bg-primary/10 transition-smooth"
            >
              <a
                href="mailto:apsingh1923@gmail.com"
                aria-label="Email"
              >
                <Mail className="h-6 w-6" />
              </a>
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
