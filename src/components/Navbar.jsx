import React, { useState, useEffect } from 'react'
import { motion } from 'framer-motion'

const Navbar = () => {
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50)
    }
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  return (
    <motion.nav
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.6, ease: 'easeOut' }}
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled ? 'bg-black/80 backdrop-blur-md' : 'bg-transparent'
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 py-4 flex justify-between items-center">
        <motion.div
          className="text-2xl font-bold gradient-text tracking-wider"
          whileHover={{ scale: 1.05 }}
        >
          VIBE_LAB
        </motion.div>

        <div className="hidden md:flex gap-8 text-sm uppercase tracking-widest">
          <a href="#manifesto" className="hover:text-neon-cyan transition-colors">Manifesto</a>
          <a href="#glimpses" className="hover:text-neon-magenta transition-colors">Glimpses</a>
          <a href="#gate" className="hover:text-neon-violet transition-colors">Accedi</a>
        </div>
      </div>
    </motion.nav>
  )
}

export default Navbar
