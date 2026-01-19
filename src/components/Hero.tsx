import { Mail, Github, Linkedin } from "lucide-react";
import { Button } from "@/components/ui/button";

const Hero = () => {
  return (
    <section className="relative min-h-[90vh] flex items-center justify-center bg-gradient-to-br from-primary/5 to-primary/10 overflow-hidden">
      <div className="absolute inset-0 bg-grid-pattern opacity-[0.02]"></div>
      
      <div className="container mx-auto px-6 py-20 relative z-10">
        <div className="flex flex-col lg:flex-row items-center justify-between gap-12">
          <div className="flex-1 text-center lg:text-left space-y-6 animate-fade-in">
            <h1 className="text-5xl md:text-6xl lg:text-7xl font-bold text-foreground leading-tight">
              Bhushan Patil
            </h1>
            <p className="text-xl md:text-2xl text-muted-foreground font-light">
              Android Developer | AI Content Creator | Web Developer | Java Enthusiast
            </p>
            <div className="flex flex-wrap gap-4 justify-center lg:justify-start pt-4">
              <Button 
                variant="default" 
                size="lg"
                className="shadow-lg hover:shadow-xl transition-smooth"
                onClick={() => document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' })}
              >
                <Mail className="mr-2 h-5 w-5" />
                Get in Touch
              </Button>
              <Button 
                variant="outline" 
                size="lg"
                className="transition-smooth"
                onClick={() => document.getElementById('projects')?.scrollIntoView({ behavior: 'smooth' })}
              >
                View Projects
              </Button>
            </div>
          </div>
          
          <div className="flex-shrink-0 animate-scale-in">
            <div className="relative">
              <div className="absolute inset-0 bg-primary/20 rounded-full blur-3xl"></div>
              <div className="relative w-72 h-72 md:w-80 md:h-80 rounded-full overflow-hidden shadow-xl border-4 border-primary/20 bg-gradient-to-br from-primary/10 to-primary/20 flex items-center justify-center">

                {/* --- THIS IS THE CODE WE ADDED BACK IN --- */}
                <div className="text-center">
                  <div className="w-48 h-48 rounded-full overflow-hidden flex items-center justify-center mb-4 border-4 border-primary/30 shadow-lg bg-white">
                    <img
                      src="/myphoto.jpg"
                      alt="Bhushan Patil"
                      className="object-cover w-full h-full"
                    />
                  </div>
                  <p className="text-sm text-muted-foreground">Bhushan Patil</p>
                </div>
                {/* --- END OF ADDED CODE --- */}

              </div>
            </div>
          </div>
        </div>
      </div>
      
      <div className="absolute bottom-10 left-1/2 transform -translate-x-1/2 animate-bounce">
        <div className="w-6 h-10 border-2 border-primary rounded-full flex justify-center">
          <div className="w-1 h-3 bg-primary rounded-full mt-2"></div>
        </div>
      </div>
    </section>
  );
};

export default Hero;