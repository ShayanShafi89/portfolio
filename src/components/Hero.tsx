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

    return () => {
      window.removeEventListener("mousemove", handleMouseMove);
    };
  }, []);

  const scrollToContact = () => {
    const contactSection = document.getElementById("contact");
    if (contactSection) {
      contactSection.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <section
      ref={heroRef}
      id="hero"
      className={`relative flex min-h-screen flex-col items-center justify-center overflow-hidden bg-background transition-opacity duration-1000 ${
        isVisible ? "opacity-100" : "opacity-0"
      }`}
      style={{
        perspective: "1000px",
      }}
    >
      <div
        className="absolute inset-0 transition-transform duration-300 ease-out"
        style={{
          transform: `translate(${mousePosition.x * 20}px, ${
            mousePosition.y * 20
          }px) scale(1.1)`,
          backgroundImage: `url(${profileImage})`,
          backgroundSize: "cover",
          backgroundPosition: "center",
          opacity: 0.1,
          filter: "blur(4px)",
        }}
      />
      <div className="container z-10 flex flex-col items-center gap-8 px-4 text-center md:px-6">
        <div
          className="animate-fade-in-down rounded-full border-4 border-primary/20 bg-card p-2 shadow-lg"
          style={{ animationDelay: "200ms" }}
        >
          <img
            src={profileImage}
            alt="M. Shayan Shafi"
            className="h-40 w-40 rounded-full object-cover"
          />
        </div>
        <div
          className="flex animate-fade-in-up flex-col items-center gap-4"
          style={{ animationDelay: "400ms" }}
        >
          <h1 className="text-4xl font-bold tracking-tight text-foreground sm:text-5xl md:text-6xl">
            M. Shayan Shafi
          </h1>
          <h2 className="text-xl text-muted-foreground sm:text-2xl md:text-3xl">
            Web Developer & Project Coordinator
          </h2>
          <p className="max-w-2xl text-center text-lg text-muted-foreground">
            I build modern, responsive, and performant web applications. Let's create something amazing together.
          </p>
        </div>
        <div
          className="flex animate-fade-in-up flex-col gap-4 sm:flex-row"
          style={{ animationDelay: "600ms" }}
        >
          <Button size="lg" onClick={scrollToContact}>
            <Mail className="mr-2 h-5 w-5" />
            Contact Me
          </Button>
          <Button size="lg" variant="outline">
            <Download className="mr-2 h-5 w-5" />
            Download CV
          </Button>
        </div>
        <div className="mt-8 flex animate-fade-in-up gap-6" style={{ animationDelay: "800ms" }}>
          <a
            href="https://github.com"
            target="_blank"
            rel="noopener noreferrer"
            className="text-muted-foreground hover:text-primary transition-colors"
          >
            <Github className="h-8 w-8" />
          </a>
          <a
            href="https://linkedin.com"
            target="_blank"
            rel="noopener noreferrer"
            className="text-muted-foreground hover:text-primary transition-colors"
          >
            <Linkedin className="h-8 w-8" />
          </a>
        </div>
      </div>
      <div
        className="absolute bottom-12 animate-bounce cursor-pointer"
        onClick={() => {
          const aboutSection = document.getElementById("about");
          if (aboutSection) {
            aboutSection.scrollIntoView({ behavior: "smooth" });
          }
        }}
      >
        <ChevronDown className="h-8 w-8 text-muted-foreground" />
      </div>
    </section>
  );
};

export default Hero;