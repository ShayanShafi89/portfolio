import { motion } from "framer-motion";
import { useInView } from "react-intersection-observer";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import profileImage from "@/assets/profile.png";

const About = () => {
  const { ref, inView } = useInView({
    triggerOnce: true,
    threshold: 0.2,
  });

  const variants = {
    hidden: { opacity: 0, y: 50 },
    visible: { opacity: 1, y: 0 },
  };

  return (
    <section id="about" className="py-24 bg-secondary">
      <div className="container mx-auto px-4">
        <motion.div
          ref={ref}
          initial="hidden"
          animate={inView ? "visible" : "hidden"}
          variants={variants}
          transition={{ duration: 0.8 }}
        >
          <Card className="overflow-hidden shadow-lg">
            <div className="md:flex">
              <div className="md:w-1/3">
                <img
                  src={profileImage}
                  alt="shayan-126905"
                  className="h-full w-full object-cover"
                />
              </div>
              <div className="md:w-2/3">
                <CardHeader>
                  <CardTitle className="text-3xl font-bold">About Me</CardTitle>
                </CardHeader>
                <CardContent className="text-lg text-muted-foreground">
                  <p className="mb-4">
                    Hello! I'm shayan-126905, a passionate web developer with a knack for creating dynamic and user-friendly web applications. I have a strong foundation in front-end and back-end technologies, and I'm always eager to learn and adapt to new challenges.
                  </p>
                  <p className="mb-4">
                    My journey in web development started with a fascination for how things work on the internet. This curiosity has grown into a career where I can combine my technical skills with my creativity to build beautiful and functional websites.
                  </p>
                  <p>
                    When I'm not coding, I enjoy exploring new technologies, contributing to open-source projects, and collaborating with others to bring ideas to life.
                  </p>
                </CardContent>
              </div>
            </div>
          </Card>
        </motion.div>
      </div>
    </section>
  );
};

export default About;
