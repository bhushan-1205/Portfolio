import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Bus, Droplets, CloudRain } from "lucide-react";

const projects = [
  {
    title: "PMPML Online Ticket Application",
    description: "A project focused on developing an online ticket booking application for PMPML buses, streamlining the commuter experience with digital ticketing solutions.",
    icon: Bus,
    color: "from-blue-500/20 to-blue-600/20",
  },
  {
    title: "Automatic Rain Sensing Car Wiper Using IoT",
    description: "IoT-based project to automate car wipers based on rain detection, enhancing driver safety and convenience through smart sensor integration.",
    icon: CloudRain,
    color: "from-cyan-500/20 to-cyan-600/20",
  },
  {
    title: "Soil Monitoring System & Irrigation Using IoT",
    description: "A smart IoT system for monitoring soil health and automating irrigation, optimizing water usage and improving agricultural productivity.",
    icon: Droplets,
    color: "from-green-500/20 to-green-600/20",
  },
];

const Projects = () => {
  return (
    <section id="projects" className="py-20 bg-background">
      <div className="container mx-auto px-6">
        <h2 className="text-4xl md:text-5xl font-bold text-center mb-4 text-foreground">
          Featured Projects
        </h2>
        <p className="text-center text-muted-foreground mb-12 max-w-2xl mx-auto">
          Explore my recent work in Android development, IoT, and innovative solutions
        </p>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-7xl mx-auto">
          {projects.map((project, index) => {
            const Icon = project.icon;
            return (
              <Card 
                key={project.title}
                className="group hover:shadow-card-hover transition-smooth hover:-translate-y-2 cursor-pointer overflow-hidden border-2 hover:border-primary/30"
                style={{ animationDelay: `${index * 150}ms` }}
              >
                <div className={`h-2 bg-gradient-to-r ${project.color}`}></div>
                <CardHeader>
                  <div className="w-14 h-14 rounded-lg bg-gradient-to-br from-primary/10 to-primary/5 flex items-center justify-center mb-4 group-hover:scale-110 transition-smooth">
                    <Icon className="w-7 h-7 text-primary" />
                  </div>
                  <CardTitle className="text-xl font-bold group-hover:text-primary transition-smooth">
                    {project.title}
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <CardDescription className="text-base leading-relaxed">
                    {project.description}
                  </CardDescription>
                  <div className="mt-6 h-32 bg-gradient-to-br from-muted to-muted/50 rounded-lg flex items-center justify-center">
                    <span className="text-sm text-muted-foreground">Project Screenshot</span>
                  </div>
                </CardContent>
              </Card>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default Projects;
