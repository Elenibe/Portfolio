'use client'
import { motion } from 'framer-motion'
import { FiCode, FiGlobe, FiHeart } from 'react-icons/fi'

export default function About() {
  const skills = ['React', 'Next.js', 'TypeScript', 'Node.js', 'Tailwind CSS', 'Python']
  
  return (
    <section id="about" className="py-24 bg-gradient-to-b from-black to-gray-900">
      <div className="container-custom">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold mb-4">
            About <span className="text-gradient">Me</span>
          </h2>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-12 items-center">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
          >
            <div className="relative">
              <div className="absolute -inset-1 bg-gradient-to-r from-purple-600 to-pink-600 rounded-2xl blur opacity-30"></div>
              <div className="relative bg-gray-900 rounded-2xl p-8">
                <p className="text-gray-300 leading-relaxed mb-6">
                  I'm a passionate developer with a keen eye for design and a love for creating 
                  seamless digital experiences. My journey in web development started 5 years ago, 
                  and I've since had the privilege of working with amazing clients worldwide.
                </p>
                <p className="text-gray-300 leading-relaxed">
                  I believe in writing clean, maintainable code and building applications that 
                  not only work beautifully but also provide exceptional user experiences.
                </p>
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
          >
            <div className="grid grid-cols-2 gap-4 mb-8">
              <div className="text-center p-4 bg-gray-800/50 rounded-xl backdrop-blur-sm">
                <FiCode className="text-3xl text-purple-400 mx-auto mb-2" />
                <div className="text-2xl font-bold">10+</div>
                <div className="text-sm text-gray-400">Projects Completed</div>
              </div>
              <div className="text-center p-4 bg-gray-800/50 rounded-xl backdrop-blur-sm">
                <FiGlobe className="text-3xl text-pink-400 mx-auto mb-2" />
                <div className="text-2xl font-bold">5+</div>
                <div className="text-sm text-gray-400">Happy Clients</div>
              </div>
            </div>

            <div>
              <h3 className="text-xl font-semibold mb-4">Tech Stack</h3>
              <div className="flex flex-wrap gap-2">
                {skills.map((skill) => (
                  <span key={skill} className="px-3 py-1 bg-gradient-to-r from-purple-600/20 to-pink-600/20 rounded-full text-sm">
                    {skill}
                  </span>
                ))}
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}