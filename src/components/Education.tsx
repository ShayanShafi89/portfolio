import { GraduationCap } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";

const Education = () => {
  const education = [
    {
      degree: "Bachelor of Computer Science",
      institution: "Karachi Institute of Economics & Technology",
      period: "2022 – Current",
    },
    {
      degree: "Intermediate in Computer Science",
      institution: "Pakistan Shipowner's Government College",
      period: "2019 – 2021",
    },
    {
      degree: "Secondary Education",
      institution: "Brilliant Career Grammar School",
      period: "2019",
    },
  ];

  return (
    <section id="education" className="py-20 bg-secondary/30">
      <div className="container mx-auto px-4">
        <h2 className="text-4xl font-bold text-center mb-12 text-primary">
          Education
        </h2>
        
        <div className="max-w-4xl mx-auto grid md:grid-cols-1 gap-6">
          {education.map((edu, index) => (
            <Card 
              key={index} 
              className="gradient-card border-border shadow-lg hover:shadow-xl transition-smooth hover:-translate-y-1"
            >
              <CardContent className="p-6">
                <div className="flex gap-4">
                  <div className="flex-shrink-0">
                    <div className="p-3 rounded-lg bg-accent/10">
                      <GraduationCap className="h-6 w-6 text-accent" />
                    </div>
                  </div>
                  
                  <div className="flex-1">
                    <div className="flex flex-col md:flex-row md:items-center md:justify-between mb-2">
                      <h3 className="text-xl font-bold text-primary">{edu.degree}</h3>
                      <span className="text-sm text-muted-foreground">{edu.period}</span>
                    </div>
                    <p className="text-foreground font-medium">{edu.institution}</p>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Education;
