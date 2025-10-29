import { useState, useEffect, useRef } from "react";
import { Button } from "@/components/ui/button";
import { Mail, Github, Linkedin, Download, ChevronDown } from "lucide-react";
import profileImage from "@/assets/profile.png";

const Hero = () => {
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });
  const heroRef = useRef<HTMLElement>(null);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    setIsVisible(true);
  }, []);

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      if (heroRef.current) {
        const rect = heroRef.current.getBoundingClientRect();
        const x = (e.clientX - rect.left - rect.width / 2) / rect.width;
        const y = (e.clientY - rect.top - rect.height / 2) / rect.height;
        setMousePosition({ x, y });
      }
    };

    window.addEventListener("mousemove", handleMouseMove);
    return () => window.removeEventListener("mousemove", handleMouseMove);
  }, []);

  return (
    <section 
      id="home" 
      ref={heroRef}
      className="relative min-h-screen flex items-center justify-center overflow-hidden bg-gradient-to-br from-background via-primary/5 to-accent/5"
    >
      {/* Animated background elements */}
      <div className="absolute inset-0 overflow-hidden">
        <div 
          className="absolute w-[500px] h-[500px] bg-primary/20 rounded-full blur-[120px] -top-48 -left-48 animate-pulse"
          style={{
            transform: `translate(${mousePosition.x * 30}px, ${mousePosition.y * 30}px)`,
            transition: "transform 0.3s ease-out"
          }}
        />
        <div 
          className="absolute w-[400px] h-[400px] bg-accent/20 rounded-full blur-[100px] top-1/2 -right-32 animate-pulse"
          style={{
            transform: `translate(${mousePosition.x * -40}px, ${mousePosition.y * -40}px)`,
            transition: "transform 0.3s ease-out"
          }}
        />
        <div 
          className="absolute w-[300px] h-[300px] bg-primary-glow/10 rounded-full blur-[80px] bottom-20 left-1/3"
          style={{
            transform: `translate(${mousePosition.x * 20}px, ${mousePosition.y * 20}px)`,
            transition: "transform 0.3s ease-out"
          }}
        />
      </div>

      {/* Floating particles */}
      <div className="absolute inset-0">
        {[...Array(20)].map((_, i) => (
          <div
            key={i}
            className="absolute w-1 h-1 bg-primary/30 rounded-full"
            style={{
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
              animation: `float ${5 + Math.random() * 10}s ease-in-out infinite`,
              animationDelay: `${Math.random() * 5}s`,
            }}
          />
        ))}
      </div>

      <div className="container mx-auto px-4 py-32 relative z-10">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Text Content */}
          <div 
            className={`space-y-8 transition-all duration-1000 ${
              isVisible ? "opacity-100 translate-x-0" : "opacity-0 -translate-x-10"
            }`}
          >
            <div className="space-y-4">
              <div className="inline-block">
                <span className="px-4 py-2 bg-primary/10 text-primary rounded-full text-sm font-medium border border-primary/20 backdrop-blur-sm">
                  👋 Welcome to my portfolio
                </span>
              </div>
              
              <h1 className="text-5xl lg:text-7xl font-bold leading-tight">
                <span className="bg-gradient-to-r from-primary via-primary-light to-accent bg-clip-text text-transparent">
                  M. Shayan Shafi
                </span>
              </h1>
              
              <div className="flex flex-wrap gap-3 text-xl lg:text-2xl text-muted-foreground">
                <span className="typing-animation">Web Developer</span>
                <span className="text-primary">•</span>
                <span className="typing-animation" style={{ animationDelay: "0.5s" }}>
                  Project Coordinator
                </span>
              </div>
            </div>

            <p className="text-lg text-foreground/80 max-w-xl leading-relaxed">
              Crafting exceptional digital experiences with modern web technologies. 
              Specialized in React, JavaScript, and full-stack development with a passion 
              for clean code and intuitive user interfaces.
            </p>

            {/* CTA Buttons */}
            <div className="flex flex-wrap gap-4">
              <Button 
                size="lg"
                className="group transition-all duration-300 hover:shadow-lg hover:shadow-primary/50 hover:scale-105"
                onClick={() => document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' })}
              >
                <Mail className="mr-2 h-5 w-5 group-hover:rotate-12 transition-transform" />
                Get In Touch
              </Button>
              
              <Button 
                variant="outline" 
                size="lg"
                className="group transition-all duration-300 hover:shadow-lg hover:scale-105 border-2"
                onClick={() => window.open('/Shayan_Resume.pdf', '_blank')}
              >
                <Download className="mr-2 h-5 w-5 group-hover:translate-y-1 transition-transform" />
                Download CV
              </Button>
            </div>

            {/* Social Links */}
            <div className="flex gap-4">
              <a 
                href="https://github.com" 
                target="_blank" 
                rel="noopener noreferrer"
                className="group p-4 bg-card/50 backdrop-blur-sm border border-border/50 rounded-xl hover:bg-primary hover:border-primary transition-all duration-300 hover:scale-110 hover:shadow-lg hover:shadow-primary/30"
              >
                <Github className="h-6 w-6 group-hover:text-white transition-colors" />
              </a>
              <a 
                href="https://linkedin.com" 
                target="_blank" 
                rel="noopener noreferrer"
                className="group p-4 bg-card/50 backdrop-blur-sm border border-border/50 rounded-xl hover:bg-accent hover:border-accent transition-all duration-300 hover:scale-110 hover:shadow-lg hover:shadow-accent/30"
              >
                <Linkedin className="h-6 w-6 group-hover:text-white transition-colors" />
              </a>
            </div>
          </div>

          {/* Profile Image with 3D effect */}
          <div 
            className={`relative transition-all duration-1000 delay-300 ${
              isVisible ? "opacity-100 translate-x-0" : "opacity-0 translate-x-10"
            }`}
          >
            <div 
              className="relative mx-auto w-full max-w-md"
              style={{
                transform: `perspective(1000px) rotateY(${mousePosition.x * 5}deg) rotateX(${mousePosition.y * -5}deg)`,
                transition: "transform 0.3s ease-out"
              }}
            >
              {/* Glowing background */}
              <div className="absolute inset-0 bg-gradient-to-br from-primary via-accent to-primary-glow rounded-[2rem] blur-3xl opacity-40 animate-glow" />
              
              {/* Image container */}
              <div className="relative rounded-[2rem] overflow-hidden border-4 border-white/10 shadow-2xl backdrop-blur-sm bg-gradient-to-br from-primary/10 to-accent/10">
                <img 
                  src={profileImage} 
                  alt="M. Shayan Shafi" 
                  className="w-full h-auto object-cover transition-transform duration-500 hover:scale-105"
                />
                
                {/* Overlay gradient */}
                <div className="absolute inset-0 bg-gradient-to-t from-background/80 via-transparent to-transparent" />
              </div>

              {/* Floating badges */}
              <div 
                className="absolute -right-4 top-20 bg-card/90 backdrop-blur-md px-4 py-3 rounded-xl shadow-xl border border-border/50"
                style={{
                  transform: `translate(${mousePosition.x * -10}px, ${mousePosition.y * -10}px)`,
                  transition: "transform 0.3s ease-out"
                }}
              >
                <div className="text-sm font-semibold text-primary">5+ Years</div>
                <div className="text-xs text-muted-foreground">Experience</div>
              </div>

              <div 
                className="absolute -left-4 bottom-20 bg-card/90 backdrop-blur-md px-4 py-3 rounded-xl shadow-xl border border-border/50"
                style={{
                  transform: `translate(${mousePosition.x * 10}px, ${mousePosition.y * 10}px)`,
                  transition: "transform 0.3s ease-out"
                }}
              >
                <div className="text-sm font-semibold text-accent">50+ Projects</div>
                <div className="text-xs text-muted-foreground">Completed</div>
              </div>
            </div>
          </div>
        </div>

        {/* Scroll indicator */}
        <div className="absolute bottom-8 left-1/2 -translate-x-1/2 animate-bounce">
          <ChevronDown className="h-8 w-8 text-muted-foreground" />
        </div>
      </div>

      <style>{`
        @keyframes float {
          0%, 100% {
            transform: translateY(0px);
          }
          50% {
            transform: translateY(-20px);
          }
        }

        .typing-animation {
          display: inline-block;
          animation: typing 2s steps(20) infinite;
        }

        @keyframes typing {
          0%, 100% {
            opacity: 1;
          }
          50% {
            opacity: 0.7;
          }
        }
      `}</style>
    </section>
  );
};

export default Hero;
