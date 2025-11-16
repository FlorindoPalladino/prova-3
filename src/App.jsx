import React from 'react'
import AnimatedBackground from './components/AnimatedBackground'
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import Manifesto from './components/Manifesto'
import Glimpses from './components/Glimpses'
import CoursesGate from './components/CoursesGate'
import FinalGate from './components/FinalGate'

function App() {
  return (
    <div className="relative min-h-screen">
      <AnimatedBackground />
      <Navbar />
      <main className="relative z-10">
        <Hero />
        <Manifesto />
        <Glimpses />
        <CoursesGate />
        <FinalGate />
      </main>
      <footer className="relative z-10 py-8 text-center text-gray-600 text-sm border-t border-gray-900">
        <p>Vibe Coding Lab &copy; 2025</p>
      </footer>
    </div>
  )
}

export default App
