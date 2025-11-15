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
              Results-driven Full Stack Software Developer with expertise in Java, JavaScript, React.js, 
              SQL, and modern web technologies. Proven track record in developing scalable web applications, 
              implementing responsive user interfaces, and optimizing database performance. Strong foundation 
              in both front-end and back-end development with hands-on experience in software development 
              lifecycle, version control (Git), and Agile methodologies. Committed to writing clean, 
              maintainable code and delivering high-quality software solutions.
            </p>
          </CardContent>
        </Card>
      </div>
    </section>
  );
};

export default About;
