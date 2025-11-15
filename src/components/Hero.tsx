import { Button } from "@/components/ui/button";
import { Github, Linkedin, Mail, Download, ChevronDown } from "lucide-react";

const Hero = () => {
  return (
    <section className="min-h-screen flex items-center justify-center pt-20 px-4 bg-hero-bg relative">
      <div className="container mx-auto">
        <div className="max-w-4xl mx-auto text-center">
          <div className="mb-8 animate-fade-in">
            <h1 className="text-5xl md:text-7xl font-bold mb-4 text-white">
              Ashish Singh Patel
            </h1>
            <p className="text-2xl md:text-3xl text-white mb-6">
              Full Stack Software Developer
            </p>
            <p className="text-lg text-white/90 max-w-2xl mx-auto leading-relaxed">
              Building scalable, user-friendly applications with expertise in Java, React, 
              and modern web technologies
            </p>
          </div>

          <div className="flex flex-wrap gap-4 justify-center mb-8">
            <Button size="lg" asChild className="bg-white text-hero-bg hover:bg-white/90 shadow-lg hover:shadow-xl transition-smooth">
              <a href="tel:+918305283185">
                <Mail className="mr-2 h-5 w-5" />
                +91-8305283185
              </a>
            </Button>
            <Button size="lg" asChild className="bg-white text-hero-bg hover:bg-white/90 shadow-lg hover:shadow-xl transition-smooth">
              <a href="mailto:apsingh1923@gmail.com">
                <Mail className="mr-2 h-5 w-5" />
                Email Me
              </a>
            </Button>
          </div>

          <div className="flex gap-4 justify-center">
            <Button
              size="icon"
              variant="ghost"
              asChild
              className="text-white hover:bg-white/20 transition-smooth"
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
              className="text-white hover:bg-white/20 transition-smooth"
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
          </div>
        </div>

        {/* Animated Down Arrow */}
        <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2">
          <a href="#about" aria-label="Scroll to About section">
            <ChevronDown className="h-8 w-8 text-white animate-bounce-slow cursor-pointer" />
          </a>
        </div>
      </div>
    </section>
  );
};

export default Hero;
