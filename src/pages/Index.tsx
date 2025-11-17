import { Mail, Phone, MapPin, Linkedin, Github, Globe, Award, Briefcase, GraduationCap, Code2, Star } from "lucide-react";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { cvData } from "@/data/cv";

const Index = () => {
  const { profile, summary, contact, socials, skills, experiences, projects, education } = cvData;

  return (
    <div className="min-h-screen bg-background">
      <div className="flex flex-col lg:flex-row min-h-screen">
        {/* Sidebar - Profile Section */}
        <aside className="lg:w-1/3 bg-gradient-sidebar text-sidebar-foreground p-8 lg:sticky lg:top-0 lg:h-screen overflow-y-auto">
          <div className="space-y-8 animate-fade-in">
            {/* Profile Photo */}
            <div className="text-center">
              <div className="inline-block relative">
                <img
                  src={profile.photo}
                  alt="Profile"
                  className="w-40 h-40 rounded-full border-4 border-primary shadow-large object-cover mx-auto"
                />
                <div className="absolute -bottom-2 -right-2 bg-primary text-white rounded-full p-3 shadow-medium">
                  <Code2 className="w-6 h-6" />
                </div>
              </div>
              <h1 className="text-3xl font-bold mt-6 mb-2">{profile.name}</h1>
              <p className="text-lg text-sidebar-foreground/80 mb-6">{profile.tagline}</p>
            </div>

            {/* Contact Info */}
            <div className="space-y-4">
              <h2 className="text-xl font-semibold mb-4 flex items-center gap-2">
                <Mail className="w-5 h-5 text-primary" />
                Contact
              </h2>
              <a href={`mailto:${contact.email}`} className="flex items-center gap-3 text-sm hover:text-primary transition-colors group">
                <div className="bg-sidebar-accent p-2 rounded-lg group-hover:bg-primary/20 transition-colors">
                  <Mail className="w-4 h-4" />
                </div>
                <span>{contact.email}</span>
              </a>
              <a href={`tel:${contact.phone}`} className="flex items-center gap-3 text-sm hover:text-primary transition-colors group">
                <div className="bg-sidebar-accent p-2 rounded-lg group-hover:bg-primary/20 transition-colors">
                  <Phone className="w-4 h-4" />
                </div>
                <span>{contact.phone}</span>
              </a>
              <div className="flex items-center gap-3 text-sm">
                <div className="bg-sidebar-accent p-2 rounded-lg">
                  <MapPin className="w-4 h-4" />
                </div>
                <span>{contact.location}</span>
              </div>
            </div>

            {/* Social Links */}
            <div className="space-y-4">
              <h2 className="text-xl font-semibold mb-4">Social</h2>
              <div className="flex gap-3">
                <a href={socials.linkedin} className="bg-sidebar-accent hover:bg-primary transition-colors p-3 rounded-lg">
                  <Linkedin className="w-5 h-5" />
                </a>
                <a href={socials.github} className="bg-sidebar-accent hover:bg-primary transition-colors p-3 rounded-lg">
                  <Github className="w-5 h-5" />
                </a>
                <a href={socials.website} className="bg-sidebar-accent hover:bg-primary transition-colors p-3 rounded-lg">
                  <Globe className="w-5 h-5" />
                </a>
              </div>
            </div>

            {/* Skills */}
            <div className="space-y-4">
              <h2 className="text-xl font-semibold mb-4 flex items-center gap-2">
                <Star className="w-5 h-5 text-secondary" />
                Skills
              </h2>
              {skills.map((skill, index) => (
                <div key={skill.name} className="animate-slide-in" style={{ animationDelay: `${index * 0.1}s` }}>
                  <div className="flex justify-between mb-2 text-sm">
                    <span className="font-medium">{skill.name}</span>
                    <span className="text-sidebar-foreground/70">{skill.level}%</span>
                  </div>
                  <Progress value={skill.level} className="h-2 bg-sidebar-accent" />
                </div>
              ))}
            </div>
          </div>
        </aside>

        {/* Main Content */}
        <main className="flex-1 p-8 lg:p-12 space-y-8">
          {/* Professional Summary */}
          <section className="animate-fade-in">
            <h2 className="text-3xl font-bold mb-4 flex items-center gap-3">
              <div className="bg-gradient-primary p-2 rounded-lg">
                <Award className="w-6 h-6 text-white" />
              </div>
              Professional Summary
            </h2>
            <p className="text-muted-foreground leading-relaxed text-lg">
              {summary}
            </p>
          </section>

          {/* Work Experience */}
          <section className="animate-fade-in" style={{ animationDelay: "0.1s" }}>
            <h2 className="text-3xl font-bold mb-6 flex items-center gap-3">
              <div className="bg-gradient-secondary p-2 rounded-lg">
                <Briefcase className="w-6 h-6 text-white" />
              </div>
              Work Experience
            </h2>
            <div className="space-y-6">
              {experiences.map((exp, index) => (
                <Card key={index} className="p-6 shadow-medium hover:shadow-large transition-shadow border-l-4 border-primary">
                  <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-2 mb-3">
                    <div>
                      <h3 className="text-xl font-semibold text-foreground">{exp.title}</h3>
                      <p className="text-primary font-medium">{exp.company}</p>
                    </div>
                    <Badge variant="secondary" className="w-fit">{exp.period}</Badge>
                  </div>
                  <p className="text-muted-foreground">{exp.description}</p>
                </Card>
              ))}
            </div>
          </section>

          {/* Projects */}
          <section className="animate-fade-in" style={{ animationDelay: "0.2s" }}>
            <h2 className="text-3xl font-bold mb-6 flex items-center gap-3">
              <div className="bg-gradient-primary p-2 rounded-lg">
                <Code2 className="w-6 h-6 text-white" />
              </div>
              Featured Projects
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {projects.map((project, index) => (
                <Card key={index} className="p-6 shadow-soft hover:shadow-large transition-all hover:-translate-y-1 border-t-4 border-accent">
                  <h3 className="font-semibold text-lg mb-3 text-foreground">{project.name}</h3>
                  <div className="flex flex-wrap gap-2">
                    {project.tech.map((tech) => (
                      <Badge key={tech} variant="outline" className="text-xs border-primary/30">
                        {tech}
                      </Badge>
                    ))}
                  </div>
                </Card>
              ))}
            </div>
          </section>

          {/* Education */}
          <section className="animate-fade-in" style={{ animationDelay: "0.3s" }}>
            <h2 className="text-3xl font-bold mb-6 flex items-center gap-3">
              <div className="bg-gradient-secondary p-2 rounded-lg">
                <GraduationCap className="w-6 h-6 text-white" />
              </div>
              Education
            </h2>
            <Card className="p-6 shadow-medium border-l-4 border-secondary">
              <h3 className="text-xl font-semibold mb-2">{education.degree}</h3>
              <p className="text-primary font-medium mb-1">{education.university}</p>
              <p className="text-sm text-muted-foreground mb-4">{education.period} | GPA: {education.gpa}</p>
              
              <div className="mt-6">
                <h4 className="font-semibold mb-3 flex items-center gap-2">
                  <Award className="w-5 h-5 text-accent" />
                  Certifications
                </h4>
                <ul className="space-y-2 text-muted-foreground">
                  {education.certifications.map((cert, index) => (
                    <li key={index} className="flex items-start gap-2">
                      <span className="text-primary mt-1">•</span>
                      <span>{cert}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </Card>
          </section>
        </main>
      </div>
    </div>
  );
};

export default Index;
