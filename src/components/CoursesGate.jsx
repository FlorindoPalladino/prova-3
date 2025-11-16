import React from 'react'
import { motion } from 'framer-motion'

const CoursesGate = () => {
  const courses = [
    {
      code: 'SIGNAL',
      level: 'Iniziazione',
      points: [
        'Primi pattern creativi',
        'IA come collaboratore',
        'Micro-interazioni magnetiche',
      ],
      color: 'from-neon-cyan/20 to-transparent',
      accentColor: 'neon-cyan',
    },
    {
      code: 'PULSE',
      level: 'Evoluzione',
      points: [
        'Animazioni complesse',
        'Sistemi generativi',
        'Flow state del coding',
      ],
      color: 'from-neon-magenta/20 to-transparent',
      accentColor: 'neon-magenta',
    },
    {
      code: 'OVERDRIVE',
      level: 'Trascendenza',
      points: [
        'Esperienze immersive',
        'Algoritmi creativi avanzati',
        'Il tuo linguaggio unico',
      ],
      color: 'from-neon-violet/20 to-transparent',
      accentColor: 'neon-violet',
    },
  ]

  return (
    <section className="relative py-32 px-6">
      <div className="max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-100px' }}
          transition={{ duration: 0.8 }}
          className="text-center mb-20"
        >
          <h2 className="text-5xl md:text-6xl font-black mb-6 gradient-text">
            PERCORSI
          </h2>
          <p className="text-gray-400 text-lg max-w-2xl mx-auto">
            Tre livelli. Nessuna certezza. Solo evoluzione.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {courses.map((course, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-50px' }}
              transition={{ duration: 0.6, delay: index * 0.2 }}
              className="relative group"
            >
              <motion.div
                className="relative h-full bg-black/50 border border-gray-800 p-8 overflow-hidden"
                whileHover={{ y: -10 }}
                transition={{ duration: 0.3 }}
              >
                {/* Gradient overlay */}
                <div
                  className={`absolute inset-0 bg-gradient-to-br ${course.color} opacity-50`}
                />

                {/* Corner accent */}
                <motion.div
                  className={`absolute top-0 right-0 w-32 h-32 bg-${course.accentColor}/10`}
                  style={{
                    clipPath: 'polygon(100% 0, 0 0, 100% 100%)',
                  }}
                  whileHover={{ scale: 1.2 }}
                  transition={{ duration: 0.3 }}
                />

                <div className="relative z-10">
                  {/* Course code */}
                  <motion.div
                    className="mb-6"
                    whileHover={{ x: 5 }}
                    transition={{ duration: 0.2 }}
                  >
                    <div className={`text-6xl font-black text-${course.accentColor} mb-2`}>
                      {course.code}
                    </div>
                    <div className="text-sm uppercase tracking-widest text-gray-500">
                      {course.level}
                    </div>
                  </motion.div>

                  {/* Divider */}
                  <div className="w-full h-px bg-gradient-to-r from-gray-700 to-transparent mb-6" />

                  {/* Points */}
                  <div className="space-y-4 mb-8">
                    {course.points.map((point, i) => (
                      <motion.div
                        key={i}
                        className="flex items-start gap-3"
                        initial={{ opacity: 0, x: -20 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ delay: index * 0.2 + i * 0.1 }}
                      >
                        <div className={`w-1.5 h-1.5 bg-${course.accentColor} rounded-full mt-2 flex-shrink-0`} />
                        <p className="text-gray-300 text-sm leading-relaxed">
                          {point}
                        </p>
                      </motion.div>
                    ))}
                  </div>

                  {/* CTA Button */}
                  <motion.a
                    href="#gate"
                    className={`block w-full py-3 text-center border-2 border-${course.accentColor} text-${course.accentColor} font-bold uppercase tracking-wider text-sm`}
                    whileHover={{
                      backgroundColor: `rgba(${
                        course.accentColor === 'neon-cyan'
                          ? '0, 240, 255'
                          : course.accentColor === 'neon-magenta'
                          ? '255, 0, 255'
                          : '139, 0, 255'
                      }, 0.1)`,
                      scale: 1.05,
                    }}
                    whileTap={{ scale: 0.95 }}
                  >
                    Esplora
                  </motion.a>
                </div>

                {/* Animated corner dots */}
                <motion.div
                  className={`absolute bottom-4 left-4 w-2 h-2 bg-${course.accentColor} rounded-full`}
                  animate={{
                    scale: [1, 1.5, 1],
                    opacity: [0.5, 1, 0.5],
                  }}
                  transition={{
                    duration: 2,
                    repeat: Infinity,
                    delay: index * 0.3,
                  }}
                />
              </motion.div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default CoursesGate
