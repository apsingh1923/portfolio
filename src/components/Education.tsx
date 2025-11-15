import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { GraduationCap, Award } from "lucide-react";

const Education = () => {
  const education = [
    {
      degree: "Master of Computer Application (MCA)",
      institution: "Bansal Institute of Science and Technology",
      period: "May 2023 - May 2025",
    },
    {
      degree: "Bachelor of Technology (B.Tech - ME)",
      institution: "Lakshmi Narain College of Technology",
      period: "Aug 2019 - May 2023",
    },
    {
      degree: "Higher Secondary",
      institution: "Umadutta Smriti H S School",
      period: "Jun 2019",
    },
    {
      degree: "High School",
      institution: "Umadutta Smriti H S School",
      period: "Jun 2017",
    },
  ];

  const certificates = [
    {
      title: "Cisco AICTE Virtual Internship Program",
      issuer: "Cisco & AICTE",
    },
    {
      title: "Core Java",
      issuer: "Coursera",
    },
  ];

  return (
    <section id="education" className="py-20 container mx-auto px-4">
      <h2 className="text-4xl font-bold text-center mb-12 text-foreground">
        Education & Certificates
      </h2>
      <div className="max-w-5xl mx-auto grid md:grid-cols-2 gap-8">
        <div>
          <h3 className="text-2xl font-semibold mb-6 text-foreground flex items-center gap-2">
            <GraduationCap className="h-6 w-6 text-primary" />
            Education
          </h3>
          <div className="space-y-4">
            {education.map((edu, index) => (
              <Card
                key={index}
                className="shadow-card hover:shadow-hover transition-smooth"
              >
                <CardHeader>
                  <CardTitle className="text-lg">{edu.degree}</CardTitle>
                  <p className="text-muted-foreground text-sm">
                    {edu.institution}
                  </p>
                </CardHeader>
                <CardContent>
                  <Badge variant="secondary">{edu.period}</Badge>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>

        <div>
          <h3 className="text-2xl font-semibold mb-6 text-foreground flex items-center gap-2">
            <Award className="h-6 w-6 text-primary" />
            Certificates
          </h3>
          <div className="space-y-4">
            {certificates.map((cert, index) => (
              <Card
                key={index}
                className="shadow-card hover:shadow-hover transition-smooth"
              >
                <CardHeader>
                  <CardTitle className="text-lg">{cert.title}</CardTitle>
                  <p className="text-muted-foreground text-sm">
                    {cert.issuer}
                  </p>
                </CardHeader>
              </Card>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Education;
