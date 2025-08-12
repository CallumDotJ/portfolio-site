export default function Portfolio() {
  const projects = [
    {
      title: "E-Commerce Website",
      description:
        "A modern e-commerce platform with secure checkout and product filtering.",
      image: "/projects/jjWeb.PNG", // store in public/projects
      tech: ["React", "Tailwind", "Node.js", "MongoDB"],
      liveLink: "https://www.jjacksondecor.com/",
      codeLink: "https://github.com/username/ecommerce",
    },
    {
      title: "Portfolio Website",
      description:
        "A sleek and minimal portfolio site to showcase my skills and projects.",
      image: "/projects/portfolio.png",
      tech: ["Next.js", "Tailwind", "Framer Motion"],
      liveLink: "https://example.com",
      codeLink: "https://github.com/username/portfolio",
    },
    {
      title: "Mobile Task Manager",
      description: "A cross-platform task management app with offline sync.",
      image: "/projects/taskmanager.png",
      tech: ["React Native", "Expo", "Firebase"],
      liveLink: "https://example.com",
      codeLink: "https://github.com/username/taskmanager",
    },
  ];

  return (
    <div className="bg-black text-white py-20 px-6 md:px-20">
      <h1 className="text-5xl font-extrabold text-center mb-16">My Projects</h1>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10 max-w-7xl mx-auto">
        {projects.map((project, index) => (
          <div
            key={index}
            className="bg-zinc-900 rounded-2xl overflow-hidden border border-zinc-800 hover:border-cyan-400 transition-all group"
          >
            <img
              src={project.image}
              alt={project.title}
              className="w-full h-48 object-cover group-hover:opacity-90 transition"
            />
            <div className="p-6">
              <h2 className="text-2xl font-bold mb-2 group-hover:text-cyan-400 transition">
                {project.title}
              </h2>
              <p className="text-gray-400 mb-4">{project.description}</p>
              <div className="flex flex-wrap gap-2 mb-4">
                {project.tech.map((tech, i) => (
                  <span
                    key={i}
                    className="text-xs px-3 py-1 bg-cyan-500/10 text-cyan-400 rounded-full"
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
                  className="bg-cyan-500 text-black px-4 py-2 rounded-lg font-semibold hover:bg-cyan-400 transition"
                >
                  View Live
                </a>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
