import {
  Globe,
  Code,
  Smartphone,
  Wrench,
  Layout,
  Search,
  Star,
} from "lucide-react";

export default function Portfolio() {
  const projects = [
    {
      title: "Auberge Brasserie",
      description:
        "A full redesign and rebuild for a busy restaurant — built to match the in-restaurant experience. Includes a dynamic mini-CMS for quick updates (menus + navigation), full migration from the old site, and hosting/maintenance handled end-to-end.",
      image: "/projects/auberge.png", // add your screenshot here
      tech: ["React", "Tailwind", "Firebase", "Mini CMS", "SEO", "Hosting"],
      liveLink: "https://www.aubergebrasserie.co.uk/",
      caseStudyLink: "", // optional (replace when you have a case study page)
      highlight: true,
      stats: [
        "Dynamic mini-CMS for fast updates",
        "Full content migration from old website",
        "Hosting + ongoing maintenance managed",
      ],
      tags: ["FLAGSHIP PROJECT", "DYNAMIC CMS", "FULL MIGRATION"],
    },
    {
      title: "J Jackson Decor and Joinery",
      description:
        "A clean, modern website for a local decor and joinery business. Highlights services, past projects, and contact details with a professional and easy-to-navigate design.",
      image: "/projects/jjWeb.PNG",
      tech: ["React", "Tailwind", "Framer Motion"],
      review: "",
      liveLink: "https://www.jjacksondecor.com/",
    },
    {
      title: "C.J. Development",
      description:
        "My personal portfolio website, designed to showcase my skills and projects in the best light. Features a clean, minimal layout, smooth animations, and a responsive design that adapts beautifully to all devices.",
      image: "/projects/cjWeb.PNG",
      tech: ["React", "Tailwind", "Framer Motion"],
      liveLink: "https://www.cjdevelopment.co.uk",
    },
    {
      title: "AI Coding Education Platform (UCLan Research Project)",
      description:
        "An ongoing research-driven project focused on Human-Computer Interaction. This platform helps children learn to code by understanding and decoding errors with AI support.",
      image: "/projects/ai.webp",
      tech: ["React", "Tailwind", "OpenAI API", "Framer Motion"],
      liveLink: "#",
    },
  ];

  const skills = [
    {
      name: "React",
      icon: <Code className="w-10 h-10 mx-auto mb-2 text-cyan-400" />,
    },
    {
      name: "Tailwind CSS",
      icon: <Layout className="w-10 h-10 mx-auto mb-2 text-cyan-400" />,
    },
    {
      name: "Framer Motion",
      icon: <Globe className="w-10 h-10 mx-auto mb-2 text-cyan-400" />,
    },
    {
      name: "JavaScript",
      icon: <Smartphone className="w-10 h-10 mx-auto mb-2 text-cyan-400" />,
    },
    {
      name: "Git / GitHub",
      icon: <Wrench className="w-10 h-10 mx-auto mb-2 text-cyan-400" />,
    },
    {
      name: "SEO",
      icon: <Search className="w-10 h-10 mx-auto mb-2 text-cyan-400" />,
    },
    {
      name: "Node.js",
      icon: <Code className="w-10 h-10 mx-auto mb-2 text-cyan-400" />,
    },
    {
      name: "REST APIs",
      icon: <Globe className="w-10 h-10 mx-auto mb-2 text-cyan-400" />,
    },
  ];

  return (
    <div className="bg-black text-white px-6 md:px-20 py-50">
      {/* Projects Section */}
      <h1 className="text-5xl font-extrabold text-center mb-16">My Projects</h1>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10 max-w-7xl mx-auto">
        {projects.map((project, index) => (
          <div
            key={index}
            className={`rounded-2xl overflow-hidden border transition-all group relative ${
              project.highlight
                ? "bg-gradient-to-r from-cyan-500 to-blue-600 border-cyan-300 shadow-2xl lg:col-span-2"
                : "bg-zinc-900 border-zinc-800 hover:border-cyan-400"
            }`}
          >
            {/* Featured badge */}
            {project.highlight && (
              <div className="absolute top-4 left-4 z-10">
                <span className="inline-flex items-center gap-2 text-xs font-bold tracking-wide px-3 py-1 rounded-full bg-black/50 border border-white/20">
                  ⭐ FLAGSHIP PROJECT
                </span>
              </div>
            )}

            <img
              src={project.image}
              alt={project.title}
              className={`w-full h-56 object-cover transition ${
                project.highlight ? "opacity-95" : "group-hover:opacity-90"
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
                className={`mb-4 leading-relaxed ${
                  project.highlight ? "text-gray-100" : "text-gray-400"
                }`}
              >
                {project.description}
              </p>

              {/* Extra “why this matters” bullets for featured project */}
              {project.highlight && project.stats?.length > 0 && (
                <ul className="mb-5 space-y-2 text-sm text-white/90">
                  {project.stats.map((s, i) => (
                    <li key={i} className="flex items-start gap-2">
                      <span className="mt-1.5 w-1.5 h-1.5 rounded-full bg-white/80" />
                      <span>{s}</span>
                    </li>
                  ))}
                </ul>
              )}

              <div className="flex flex-wrap gap-2 mb-5">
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

              <div className="flex flex-wrap gap-3">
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
                  View Live
                </a>

                {/* Optional second CTA for featured project */}
                {/* {project.highlight && (
                  <a
                    href={project.caseStudyLink}
                    className="px-4 py-2 rounded-lg font-semibold transition border border-white/30 hover:border-white/60 text-white"
                  >
                    View Case Study
                  </a>  
                )} */}
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Testimonials Section */}
      <section className="py-20 px-6 md:px-20 text-white max-w-6xl mx-auto rounded-2xl mt-12">
        <h2 className="text-4xl font-extrabold text-center mb-12">
          Testimonials
        </h2>
        <div className="bg-gray-800 border border-cyan-500/30 rounded-xl p-8 shadow-lg text-center">
          <div className="flex justify-center mb-4">
            {[...Array(5)].map((_, i) => (
              <Star
                key={i}
                className="text-yellow-400 fill-yellow-400 w-6 h-6"
              />
            ))}
          </div>

          <p className="text-lg italic text-gray-300 mb-6">
            "Callum was brilliant to work with. Communication was great, he
            explained everything clearly, and the site was up and running much
            quicker than I expected.
            <br />
            <br />
            The price was very affordable, and as soon as the website went live,
            customers were already mentioning it. I’d 100% recommend Callum to
            any small business owner looking for a reliable and friendly web
            developer."
          </p>

          <h4 className="font-bold text-cyan-400">
            — J Jackson Decor & Joinery
          </h4>
        </div>
      </section>

      {/* Skills & Tools Section */}
      <div className="mt-32">
        <h1 className="text-5xl font-extrabold text-center mb-16">
          Skills & Tools
        </h1>
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-10 max-w-5xl mx-auto">
          {skills.map((skill, index) => (
            <div
              key={index}
              className="bg-zinc-900 border border-zinc-800 rounded-2xl p-6 text-center hover:border-cyan-400 transition"
            >
              {skill.icon}
              <p className="mt-2 font-semibold">{skill.name}</p>
            </div>
          ))}
        </div>
      </div>

      <div className="mt-20 text-center max-w-3xl mx-auto">
        <h2 className="text-3xl md:text-4xl font-bold mb-4">
          Ready to Start Your Project?
        </h2>
        <p className="text-gray-400 mb-8">
          Whether you need a stunning website, a custom app, or ongoing support,
          I offer affordable packages to help your business grow.
        </p>
        <a
          href="/contact"
          className="inline-block bg-cyan-400 text-black font-semibold px-8 py-4 rounded-full hover:bg-cyan-300 transition"
        >
          Get Your Free Quote
        </a>
      </div>
    </div>
  );
}
