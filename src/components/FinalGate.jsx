import React, { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'

const FinalGate = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    message: '',
  })
  const [submitted, setSubmitted] = useState(false)
  const [focused, setFocused] = useState(null)

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    })
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    setSubmitted(true)

    // Reset form after 5 seconds
    setTimeout(() => {
      setSubmitted(false)
      setFormData({ name: '', email: '', message: '' })
    }, 5000)
  }

  return (
    <section id="gate" className="relative py-32 px-6">
      <div className="max-w-4xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-100px' }}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <h2 className="text-5xl md:text-7xl font-black mb-6 gradient-text">
            IL GATE
          </h2>
          <p className="text-gray-400 text-lg md:text-xl max-w-2xl mx-auto italic">
            Lascia un contatto. Se il segnale è giusto, ti risponderemo.
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-100px' }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="relative"
        >
          {/* Form container */}
          <div className="relative bg-gradient-to-br from-gray-900/50 to-black/50 border border-gray-800 p-8 md:p-12 backdrop-blur-sm overflow-hidden">
            {/* Animated corner accents */}
            <motion.div
              className="absolute top-0 left-0 w-2 h-24 bg-gradient-to-b from-neon-cyan to-transparent"
              animate={{ opacity: [0.5, 1, 0.5] }}
              transition={{ duration: 2, repeat: Infinity }}
            />
            <motion.div
              className="absolute bottom-0 right-0 w-24 h-2 bg-gradient-to-l from-neon-magenta to-transparent"
              animate={{ opacity: [0.5, 1, 0.5] }}
              transition={{ duration: 2, repeat: Infinity, delay: 1 }}
            />

            <AnimatePresence mode="wait">
              {!submitted ? (
                <motion.form
                  key="form"
                  onSubmit={handleSubmit}
                  className="space-y-6 relative z-10"
                  initial={{ opacity: 1 }}
                  exit={{ opacity: 0, scale: 0.95 }}
                  transition={{ duration: 0.3 }}
                >
                  {/* Name field */}
                  <div className="relative">
                    <motion.input
                      type="text"
                      name="name"
                      value={formData.name}
                      onChange={handleChange}
                      onFocus={() => setFocused('name')}
                      onBlur={() => setFocused(null)}
                      required
                      placeholder="Nome"
                      className="w-full bg-black/50 border-2 border-gray-700 px-6 py-4 text-white placeholder-gray-500 focus:outline-none focus:border-neon-cyan transition-colors duration-300"
                      whileFocus={{ scale: 1.01 }}
                    />
                    {focused === 'name' && (
                      <motion.div
                        layoutId="focus-indicator"
                        className="absolute inset-0 border-2 border-neon-cyan pointer-events-none"
                        initial={false}
                        transition={{ duration: 0.2 }}
                      />
                    )}
                  </div>

                  {/* Email field */}
                  <div className="relative">
                    <motion.input
                      type="email"
                      name="email"
                      value={formData.email}
                      onChange={handleChange}
                      onFocus={() => setFocused('email')}
                      onBlur={() => setFocused(null)}
                      required
                      placeholder="Email"
                      className="w-full bg-black/50 border-2 border-gray-700 px-6 py-4 text-white placeholder-gray-500 focus:outline-none focus:border-neon-magenta transition-colors duration-300"
                      whileFocus={{ scale: 1.01 }}
                    />
                    {focused === 'email' && (
                      <motion.div
                        layoutId="focus-indicator"
                        className="absolute inset-0 border-2 border-neon-magenta pointer-events-none"
                        initial={false}
                        transition={{ duration: 0.2 }}
                      />
                    )}
                  </div>

                  {/* Message field */}
                  <div className="relative">
                    <motion.textarea
                      name="message"
                      value={formData.message}
                      onChange={handleChange}
                      onFocus={() => setFocused('message')}
                      onBlur={() => setFocused(null)}
                      required
                      placeholder="Perché vuoi entrare nel vibe coding?"
                      rows="5"
                      className="w-full bg-black/50 border-2 border-gray-700 px-6 py-4 text-white placeholder-gray-500 focus:outline-none focus:border-neon-violet transition-colors duration-300 resize-none"
                      whileFocus={{ scale: 1.01 }}
                    />
                    {focused === 'message' && (
                      <motion.div
                        layoutId="focus-indicator"
                        className="absolute inset-0 border-2 border-neon-violet pointer-events-none"
                        initial={false}
                        transition={{ duration: 0.2 }}
                      />
                    )}
                  </div>

                  {/* Submit button */}
                  <motion.button
                    type="submit"
                    className="w-full py-5 bg-gradient-to-r from-neon-cyan via-neon-magenta to-neon-violet text-black font-bold uppercase tracking-widest text-lg relative overflow-hidden group"
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                  >
                    <span className="relative z-10">Trasmetti Segnale</span>
                    <motion.div
                      className="absolute inset-0 bg-white"
                      initial={{ x: '-100%' }}
                      whileHover={{ x: '0%' }}
                      transition={{ duration: 0.3 }}
                    />
                  </motion.button>
                </motion.form>
              ) : (
                <motion.div
                  key="success"
                  initial={{ opacity: 0, scale: 0.8 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.8 }}
                  transition={{ duration: 0.5 }}
                  className="text-center py-16 relative z-10"
                >
                  {/* Success animation */}
                  <motion.div
                    className="w-24 h-24 mx-auto mb-8 relative"
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    transition={{ duration: 0.5, delay: 0.2 }}
                  >
                    <motion.div
                      className="absolute inset-0 border-4 border-neon-cyan rounded-full"
                      animate={{
                        scale: [1, 1.2, 1],
                        opacity: [1, 0.5, 1],
                      }}
                      transition={{ duration: 2, repeat: Infinity }}
                    />
                    <motion.div
                      className="absolute inset-0 flex items-center justify-center"
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      transition={{ delay: 0.3 }}
                    >
                      <svg
                        className="w-12 h-12 text-neon-cyan"
                        fill="none"
                        stroke="currentColor"
                        viewBox="0 0 24 24"
                      >
                        <motion.path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeWidth={3}
                          d="M5 13l4 4L19 7"
                          initial={{ pathLength: 0 }}
                          animate={{ pathLength: 1 }}
                          transition={{ duration: 0.5, delay: 0.5 }}
                        />
                      </svg>
                    </motion.div>
                  </motion.div>

                  <motion.h3
                    className="text-3xl font-bold gradient-text mb-4"
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.4 }}
                  >
                    SEGNALE RICEVUTO
                  </motion.h3>
                  <motion.p
                    className="text-gray-400 text-lg"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: 0.6 }}
                  >
                    Ti contatteremo presto. Rimani sintonizzato.
                  </motion.p>

                  {/* Particle burst */}
                  {[...Array(8)].map((_, i) => (
                    <motion.div
                      key={i}
                      className="absolute w-2 h-2 bg-neon-cyan rounded-full"
                      style={{
                        left: '50%',
                        top: '50%',
                      }}
                      initial={{ scale: 0, x: 0, y: 0 }}
                      animate={{
                        scale: [0, 1, 0],
                        x: Math.cos((i * Math.PI * 2) / 8) * 100,
                        y: Math.sin((i * Math.PI * 2) / 8) * 100,
                      }}
                      transition={{ duration: 1, delay: 0.3 }}
                    />
                  ))}
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </motion.div>
      </div>
    </section>
  )
}

export default FinalGate
