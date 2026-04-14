'use client'
import { motion } from 'framer-motion'
import { projects } from '@/data/projects'
import Link from 'next/link'
import { FiExternalLink, FiGithub, FiArrowRight } from 'react-icons/fi'

export default function Projects() {
  // Handle external link clicks without triggering the parent Link
  const handleExternalLinkClick = (e: React.MouseEvent, url: string) => {
    e.preventDefault()
    e.stopPropagation()
    window.open(url, '_blank')
  }

  return (
    <section id="work" className="py-24 bg-black">
      <div className="container-custom">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold mb-4">
            Featured <span className="text-gradient">Projects</span>
          </h2>
          <p className="text-gray-400 max-w-2xl mx-auto">
            Here are some of my best works that showcase my skills and creativity
          </p>
        </motion.div>
        
        <div className="grid md:grid-cols-2 gap-8">
          {projects.map((project, index) => (
            <motion.div
              key={project.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              viewport={{ once: true }}
              whileHover={{ y: -10 }}
              className="group relative bg-gradient-to-br from-gray-900 to-gray-800 rounded-2xl overflow-hidden shadow-xl"
            >
              {/* Main card - not a link anymore, just a div */}
              <div>
                <Link href={`/project/${project.id}`}>
                  <div className="relative h-64 overflow-hidden cursor-pointer">
                    <div className="absolute inset-0 bg-gradient-to-br from-purple-600/20 to-pink-600/20 group-hover:scale-110 transition-transform duration-500" />
                    <div className="absolute inset-0 bg-black/50 group-hover:bg-black/30 transition-all" />
                    <div className="absolute top-4 right-4">
                      <span className="px-3 py-1 bg-gradient-to-r from-purple-600 to-pink-600 rounded-full text-xs font-semibold">
                        {project.category}
                      </span>
                    </div>
                    <div className="absolute inset-0 flex items-center justify-center">
                      <p className="text-gray-400 text-sm">Click for details</p>
                    </div>
                  </div>
                </Link>
                
                <div className="p-6">
                  <Link href={`/project/${project.id}`}>
                    <h3 className="text-xl font-bold mb-2 group-hover:text-purple-400 transition-colors cursor-pointer">
                      {project.title}
                    </h3>
                  </Link>
                  <p className="text-gray-400 mb-4 line-clamp-2">{project.description}</p>
                  
                  <div className="flex flex-wrap gap-2 mb-4">
                    {project.technologies.slice(0, 3).map((tech) => (
                      <span key={tech} className="text-xs px-2 py-1 bg-gray-800 rounded-full text-gray-300">
                        {tech}
                      </span>
                    ))}
                    {project.technologies.length > 3 && (
                      <span className="text-xs px-2 py-1 bg-gray-800 rounded-full text-gray-300">
                        +{project.technologies.length - 3}
                      </span>
                    )}
                  </div>
                  
                  <div className="flex items-center justify-between pt-2 border-t border-gray-700">
                    <div className="flex gap-3">
                      {project.liveUrl && project.liveUrl !== '#' && (
                        <button
                          onClick={(e) => handleExternalLinkClick(e, project.liveUrl!)}
                          className="text-gray-400 hover:text-purple-400 transition-colors cursor-pointer"
                          aria-label="Live Demo"
                        >
                          <FiExternalLink size={18} />
                        </button>
                      )}
                      {project.githubUrl && project.githubUrl !== '#' && (
                        <button
                          onClick={(e) => handleExternalLinkClick(e, project.githubUrl!)}
                          className="text-gray-400 hover:text-purple-400 transition-colors cursor-pointer"
                          aria-label="GitHub Repository"
                        >
                          <FiGithub size={18} />
                        </button>
                      )}
                    </div>
                    <Link href={`/project/${project.id}`}>
                      <span className="text-purple-400 group-hover:translate-x-1 transition-transform inline-flex items-center gap-1 text-sm cursor-pointer">
                        Details <FiArrowRight size={14} />
                      </span>
                    </Link>
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}