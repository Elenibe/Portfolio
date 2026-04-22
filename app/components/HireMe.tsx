'use client'
import { motion } from 'framer-motion'
import { FiMessageCircle } from 'react-icons/fi'

export default function HireMe() {
  return (
    <motion.a
      href="#contact"
      initial={{ scale: 0 }}
      animate={{ scale: 1 }}
      transition={{ delay: 1, type: "spring" }}
      whileHover={{ scale: 1.1 }}
      className="fixed bottom-6 right-6 z-50 bg-gradient-to-r from-purple-600 to-pink-600 text-white p-4 rounded-full shadow-lg hover:shadow-purple-500/50 transition-all duration-300 group"
    >
      <FiMessageCircle size={24} className="group-hover:rotate-12 transition-transform" />
      <span className="absolute right-full mr-3 top-1/2 -translate-y-1/2 bg-gray-900 text-white px-3 py-1 rounded-lg text-sm whitespace-nowrap opacity-0 group-hover:opacity-100 transition-opacity">
        Hire Me
      </span>
    </motion.a>
  )
}