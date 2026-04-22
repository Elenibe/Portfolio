'use client'
import { motion } from 'framer-motion'
import { FiArrowDown, FiGithub, FiLinkedin, FiMail } from 'react-icons/fi'

export default function Hero() {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden bg-gradient-to-br from-black via-purple-900/20 to-black">
      {/* Animated background elements */}
      <div className="absolute inset-0 w-full h-full">
        <div className="absolute top-20 left-10 w-72 h-72 bg-purple-600 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-pulse"></div>
        <div className="absolute bottom-20 right-10 w-72 h-72 bg-pink-600 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-pulse delay-1000"></div>
        <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-96 h-96 bg-blue-600 rounded-full mix-blend-multiply filter blur-3xl opacity-10 animate-pulse delay-700"></div>
      </div>

      <div className="container-custom relative z-10 text-center">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          <h1 className="text-6xl md:text-8xl font-bold mb-6">
            Hi, I'm{' '}
            <span className="text-gradient bg-gradient-to-r from-purple-400 via-pink-500 to-red-500 animate-gradient bg-300%">
              Eleni
            </span>
          </h1>
        </motion.div>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="text-xl md:text-2xl text-gray-300 mb-8 max-w-2xl mx-auto"
        >
          I create{' '}
          <span className="font-semibold text-purple-400">beautiful</span>,{' '}
          <span className="font-semibold text-pink-400">functional</span> digital experiences
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.4 }}
          className="flex flex-col sm:flex-row gap-4 justify-center items-center"
        >
          <a
            href="#work"
            className="group relative px-8 py-3 bg-gradient-to-r from-purple-600 to-pink-600 rounded-full text-white font-semibold hover:shadow-lg hover:shadow-purple-500/50 transition-all duration-300 transform hover:scale-105"
          >
            View My Work
            <FiArrowDown className="inline ml-2 group-hover:translate-y-1 transition-transform" />
          </a>
          
          <div className="flex gap-4">
            {/* GitHub - Active Link */}
            <a 
              href="https://github.com/Elenibe/" 
              target="_blank" 
              rel="noopener noreferrer"
              className="p-3 bg-white/10 backdrop-blur-sm rounded-full hover:bg-purple-600 transition-all duration-300 hover:scale-110"
            >
              <FiGithub size={20} />
            </a>
            {/* LinkedIn - Active Link */}
            <a 
              href="https://www.linkedin.com/in/eleni-bekele-aa7a8a33a" 
              target="_blank" 
              rel="noopener noreferrer"
              className="p-3 bg-white/10 backdrop-blur-sm rounded-full hover:bg-purple-600 transition-all duration-300 hover:scale-110"
            >
              <FiLinkedin size={20} />
            </a>
            {/* Email - Active Link */}
            <a 
              href="mailto:elenibekele0@gmail.com"
              className="p-3 bg-white/10 backdrop-blur-sm rounded-full hover:bg-purple-600 transition-all duration-300 hover:scale-110"
            >
              <FiMail size={20} />
            </a>
          </div>
        </motion.div>
      </div>

      {/* Scroll indicator */}
      <motion.div
        animate={{ y: [0, 10, 0] }}
        transition={{ repeat: Infinity, duration: 1.5 }}
        className="absolute bottom-8 left-1/2 transform -translate-x-1/2"
      >
        <FiArrowDown className="text-gray-400" />
      </motion.div>
    </section>
  )
}