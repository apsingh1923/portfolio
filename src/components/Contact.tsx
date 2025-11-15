import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Mail, Phone, Github, Linkedin } from "lucide-react";

const Contact = () => {
  return (
    <section id="contact" className="py-20 bg-secondary/30">
      <div className="container mx-auto px-4">
        <h2 className="text-4xl font-bold text-center mb-12 text-foreground">
          Get In Touch
        </h2>
        <div className="max-w-3xl mx-auto">
          <Card className="shadow-card">
            <CardContent className="p-8">
              <p className="text-center text-muted-foreground mb-8 text-lg">
                I'm currently looking for new opportunities and would love to hear from you. 
                Whether you have a question or just want to say hi, feel free to reach out!
              </p>
              <div className="grid md:grid-cols-2 gap-4">
                <Button
                  size="lg"
                  variant="outline"
                  asChild
                  className="transition-smooth hover:scale-105"
                >
                  <a href="tel:+918305283185">
                    <Phone className="mr-2 h-5 w-5" />
                    +91-8305283185
                  </a>
                </Button>
                <Button
                  size="lg"
                  variant="outline"
                  asChild
                  className="transition-smooth hover:scale-105"
                >
                  <a href="mailto:apsingh1923@gmail.com">
                    <Mail className="mr-2 h-5 w-5" />
                    apsingh1923@gmail.com
                  </a>
                </Button>
                <Button
                  size="lg"
                  variant="outline"
                  asChild
                  className="transition-smooth hover:scale-105"
                >
                  <a
                    href="https://github.com/apsingh1923"
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    <Github className="mr-2 h-5 w-5" />
                    GitHub
                  </a>
                </Button>
                <Button
                  size="lg"
                  variant="outline"
                  asChild
                  className="transition-smooth hover:scale-105"
                >
                  <a
                    href="https://linkedin.com/in/ashish-singh-patel"
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    <Linkedin className="mr-2 h-5 w-5" />
                    LinkedIn
                  </a>
                </Button>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </section>
  );
};

export default Contact;
