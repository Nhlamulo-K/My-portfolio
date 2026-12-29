import { ArrowDown } from "lucide-react"
import { Github, Linkedin } from "lucide-brands"

function About() {
    return (
    <section
      id="home"
      className="min-h-[85vh] flex items-center justify-center px-6 py-20"
    >
      <div className="max-w-4xl mx-auto text-center">

        <h1 className="text-4xl sm:text-5xl md:text-7xl font-bold text-white tracking-tight">
          Nhlamulo Khoza
        </h1>

        <h2 className="text-xl sm:text-2xl md:text-3xl text-gray-400 mt-5">
          Software Developer
        </h2>

        <p className="text-gray-400 leading-relaxed max-w-2xl mx-auto mt-8">
          I'm a software developer passionate about building
          practical, user-friendly applications. I enjoy solving
          problems, learning new technologies and turning ideas
          into functional software.
        </p>

        <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mt-10">

          <a
            href="#projects"
            className="w-full sm:w-auto px-7 py-3 bg-purple-600 hover:bg-purple-700 text-white rounded-lg transition"
          >
            View My Projects
          </a>

          <a
            href="#contact"
            className="w-full sm:w-auto px-7 py-3 border border-white/20 hover:border-purple-500 text-white rounded-lg transition"
          >
            Contact Me
          </a>

        </div>

        <div className="flex items-center justify-center gap-6 mt-12">

          <a
            href="https://github.com/Nhlamulo-K"
            target="_blank"
            rel="noreferrer"
            className="text-gray-500 hover:text-purple-400 transition"
            aria-label="GitHub"
          >
            <Github size={24} />
          </a>

          <a
            href="#"
            className="text-gray-500 hover:text-purple-400 transition"
            aria-label="LinkedIn"
          >
            <Linkedin size={24} />
          </a>

        </div>

        <div className="mt-16 text-gray-500">
          <ArrowDown size={20} className="mx-auto animate-bounce" />
        </div>

      </div>
    </section>
  )
}

export default About