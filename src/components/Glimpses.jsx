import React, { useState } from 'react'
import { motion } from 'framer-motion'

const Glimpses = () => {
  const [hoveredCard, setHoveredCard] = useState(null)

  const glimpses = [
    {
      title: 'FLOW',
      description: 'Codice che respira con te',
      color: 'neon-cyan',
    },
    {
      title: 'GLITCH',
      description: 'Errori che diventano arte',
      color: 'neon-magenta',
    },
    {
      title: 'PULSE',
      description: 'Ritmo nella macchina',
      color: 'neon-violet',
    },
    {
      title: 'MORPH',
      description: 'Forme che evolvono',
      color: 'neon-lime',
    },
    {
      title: 'ECHO',
      description: 'Pattern che si ripetono, mai uguali',
      color: 'neon-cyan',
    },
    {
      title: 'SIGNAL',
      description: 'Trasmissioni da dimensioni parallele',
      color: 'neon-magenta',
    },
  ]

  return (
    <section id="glimpses" className="relative py-32 px-6">
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-100px' }}
          transition={{ duration: 0.8 }}
          className="text-center mb-20"
        >
          <h2 className="text-5xl md:text-6xl font-black mb-4 gradient-text">
            GLIMPSES
          </h2>
          <p className="text-gray-400 text-lg italic">
            Frammenti di ciò che costruirai
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {glimpses.map((glimpse, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-50px' }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              className="relative group cursor-pointer"
              onMouseEnter={() => setHoveredCard(index)}
              onMouseLeave={() => setHoveredCard(null)}
            >
              <motion.div
                className="relative h-80 bg-gradient-to-br from-gray-900/80 to-black/80 border border-gray-800 overflow-hidden"
                whileHover={{ scale: 1.03 }}
                transition={{ duration: 0.3 }}
              >
                {/* Animated background pattern */}
                <motion.div
                  className="absolute inset-0"
                  animate={
                    hoveredCard === index
                      ? {
                          background: [
                            `radial-gradient(circle at 0% 0%, var(--tw-${glimpse.color}) 0%, transparent 50%)`,
                            `radial-gradient(circle at 100% 100%, var(--tw-${glimpse.color}) 0%, transparent 50%)`,
                            `radial-gradient(circle at 0% 0%, var(--tw-${glimpse.color}) 0%, transparent 50%)`,
                          ],
                        }
                      : {}
                  }
                  transition={{ duration: 3, repeat: Infinity }}
                  style={{ opacity: 0.1 }}
                />

                {/* Interactive dots grid */}
                <div className="absolute inset-0 opacity-30">
                  {[...Array(20)].map((_, i) => (
                    <motion.div
                      key={i}
                      className={`absolute w-1 h-1 bg-${glimpse.color} rounded-full`}
                      style={{
                        left: `${(i % 5) * 20 + 10}%`,
                        top: `${Math.floor(i / 5) * 20 + 10}%`,
                      }}
                      animate={
                        hoveredCard === index
                          ? {
                              scale: [1, 2, 1],
                              opacity: [0.3, 1, 0.3],
                            }
                          : {}
                      }
                      transition={{
                        duration: 2,
                        repeat: Infinity,
                        delay: i * 0.1,
                      }}
                    />
                  ))}
                </div>

                <div className="relative z-10 h-full flex flex-col justify-end p-8">
                  <motion.div
                    className="mb-4"
                    animate={
                      hoveredCard === index
                        ? {
                            rotate: [0, 5, -5, 0],
                          }
                        : {}
                    }
                    transition={{ duration: 0.5 }}
                  >
                    <div className={`text-5xl font-black text-${glimpse.color} text-glow mb-2`}>
                      {glimpse.title}
                    </div>
                    <div className="w-16 h-1 bg-gradient-to-r from-white to-transparent" />
                  </motion.div>

                  <p className="text-gray-300 font-light">
                    {glimpse.description}
                  </p>

                  {/* Hover indicator */}
                  <motion.div
                    className="absolute top-4 right-4"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: hoveredCard === index ? 1 : 0 }}
                    transition={{ duration: 0.2 }}
                  >
                    <div className={`w-3 h-3 bg-${glimpse.color} rounded-full animate-ping`} />
                  </motion.div>
                </div>
              </motion.div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default Glimpses
