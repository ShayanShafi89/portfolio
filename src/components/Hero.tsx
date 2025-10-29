import { Button } from "@/components/ui/button";
import { Mail, Github, Linkedin, Download } from "lucide-react";
import profileImage from "@/assets/profile.png";

const Hero = () => {
  return (
    <section id="home" className="min-h-screen flex items-center justify-center gradient-hero relative overflow-hidden">
      <div className="absolute inset-0 bg-grid-pattern opacity-10" />
      
      <div className="container mx-auto px-4 py-20 relative z-10">
        <div className="flex flex-col md:flex-row items-center justify-between gap-12">
          <div className="flex-1 text-white space-y-6 animate-slide-in-left">
            <h1 className="text-5xl md:text-6xl font-bold leading-tight">
              M. Shayan Shafi
            </h1>
            <p className="text-xl md:text-2xl text-primary-glow">
              Web Developer | Project Coordinator
            </p>
            <p className="text-lg text-gray-200 max-w-xl">
              Detail-oriented and passionate Web Developer with expertise in designing, 
              developing, and maintaining responsive websites and web applications.
            </p>
            
            <div className="flex flex-wrap gap-4 pt-4">
              <Button 
                variant="secondary" 
                size="lg"
                className="transition-smooth hover:scale-105"
                onClick={() => document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' })}
              >
                <Mail className="mr-2 h-5 w-5" />
                Get In Touch
              </Button>
              
              <Button 
                variant="outline" 
                size="lg"
                className="bg-white/10 text-white border-white/30 hover:bg-white/20 transition-smooth hover:scale-105"
                onClick={() => window.open('/Shayan_Resume.pdf', '_blank')}
              >
                <Download className="mr-2 h-5 w-5" />
                Download CV
              </Button>
            </div>
            
            <div className="flex gap-4 pt-2">
              <a 
                href="https://github.com" 
                target="_blank" 
                rel="noopener noreferrer"
                className="p-3 bg-white/10 rounded-full hover:bg-white/20 transition-smooth hover:scale-110"
              >
                <Github className="h-6 w-6 text-white" />
              </a>
              <a 
                href="https://linkedin.com" 
                target="_blank" 
                rel="noopener noreferrer"
                className="p-3 bg-white/10 rounded-full hover:bg-white/20 transition-smooth hover:scale-110"
              >
                <Linkedin className="h-6 w-6 text-white" />
              </a>
            </div>
          </div>
          
          <div className="flex-shrink-0 animate-scale-in">
            <div className="relative">
              <div className="absolute inset-0 bg-gradient-to-br from-primary-glow to-accent rounded-full blur-2xl opacity-30 animate-glow" />
              <img 
                src={profileImage} 
                alt="M. Shayan Shafi" 
                className="relative w-64 h-64 md:w-80 md:h-80 rounded-full object-cover border-4 border-white/20 shadow-2xl"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
