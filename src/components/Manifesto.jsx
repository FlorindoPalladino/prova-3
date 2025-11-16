import React from 'react'
import { motion } from 'framer-motion'

const Manifesto = () => {
  const mantras = [
    'Il codice non è solo logica, è ritmo.',
    'L\'IA non sostituisce: amplifica.',
    'Animazioni come linguaggio, non decorazione.',
    'Il bug è una feature non ancora compresa.',
    'La creatività inizia dove finisce il tutorial.',
    'Vibra con il codice, non contro di esso.',
  ]

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.15,
      },
    },
  }

  const itemVariants = {
    hidden: { opacity: 0, x: -30 },
    visible: {
      opacity: 1,
      x: 0,
      transition: {
        duration: 0.6,
        ease: 'easeOut',
      },
    },
  }

  return (
    <section id="manifesto" className="relative py-32 px-6">
      <div className="max-w-5xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-100px' }}
          transition={{ duration: 0.8 }}
          className="text-center mb-20"
        >
          <h2 className="text-5xl md:text-6xl font-black mb-4 gradient-text">
            MANIFESTO
          </h2>
          <div className="w-24 h-1 bg-gradient-to-r from-neon-cyan to-neon-magenta mx-auto" />
        </motion.div>

        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-100px' }}
          className="grid grid-cols-1 md:grid-cols-2 gap-8"
        >
          {mantras.map((mantra, index) => (
            <motion.div
              key={index}
              variants={itemVariants}
              className="relative group"
              whileHover={{ scale: 1.02 }}
            >
              <div className="p-8 bg-gradient-to-br from-gray-900/50 to-black/50 border border-gray-800 backdrop-blur-sm relative overflow-hidden">
                {/* Animated border glow */}
                <motion.div
                  className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300"
                  style={{
                    background: 'linear-gradient(90deg, #00f0ff, #ff00ff, #8b00ff)',
                    padding: '2px',
                    mask: 'linear-gradient(#fff 0 0) content-box, linear-gradient(#fff 0 0)',
                    WebkitMask: 'linear-gradient(#fff 0 0) content-box, linear-gradient(#fff 0 0)',
                    maskComposite: 'exclude',
                    WebkitMaskComposite: 'xor',
                  }}
                />

                <div className="relative z-10">
                  <div className="text-4xl font-black text-neon-cyan/30 mb-2">
                    {String(index + 1).padStart(2, '0')}
                  </div>
                  <p className="text-lg text-gray-200 font-light leading-relaxed">
                    {mantra}
                  </p>
                </div>

                {/* Accent dot */}
                <motion.div
                  className="absolute top-4 right-4 w-2 h-2 rounded-full bg-neon-violet"
                  animate={{
                    scale: [1, 1.5, 1],
                    opacity: [0.5, 1, 0.5],
                  }}
                  transition={{
                    duration: 2,
                    repeat: Infinity,
                    delay: index * 0.2,
                  }}
                />
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  )
}

export default Manifesto
