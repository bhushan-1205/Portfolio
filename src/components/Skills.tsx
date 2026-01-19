import { Smartphone, Brain, Globe, Cpu } from "lucide-react";
import { Badge } from "@/components/ui/badge";

const skills = [
  { 
    name: "Android Development", 
    icon: Smartphone, 
    description: "Building modern, user-friendly mobile applications for Android."
  },
  { 
    name: "AI Content Creation", 
    icon: Brain, 
    description: "Using AI to generate, optimize, and create high-quality digital content, including AI-powered videos."
  },
  { 
    name: "Website Building using AI", 
    icon: Globe, 
    description: "Leveraging AI tools to rapidly design, build, and deploy responsive websites."
  },
  { 
    name: "IoT Development", 
    icon: Cpu, 
    description: "Developing smart solutions that connect physical devices to the internet."
  },
];


const Skills = () => {
  return (
    <section id="skills" className="py-20 bg-gradient-to-br from-primary/5 to-background">
      <div className="container mx-auto px-6">
        <h2 className="text-4xl md:text-5xl font-bold text-center mb-12 text-foreground">
          Skills & Expertise
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-5xl mx-auto">
          {skills.map((skill, index) => {
            const Icon = skill.icon;
            return (
              <div
                key={skill.name}
                className="group bg-card rounded-xl p-6 shadow-card hover:shadow-card-hover transition-smooth hover:-translate-y-2"
                style={{ animationDelay: `${index * 100}ms` }}
              >
                <div className="flex items-start gap-4">
                  <div className="w-16 h-16 rounded-full bg-primary/10 flex items-center justify-center group-hover:bg-primary/20 transition-smooth flex-shrink-0">
                    <Icon className="w-8 h-8 text-primary" />
                  </div>
                  <div>
                    <h3 className="text-xl font-bold text-foreground mb-2">{skill.name}</h3>
                    <p className="text-muted-foreground text-sm">{skill.description}</p>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default Skills;