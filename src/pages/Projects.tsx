import React from "react";
import { Globe, Code, Smartphone, Wrench, Layout, Search } from "lucide-react";

export default function Portfolio() {
  const projects = [
    {
      title: "J Jackson Decor and Joinery",
      description:
        "A clean, modern website for a local decor and joinery business. Highlights services, past projects, and contact details with a professional and easy-to-navigate design.",
      image: "/projects/jjWeb.PNG",
      tech: ["React", "Tailwind", "Framer Motion"],
      liveLink: "https://www.jjacksondecor.com/",
    },

    {
      title: "C.J. Development",
      description:
        "My personal portfolio website, designed to showcase my skills and projects in the best light. Features a clean, minimal layout, smooth animations, and a responsive design that adapts beautifully to all devices.",
      image: "/projects/cjWeb.PNG",
      tech: ["React", "Tailwind", "Framer Motion"],
      liveLink: "https://example.com",
    },
    {
      title: "AI Coding Education Platform (UCLan Research Project)",
      description:
        "An ongoing research-driven project focused on Human-Computer Interaction. This platform helps children learn to code by understanding and decoding errors with AI support.",
      image: "/projects/ai.webp",
      tech: ["React", "Tailwind", "OpenAI API", "Framer Motion"],
      liveLink: "#",
      highlight: true,
    },
  ];

  return (
    <div className="bg-black text-white  px-6 md:px-20 py-55">
      <h1 className="text-5xl font-extrabold text-center mb-16">My Projects</h1>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10 max-w-7xl mx-auto">
        {projects.map((project, index) => (
          <div
            key={index}
            className={`rounded-2xl overflow-hidden border transition-all group ${
              project.highlight
                ? "bg-gradient-to-r from-cyan-500 to-blue-600 border-cyan-400 shadow-lg"
                : "bg-zinc-900 border-zinc-800 hover:border-cyan-400"
            }`}
          >
            <img
              src={project.image}
              alt={project.title}
              className={`w-full h-48 object-cover transition ${
                project.highlight ? "opacity-90" : "group-hover:opacity-90"
              }`}
            />
            <div className="p-6">
              <h2
                className={`text-2xl font-bold mb-2 transition ${
                  project.highlight ? "text-white" : "group-hover:text-cyan-400"
                }`}
              >
                {project.title}
              </h2>
              <p
                className={`mb-4 ${
                  project.highlight ? "text-gray-100" : "text-gray-400"
                }`}
              >
                {project.description}
              </p>
              <div className="flex flex-wrap gap-2 mb-4">
                {project.tech.map((tech, i) => (
                  <span
                    key={i}
                    className={`text-xs px-3 py-1 rounded-full ${
                      project.highlight
                        ? "bg-white/20 text-white"
                        : "bg-cyan-500/10 text-cyan-400"
                    }`}
                  >
                    {tech}
                  </span>
                ))}
              </div>
              <div className="flex gap-4">
                <a
                  href={project.liveLink}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`px-4 py-2 rounded-lg font-semibold transition ${
                    project.highlight
                      ? "bg-white text-black hover:bg-gray-200"
                      : "bg-cyan-500 text-black hover:bg-cyan-400"
                  }`}
                >
                  {project.highlight ? "Learn More" : "View Live"}
                </a>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
