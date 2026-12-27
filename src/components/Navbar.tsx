import { Mail } from "lucide-react"
import { Github } from "lucide-brands"

function Navbar() {
  return (
    <nav className="w-full border-b border-white/10 bg-gray-950">
      <div className="max-w-6xl mx-auto px-6 py-5 flex items-center justify-between">

        <a href="#" className="text-xl font-bold text-white">
          N<span className="text-purple-500">.</span>
        </a>

        <div className="hidden md:flex items-center gap-8 text-sm text-gray-400">
          <a href="#home" className="hover:text-purple-400 transition">Home</a>
          <a href="#about" className="hover:text-purple-400 transition">About</a>
          <a href="#skills" className="hover:text-purple-400 transition">Skills</a>
          <a href="#projects" className="hover:text-purple-400 transition">Projects</a>
          <a href="#contact" className="hover:text-purple-400 transition">Contact</a>
        </div>

        <div className="flex items-center gap-4">
          <a href="https://github.com/" target="_blank" rel="noreferrer" className="text-gray-400 hover:text-purple-400">
            <Github size={20} />
          </a>
          <a href="mailto:your-email@example.com" className="text-gray-400 hover:text-purple-400">
            <Mail size={20} />
          </a>
        </div>

      </div>
    </nav>
  )
}

export default Navbar