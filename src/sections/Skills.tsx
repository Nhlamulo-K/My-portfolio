const skillCategories = [
    {
        title: "Programming Languages",
        skills: ["Python", "Java", "JavaScript", "TypeScript"]
    },
    {
        title: "Frontend Languages",
        skills: ["HTML", "CSS", "React", "Tailwind CSS"]
    },
    {
        title: "Backend Development",
        skills: ["Node.js", "NestJS"]
    },
    {
        title: "Databases",
        skills: ["PostgreSQL", "SQLite", "SQL", "Prisma"]
    },
    {
        title: "Tools & Technologies",
        skills: ["Git", "GitHub", "VS Code", "Postman", "Docker", "AWS"]
    }
]

function Skills() {
  return (
    <section id="skills" className="px-6 py-24">
      <div className="max-w-6xl mx-auto">

        <div className="mb-12">
          <p className="text-purple-400 text-sm font-medium mb-3">
            WHAT I WORK WITH
          </p>

          <h2 className="text-3xl md:text-4xl font-bold text-white">
            Technical Skills
          </h2>

          <p className="text-gray-400 mt-4 max-w-2xl">
            Technologies and tools I've worked with throughout
            my software development journey.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">

          {skillCategories.map((category) => (
            <div
              key={category.title}
              className="bg-gray-900 border border-white/10 rounded-xl p-6 hover:border-purple-500/50 transition"
            >
              <h3 className="text-white text-lg font-semibold mb-5">
                {category.title}
              </h3>

              <div className="flex flex-wrap gap-2">
                {category.skills.map((skill) => (
                  <span
                    key={skill}
                    className="px-3 py-2 text-sm text-purple-300 bg-purple-500/10 border border-purple-500/20 rounded-lg"
                  >
                    {skill}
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

export default Skills