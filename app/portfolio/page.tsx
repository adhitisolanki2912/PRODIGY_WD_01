export default function Portfolio() {
  const projects = [
    {
      id: 1,
      name: 'Interactive Navigation System',
      description: 'A sophisticated navigation menu with scroll and hover effects',
      technologies: ['React', 'CSS3', 'JavaScript'],
    },
    {
      id: 2,
      name: 'E-Commerce Platform',
      description: 'Full-featured online store with product catalog and checkout',
      technologies: ['Next.js', 'TypeScript', 'Tailwind CSS'],
    },
    {
      id: 3,
      name: 'Analytics Dashboard',
      description: 'Real-time data visualization and analytics interface',
      technologies: ['React', 'Charts.js', 'Node.js'],
    },
    {
      id: 4,
      name: 'Social Media App',
      description: 'Social networking platform with user profiles and messaging',
      technologies: ['Next.js', 'PostgreSQL', 'WebSockets'],
    },
  ]

  return (
    <main className="min-h-screen bg-gradient-to-b from-gray-50 to-gray-100">
      <div className="pt-20">
        <section className="px-4 py-20">
          <div className="max-w-4xl mx-auto">
            <h1 className="text-4xl font-bold text-gray-900 mb-4 text-center">Portfolio</h1>
            <p className="text-xl text-gray-700 text-center mb-12">
              Showcasing our latest projects and technical expertise
            </p>

            <div className="grid md:grid-cols-2 gap-8">
              {projects.map((project) => (
                <div
                  key={project.id}
                  className="bg-white rounded-lg shadow-lg overflow-hidden hover:shadow-2xl transition-shadow duration-300"
                >
                  <div className="h-48 bg-gradient-to-br from-blue-500 to-purple-600 flex items-center justify-center">
                    <div className="text-white text-center">
                      <h3 className="text-2xl font-bold">{project.name}</h3>
                    </div>
                  </div>
                  <div className="p-6">
                    <p className="text-gray-700 mb-4">{project.description}</p>
                    <div className="flex flex-wrap gap-2">
                      {project.technologies.map((tech, index) => (
                        <span
                          key={index}
                          className="bg-blue-100 text-blue-800 text-xs px-3 py-1 rounded-full"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>
      </div>
    </main>
  )
}
