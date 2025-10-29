import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { ExternalLink, Github } from "lucide-react";
import nlpImage from "@/assets/project-nlp.jpg";
import webDevImage from "@/assets/web-dev.jpg";

const Projects = () => {
  return (
    <section id="projects" className="py-20 bg-secondary/30">
      <div className="container mx-auto px-4">
        <h2 className="text-4xl font-bold text-center mb-12 text-primary">
          Featured Projects
        </h2>
        
        <div className="max-w-6xl mx-auto grid md:grid-cols-2 gap-8">
          <Card className="group gradient-card border-border shadow-lg hover:shadow-2xl transition-all duration-500 hover:-translate-y-2 overflow-hidden">
            <div className="relative h-48 overflow-hidden">
              <img 
                src={nlpImage} 
                alt="NLP Summarizer Project" 
                className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-card to-transparent opacity-60" />
            </div>
            <CardHeader>
              <CardTitle className="text-2xl text-primary group-hover:text-primary-light transition-colors">
                Automated NLP Summarizer
              </CardTitle>
              <CardDescription className="text-base">
                AI-powered content summarization using Large Language Models
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="space-y-4">
                <h4 className="font-semibold text-lg">Key Features:</h4>
                <ul className="space-y-2 text-muted-foreground">
                  <li className="flex items-start gap-2">
                    <span className="text-primary font-bold">•</span>
                    <span>Transcript extraction and intelligent summarization in both English and Urdu languages</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-primary font-bold">•</span>
                    <span>Support for YouTube links with automatic content processing</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-primary font-bold">•</span>
                    <span>File upload functionality for various media formats</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-primary font-bold">•</span>
                    <span>Advanced NLP algorithms powered by state-of-the-art Large Language Models</span>
                  </li>
                </ul>
              </div>

              <div className="space-y-2">
                <h4 className="font-semibold text-lg">Tech Stack:</h4>
                <div className="flex flex-wrap gap-2">
                  <span className="px-3 py-1 bg-primary/10 text-primary rounded-md text-sm">React JS</span>
                  <span className="px-3 py-1 bg-primary/10 text-primary rounded-md text-sm">Flask</span>
                  <span className="px-3 py-1 bg-primary/10 text-primary rounded-md text-sm">SQL Server</span>
                  <span className="px-3 py-1 bg-primary/10 text-primary rounded-md text-sm">NLP</span>
                  <span className="px-3 py-1 bg-primary/10 text-primary rounded-md text-sm">LLMs</span>
                </div>
              </div>

              <div className="flex gap-4 pt-4">
                <Button className="group/btn transition-smooth hover:scale-105 hover:shadow-lg hover:shadow-primary/50">
                  <ExternalLink className="mr-2 h-4 w-4 group-hover/btn:rotate-45 transition-transform" />
                  Live Demo
                </Button>
                <Button variant="outline" className="group/btn transition-smooth hover:scale-105">
                  <Github className="mr-2 h-4 w-4 group-hover/btn:scale-110 transition-transform" />
                  View Code
                </Button>
              </div>
            </CardContent>
          </Card>

          {/* Second Project Card */}
          <Card className="group gradient-card border-border shadow-lg hover:shadow-2xl transition-all duration-500 hover:-translate-y-2 overflow-hidden">
            <div className="relative h-48 overflow-hidden">
              <img 
                src={webDevImage} 
                alt="Web Development Projects" 
                className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-card to-transparent opacity-60" />
            </div>
            <CardHeader>
              <CardTitle className="text-2xl text-primary group-hover:text-primary-light transition-colors">
                Portfolio Web Applications
              </CardTitle>
              <CardDescription className="text-base">
                Collection of responsive and interactive web applications
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="space-y-4">
                <h4 className="font-semibold text-lg">Key Highlights:</h4>
                <ul className="space-y-2 text-muted-foreground">
                  <li className="flex items-start gap-2">
                    <span className="text-primary font-bold">•</span>
                    <span>Responsive design with mobile-first approach</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-primary font-bold">•</span>
                    <span>Modern UI/UX with smooth animations and transitions</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-primary font-bold">•</span>
                    <span>Performance optimized with code splitting and lazy loading</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-primary font-bold">•</span>
                    <span>Cross-browser compatibility and SEO optimization</span>
                  </li>
                </ul>
              </div>

              <div className="space-y-2">
                <h4 className="font-semibold text-lg">Tech Stack:</h4>
                <div className="flex flex-wrap gap-2">
                  <span className="px-3 py-1 bg-primary/10 text-primary rounded-md text-sm">React JS</span>
                  <span className="px-3 py-1 bg-primary/10 text-primary rounded-md text-sm">TypeScript</span>
                  <span className="px-3 py-1 bg-primary/10 text-primary rounded-md text-sm">Tailwind CSS</span>
                  <span className="px-3 py-1 bg-primary/10 text-primary rounded-md text-sm">WordPress</span>
                </div>
              </div>

              <div className="flex gap-4 pt-4">
                <Button className="group/btn transition-smooth hover:scale-105 hover:shadow-lg hover:shadow-primary/50">
                  <ExternalLink className="mr-2 h-4 w-4 group-hover/btn:rotate-45 transition-transform" />
                  View Work
                </Button>
                <Button variant="outline" className="group/btn transition-smooth hover:scale-105">
                  <Github className="mr-2 h-4 w-4 group-hover/btn:scale-110 transition-transform" />
                  GitHub
                </Button>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </section>
  );
};

export default Projects;
