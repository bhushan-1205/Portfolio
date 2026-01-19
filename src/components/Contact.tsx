import { Mail, Github, Linkedin } from "lucide-react";
import { Button } from "@/components/ui/button";

const contacts = [
  {
    type: "Email",
    value: "bhushanpatil6578@gmail.com",
    link: "mailto:bhushanpatil6578@gmail.com",
    icon: Mail,
    color: "hover:bg-red-50 hover:border-red-300",
  },
  {
    type: "GitHub",
    value: "github.com/bhushan-1205",
    link: "https://github.com/bhushan-1205",
    icon: Github,
    color: "hover:bg-gray-50 hover:border-gray-300",
  },
  {
    type: "LinkedIn",
    value: "linkedin.com/in/bhushan-patil",
    link: "https://www.linkedin.com/in/bhushan-patil-1990b1296",
    icon: Linkedin,
    color: "hover:bg-blue-50 hover:border-blue-300",
  },
];

const Contact = () => {
  return (
    <section id="contact" className="py-20 bg-background">
      <div className="container mx-auto px-6">
        <h2 className="text-4xl md:text-5xl font-bold text-center mb-4 text-foreground">
          Let's Connect
        </h2>
        <p className="text-center text-muted-foreground mb-12 max-w-2xl mx-auto">
          I'm always open to discussing new projects, creative ideas, or opportunities to be part of your vision
        </p>
        <div className="max-w-4xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-6">
          {contacts.map((contact) => {
            const Icon = contact.icon;
            return (
              <a
                key={contact.type}
                href={contact.link}
                target="_blank"
                rel="noopener noreferrer"
                className="group"
              >
                <div className={`bg-card rounded-xl p-6 shadow-card hover:shadow-card-hover transition-smooth border-2 border-transparent ${contact.color} h-full flex flex-col items-center text-center space-y-4`}>
                  <div className="w-14 h-14 rounded-full bg-primary/10 flex items-center justify-center group-hover:bg-primary/20 transition-smooth">
                    <Icon className="w-7 h-7 text-primary" />
                  </div>
                  <div>
                    <h3 className="font-bold text-lg text-foreground mb-1">
                      {contact.type}
                    </h3>
                    <p className="text-sm text-muted-foreground break-all">
                      {contact.value}
                    </p>
                  </div>
                  <Button 
                    variant="outline" 
                    size="sm"
                    className="group-hover:bg-primary group-hover:text-primary-foreground group-hover:border-primary transition-smooth"
                  >
                    Connect
                  </Button>
                </div>
              </a>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default Contact;
