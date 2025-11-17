import { Button } from "@/components/ui/button";
import { Github, Linkedin, Mail, Phone } from "lucide-react";

const Hero = () => {
  return (
    <section className="min-h-screen flex items-center justify-center gradient-hero text-white relative overflow-hidden">
      <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iMjAwIiBoZWlnaHQ9IjIwMCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48ZGVmcz48cGF0dGVybiBpZD0iZ3JpZCIgd2lkdGg9IjQwIiBoZWlnaHQ9IjQwIiBwYXR0ZXJuVW5pdHM9InVzZXJTcGFjZU9uVXNlIj48cGF0aCBkPSJNIDQwIDAgTCAwIDAgMCA0MCIgZmlsbD0ibm9uZSIgc3Ryb2tlPSJ3aGl0ZSIgc3Ryb2tlLW9wYWNpdHk9IjAuMSIgc3Ryb2tlLXdpZHRoPSIxIi8+PC9wYXR0ZXJuPjwvZGVmcz48cmVjdCB3aWR0aD0iMTAwJSIgaGVpZ2h0PSIxMDAlIiBmaWxsPSJ1cmwoI2dyaWQpIi8+PC9zdmc+')] opacity-30"></div>
      
      <div className="container mx-auto px-4 text-center relative z-10">
        <div className="animate-fade-in">
          <h1 className="text-5xl md:text-7xl font-bold mb-4">
            Ashish Singh Patel
          </h1>
          <p className="text-xl md:text-2xl mb-8 text-white/90">
            Full Stack Software Developer
          </p>
          <p className="text-lg md:text-xl mb-12 text-white/80 max-w-2xl mx-auto">
            Building scalable, user-friendly applications with expertise in Java, React, and modern web technologies
          </p>
          
          <div className="flex flex-wrap justify-center gap-4 mb-12">
            <Button
              size="lg"
              variant="secondary"
              asChild
              className="transition-smooth hover:scale-105"
            >
              <a href="tel:+918305283185">
                <Phone className="mr-2 h-4 w-4" />
                +91-8305283185
              </a>
            </Button>
            <Button
              size="lg"
              variant="secondary"
              asChild
              className="transition-smooth hover:scale-105"
            >
              <a href="mailto:apsingh1923@gmail.com">
                <Mail className="mr-2 h-4 w-4" />
                Email Me
              </a>
            </Button>
          </div>

          <div className="flex justify-center gap-6">
            <a
              href="https://github.com/apsingh1923"
              target="_blank"
              rel="noopener noreferrer"
              className="text-white hover:text-accent transition-smooth hover:scale-110"
            >
              <Github size={32} />
            </a>
            <a
              href="https://www.linkedin.com/in/ashish-singh-patel-941702200/"
              target="_blank"
              rel="noopener noreferrer"
              className="text-white hover:text-accent transition-smooth hover:scale-110"
            >
              <Linkedin size={32} />
            </a>
          </div>
        </div>
      </div>

      <div className="absolute bottom-10 left-1/2 transform -translate-x-1/2 animate-bounce">
        <svg
          className="w-6 h-6 text-white"
          fill="none"
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth="2"
          viewBox="0 0 24 24"
          stroke="currentColor"
        >
          <path d="M19 14l-7 7m0 0l-7-7m7 7V3"></path>
        </svg>
      </div>
    </section>
  );
};

export default Hero;
