import { Mail, X, Menu } from "lucide-react"
import { Github } from "lucide-brands"
import { useState } from "react"

function Navbar() {
    const [menuOpen, setMenuOpen] = useState(false)

    const navLinks = [
        {name: "Home", href: "#home"},
        { name: "About", href: "#about" },
        { name: "Skills", href: "#skills" },
        { name: "Projects", href: "#projects" },
        { name: "Contact", href: "#contact" },
    ]

  return (
    <nav className="w-full border-b border-white/10 bg-gray-950">
      <div className="max-w-6xl mx-auto px-6 py-5 flex items-center justify-between">

        <a href="#home" className="text-xl font-bold text-white">
          N<span className="text-purple-500">.</span>
        </a>

        <div className="hidden md:flex items-center gap-8 text-sm text-gray-400">
          {navLinks.map((link) => (
            <a
              key={link.name}
              href={link.href}
              className="hover:text-purple-400 transition"
            >
              {link.name}
            </a>
          ))}
        </div>

        <div className="hidden md:flex items-center gap-4">
          <a
            href="https://github.com/Nhlamulo-K"
            target="_blank"
            rel="noreferrer"
            className="text-gray-400 hover:text-purple-400"
          >
            <Github size={20} />
          </a>

          <a
            href="mailto:nhlamokhoza57@gmail.com"
            className="text-gray-400 hover:text-purple-400"
          >
            <Mail size={20} />
          </a>
        </div>

        <button
          onClick={() => setMenuOpen(!menuOpen)}
          className="md:hidden text-white"
          aria-label={menuOpen ? "Close menu" : "Open menu"}
          aria-expanded={menuOpen}
        >
          {menuOpen ? <X size={26} /> : <Menu size={26} />}
        </button>
      </div>

      {/* Mobile Navigation */}
      {menuOpen && (
        <div className="md:hidden border-t border-white/10 px-6 py-5 space-y-5">
          {navLinks.map((link) => (
            <a
              key={link.name}
              href={link.href}
              onClick={() => setMenuOpen(false)}
              className="block text-gray-400 hover:text-purple-400 transition"
            >
              {link.name}
            </a>
          ))}

          <div className="flex items-center gap-5 pt-3">
            <a
              href="https://github.com/Nhlamulo-K"
              target="_blank"
              rel="noreferrer"
              className="text-gray-400 hover:text-purple-400"
            >
              <Github size={20} />
            </a>

            <a
              href="mailto:nhlamokhoza57@gmail.com"
              className="text-gray-400 hover:text-purple-400"
            >
              <Mail size={20} />
            </a>
          </div>
        </div>
      )}
    </nav>
  )
}

export default Navbar