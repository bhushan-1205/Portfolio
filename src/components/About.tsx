const About = () => {
  return (
    <section id="about" className="py-20 bg-background">
      <div className="container mx-auto px-6">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-4xl md:text-5xl font-bold text-center mb-12 text-foreground">
            About Me
          </h2>
          <div className="bg-card rounded-2xl p-8 md:p-12 shadow-card hover:shadow-card-hover transition-smooth">
            
            {/* --- UPDATED TEXT BELOW --- */}
            <div className="text-lg md:text-xl text-muted-foreground leading-relaxed space-y-6 text-center">
              <p>
                I build intuitive Android applications and leverage Artificial Intelligence to create dynamic digital experiences.
              </p>
              <p>
                With a strong foundation in Java, I transform complex problems into clean, user-friendly mobile solutions. I'm driven by the entire development lifecycle—from concept to deployment—ensuring every app delivers tangible value.
              </p>
              <p>
                Beyond mobile, my expertise extends to creating sophisticated AI-generated content and building intelligent websites. My goal is to integrate these cutting-edge techniques to build smarter, more adaptive technology.
              </p>
              <p>
                I am a lifelong learner committed to solving real-world challenges. I am always seeking opportunities to collaborate on projects that push technological boundaries and make a genuine difference.
              </p>
            </div>
            {/* --- END OF UPDATED TEXT --- */}

          </div>
        </div>
      </div>
    </section>
  );
};

export default About;