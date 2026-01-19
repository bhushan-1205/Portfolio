import { GraduationCap, BookOpen } from "lucide-react";

const education = [
  {
    degree: "Diploma in Computer Science",
    institution: "Marathwada Mitra Mandal Polytechnic, Thergoan, Pune",
    status: "Completed",
    icon: GraduationCap,
  },
  {
    degree: "Currently pursuing Degree in Information Technology",
    institution: "Dr. D. Y. Patil Technical Campus, Varale-Talegoan, Pune",
    status: "In Progress",
    icon: BookOpen,
  },
];

const Education = () => {
  return (
    <section id="education" className="py-20 bg-gradient-to-br from-primary/5 to-background">
      <div className="container mx-auto px-6">
        <h2 className="text-4xl md:text-5xl font-bold text-center mb-12 text-foreground">
          Education
        </h2>
        <div className="max-w-4xl mx-auto space-y-6">
          {education.map((edu, index) => {
            const Icon = edu.icon;
            return (
              <div
                key={edu.degree}
                className="bg-card rounded-xl p-6 md:p-8 shadow-card hover:shadow-card-hover transition-smooth hover:-translate-y-1"
                style={{ animationDelay: `${index * 100}ms` }}
              >
                <div className="flex items-start gap-4">
                  <div className="flex-shrink-0 w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center">
                    <Icon className="w-6 h-6 text-primary" />
                  </div>
                  <div className="flex-1">
                    <div className="flex items-start justify-between mb-2">
                      <h3 className="text-xl font-bold text-foreground">
                        {edu.degree}
                      </h3>
                      <span className={`px-3 py-1 rounded-full text-xs font-medium ${
                        edu.status === "Completed" 
                          ? "bg-green-100 text-green-800" 
                          : "bg-blue-100 text-blue-800"
                      }`}>
                        {edu.status}
                      </span>
                    </div>
                    <p className="text-muted-foreground">
                      {edu.institution}
                    </p>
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

export default Education;
