import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { ExternalLink, Github } from "lucide-react";

const Projects = () => {
  return (
    <section id="projects" className="py-20 bg-secondary/30">
      <div className="container mx-auto px-4">
        <h2 className="text-4xl font-bold text-center mb-12 text-primary">
          Featured Projects
        </h2>
        
        <div className="max-w-4xl mx-auto">
          <Card className="gradient-card border-border shadow-lg hover:shadow-xl transition-smooth">
            <CardHeader>
              <CardTitle className="text-2xl text-primary">
                Automated NLP Summarizer using LLMs
              </CardTitle>
              <CardDescription className="text-base">
                A sophisticated web-based application that leverages Natural Language Processing 
                and Large Language Models to summarize content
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
                <Button variant="default" className="transition-smooth hover:scale-105">
                  <ExternalLink className="mr-2 h-4 w-4" />
                  Live Demo
                </Button>
                <Button variant="outline" className="transition-smooth hover:scale-105">
                  <Github className="mr-2 h-4 w-4" />
                  View Code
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
