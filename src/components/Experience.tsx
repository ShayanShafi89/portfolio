import { Briefcase } from "lucide-react";

const Experience = () => {
  const experiences = [
    {
      title: "WordPress Developer",
      company: "Go Technify",
      period: "Aug 2025 – Present",
      description: "Developed interactive, user-focused websites with high performance and mobile responsiveness.",
    },
    {
      title: "WordPress Developer Intern",
      company: "Q Information Hub",
      period: "Mar 2025 – Jun 2025",
      description: "Built dynamic, responsive websites aligned with client objectives.",
    },
    {
      title: "Project Manager",
      company: "The Digi World Tech",
      period: "Apr 2024 – Mar 2025",
      description: "Managed full web development cycles and led cross-functional teams for responsive web projects.",
    },
    {
      title: "Web Developer",
      company: "QW Hosting International",
      period: "Mar 2021 – Sep 2022",
      description: "Designed and maintained user-focused websites ensuring responsiveness and optimal UX.",
    },
  ];

  return (
    <section id="experience" className="py-20">
      <div className="container mx-auto px-4">
        <h2 className="text-4xl font-bold text-center mb-12 text-primary">
          Work Experience
        </h2>
        
        <div className="max-w-4xl mx-auto space-y-8">
          {experiences.map((exp, index) => (
            <div 
              key={index} 
              className="gradient-card rounded-xl p-6 shadow-lg border border-border hover:shadow-xl transition-smooth hover:-translate-y-1 animate-fade-in"
              style={{ animationDelay: `${index * 100}ms` }}
            >
              <div className="flex gap-4">
                <div className="flex-shrink-0">
                  <div className="p-3 rounded-lg bg-primary/10">
                    <Briefcase className="h-6 w-6 text-primary" />
                  </div>
                </div>
                
                <div className="flex-1">
                  <div className="flex flex-col md:flex-row md:items-center md:justify-between mb-2">
                    <h3 className="text-xl font-bold text-primary">{exp.title}</h3>
                    <span className="text-sm text-muted-foreground">{exp.period}</span>
                  </div>
                  <p className="text-accent font-semibold mb-3">{exp.company}</p>
                  <p className="text-foreground leading-relaxed">{exp.description}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Experience;
