import { Card, CardContent } from "@/components/ui/card";

const About = () => {
  return (
    <section id="about" className="py-20 container mx-auto px-4">
      <div className="max-w-4xl mx-auto">
        <h2 className="text-4xl font-bold text-center mb-12 text-foreground">
          About Me
        </h2>
        <Card className="shadow-card hover:shadow-hover transition-smooth">
          <CardContent className="p-8">
            <p className="text-lg text-muted-foreground leading-relaxed">
              Full stack software developer with strong skills in front-end and back-end development. 
              Experienced in building scalable, user-friendly applications using Java, SQL, HTML, CSS, 
              and JavaScript. Passionate about creating efficient solutions and continuously learning 
              new technologies to deliver high-quality software.
            </p>
          </CardContent>
        </Card>
      </div>
    </section>
  );
};

export default About;
