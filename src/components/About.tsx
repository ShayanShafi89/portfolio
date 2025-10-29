const About = () => {
  return (
    <section id="about" className="py-20 bg-secondary/30">
      <div className="container mx-auto px-4">
        <h2 className="text-4xl font-bold text-center mb-12 text-primary">
          About Me
        </h2>
        
        <div className="max-w-4xl mx-auto">
          <div className="gradient-card rounded-2xl p-8 shadow-lg border border-border animate-fade-in">
            <p className="text-lg text-foreground leading-relaxed mb-6">
              I'm a detail-oriented and passionate Web Developer with hands-on experience in designing, 
              developing, and maintaining responsive websites and web applications. My expertise spans 
              both front-end and back-end technologies, allowing me to create comprehensive solutions 
              that deliver exceptional user experiences.
            </p>
            
            <p className="text-lg text-foreground leading-relaxed mb-6">
              Proficient in HTML, CSS, JavaScript, React JS, and SQL Server, I bring strong problem-solving 
              skills and a commitment to writing clean, efficient code. As a quick learner, I continuously 
              stay updated with the latest technologies and best practices to improve user experience 
              and application performance.
            </p>
            
            <p className="text-lg text-foreground leading-relaxed">
              Beyond development, I have extensive experience in project coordination, ensuring timely 
              delivery, fostering team collaboration, and efficiently managing tasks. I thrive in 
              cross-functional environments where I can bridge the gap between technical execution and 
              strategic project management.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
