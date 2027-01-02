import { ExternalLink, ArrowUpRight } from "lucide-react";
import { Github } from "lucide-brands";

const projects = [
    {
        title: "Library Management Sstem",
        description: 
            "A fullstack library managemnet application that allows users to browse books, manage borrowing requests and book study spaces. Includes authentication and role-based access for patrons and librarians.",
        technologies: [
            "React",
            "TypeScript",
            "NestJs",
            "Prisma",
            "PostgrSQL",
            "Tailwind CSS"
        ],
        github: "https://github.com/Nhlamulo-K/library-management-system",
        live: "https://library-management-client-seven-delta.vercel.app/",
    }
]

function Projects() {
    return (
    <section id="projects" className="px-6 py-24 bg-gray-900/40">
      <div className="max-w-6xl mx-auto">

        <div className="mb-12">
          <p className="text-purple-400 text-sm font-medium mb-3">
            MY WORK
          </p>

          <h2 className="text-3xl md:text-4xl font-bold text-white">
            Featured Projects
          </h2>

          <p className="text-gray-400 mt-4 max-w-2xl">
            A selection of projects I've worked on, showcasing
            my development skills and problem-solving abilities.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">

          {projects.map((project) => (
            <div
              key={project.title}
              className="bg-gray-950 border border-white/10 rounded-xl p-7 hover:border-purple-500/50 transition"
            >
              <div className="flex items-center justify-between mb-6">
                <div className="w-12 h-12 rounded-lg bg-purple-500/10 flex items-center justify-center">
                  <ArrowUpRight className="text-purple-400" size={24} />
                </div>

                <div className="flex gap-4">
                  <a
                    href={project.github}
                    target="_blank"
                    rel="noreferrer"
                    className="text-gray-400 hover:text-purple-400 transition"
                    aria-label={`GitHub repository for ${project.title}`}
                  >
                    <Github size={20} />
                  </a>

                  <a
                    href={project.live}
                    target="_blank"
                    rel="noreferrer"
                    className="text-gray-400 hover:text-purple-400 transition"
                    aria-label={`Live demo of ${project.title}`}
                  >
                    <ExternalLink size={20} />
                  </a>
                </div>
              </div>

              <h3 className="text-xl font-semibold text-white mb-4">
                {project.title}
              </h3>

              <p className="text-gray-400 leading-7 mb-6">
                {project.description}
              </p>

              <div className="flex flex-wrap gap-2">
                {project.technologies.map((technology) => (
                  <span
                    key={technology}
                    className="text-xs text-purple-300 bg-purple-500/10 px-3 py-2 rounded-md"
                  >
                    {technology}
                  </span>
                ))}
              </div>

            </div>
          ))}

        </div>
      </div>
    </section>
  )
}

export default Projects