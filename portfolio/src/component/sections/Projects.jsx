import { ArrowRight, ArrowUpRight } from "lucide-react";
import { FaGithub } from "react-icons/fa";
import { Button2 } from "../components/Button";

const projects = [
  {
    title: "Real-Time Chat App",
    description:
      "A responsive messaging web app built with React, Node.js, Express, and MongoDB, featuring real-time bidirectional communication via Socket.io, JWT authentication, and instant online status indicators.",
    image: "/Projects/project_1.png",
    tags: ["Node.js", "Express", "MongoDB", "Tailwind"],
    link: "https://zippy-4d46.onrender.com",
    github: "https://github.com/ranajitbera2006/Zippy-ChatApp",
  },
  {
    title: "Music Streaming App",
    description:
      "Developed a responsive music player application with features such as play/pause controls, song navigation, shuffle and repeat modes, progress tracking, and dynamic playlist management. Focused on creating an intuitive user interface and smooth audio playback experience.",
    image: "/Projects/music.png",
    tags: ["html", "css", "javascript"],
    link: "https://ranajitbera2006.github.io/Project1/MusicApp",
    github: "https://github.com/ranajitbera2006/Project1",
  },
  {
    title: "AI Assistant",
    description:
      "Developed an AI application using Python that leverages machine learning and automation techniques to analyze data, generate intelligent responses, and improve decision-making. The project demonstrates skills in Python programming, AI model integration, and problem-solving.",
    image: "/Projects/ai.png",
    tags: ["Python"],
    link: "/",
    github: "https://github.com/ranajitbera2006/virtual-ai-desktop-assistant",
  },
  {
    title: "Portfolio Website",
    description:
      "Created a responsive portfolio website to showcase my projects, skills, and experience with a clean and user-friendly design. The website features smooth animations, interactive elements, and a contact form to engage visitors and provide an overview of my work.",
    image: "/Projects/portfolio.png",
    tags: ["React", "Tailwind"],
    link: "/",
    github: "https://github.com/ranajitbera/first-portfolio.git",
  },
];

export const Projects = () => {
  return (
    <section id="projects" className="py-32 relative overflow-hidden">
      {/* Bg glows */}
      <div className="absolute top-1/4 right-0 w-96 bg-primary/5 rounded-full blur-3xl" />
      <div className="absolute bottom-1/4 left-0 w-64 h-64 bg-highlight/5 rounded-full blur-3xl" />
      <div className="container mx-auto px-6 relative z-10">
        {/* Section Header */}
        <div className="text-center mx-auto max-w-3xl mb-16">
          <span className="text-secondary-foreground text-sm font-medium tracking-wider uppercase animate-fade-in">
            Featured Work
          </span>
          <h2 className="text-4xl md:text-5xl font-bold mt-4 mb-6 animate-fade-in animation-delay-100 text-secondary-foreground">
            Projects that{" "}
            <span className="font-serif italic font-normal text-white">
              make an impact.
            </span>
          </h2>
          <p className="text-muted-foreground animate-fade-in animation-delay-200">
            Explore my projects, where creativity, problem-solving, and
            technology come together to create meaningful user experiences.
          </p>
        </div>

        {/* Projects section */}
        <div className="grid md:grid-cols-2 gap-8">
          {projects.map((project, idx) => (
            <div
              key={idx}
              className="group glass rounded-2xl overflow-hidden animate-fade-in md:row-span-1"
              style={{ animationDelay: `${(idx + 1) * 1}ms` }}
            >
              {/* Project Image */}
              <div className="relative overflow-hidden aspect-video">
                <img
                  src={project.image}
                  alt={project.title}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-linear-to-t from-card via-car/50 to-transparent opacity-60" />
              </div>
              {/* Overlay links */}
              <div className="absolute inset-0 flex items-center justify-center gap-4 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                <a
                  href={project.link}
                  className="p-3 rounded-full glass hover:text-primary transition-all"
                >
                  <ArrowRight className="w-5 h-5" />
                </a>
                <a
                  href={project.github}
                  className="p-3 rounded-full glass  hover:text-primary transition-all"
                >
                  <FaGithub className="w-5 h-5" />
                </a>
              </div>
              {/*Content */}
              <div className="p-6 space-y-4">
                <div className="flex items-start justify-between">
                  <h3 className="text-xl font-semibold group-hover:text-primary transition-colors">
                    {project.title}
                  </h3>
                  <ArrowUpRight className="w-5 h-5 text-muted-foreground group-hover:text-primary group-hover:translate-x-1 group-hover:-translate-y-1 transition-all" />
                </div>
                <p className="text-muted-foreground text-sm">
                  {project.description}
                </p>
                <div className="flex flex-wrap gap-2">
                  {project.tags.map((tag, tagId) => (
                    <span
                      className="px-4 py-1.5 rounded-full bg-surface text-xs font-medium border border-border/50 text-muted-foreground hover:border-primary/50 hover:text-primary transition-all duration-300"
                      key={tagId}
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>
        {/* CTA link */}
        {/* <div className=" text-center flex justify-center mt-12 animate-fade-in animation-delay-500">
          <Button2>
            View All Projects <ArrowUpRight />{" "}
          </Button2>
        </div> */}
      </div>
    </section>
  );
};
